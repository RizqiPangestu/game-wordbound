import { useCallback, useEffect, useRef, useState } from "react";
import { setLang } from "../../lib/i18n";
import { PROTOCOL, RECONNECT_MS, type ByeReason, type ClientMessage, type PvpError, type RoomView, type ServerMessage } from "../../lib/pvp/protocol";
import type { MatchEvent } from "../../lib/pvp/match";
import { forgetInvite, loadSeat, saveSeat } from "../../lib/pvp/storage";

/** Where the connection stands. `waking` = it takes a while, probably because the server was asleep. */
export type Link = "offline" | "connecting" | "waking" | "online" | "reconnecting";

/** Why the player is back on the start screen. */
export type Problem = PvpError | Exclude<ByeReason, "left"> | "unreachable" | "lost";

/** One message from the server. `at` is when it arrived, to keep the turn clock right while animations play. */
export type Incoming =
  | { seq: number; at: number; type: "room"; room: RoomView; events: MatchEvent[] }
  | { seq: number; at: number; type: "error"; error: PvpError };

const RETRY_MS = 1_500;
const WAKING_MS = 2_500;
/** The server sends something at least every 10 s; after this long without a word the connection is dead. */
const SILENCE_MS = 25_000;
/** Enough history for a screen that mounts a moment after a message arrived. */
const KEEP = 20;

export type Settled = Extract<ServerMessage, { type: "settled" }> & { seq: number };

/** The connection to the PvP server and the room we're in. Reconnects by itself while a seat is held. */
export function useRoom(url: string) {
  const [link, setLink] = useState<Link>("offline");
  const [room, setRoom] = useState<{ seq: number; at: number; view: RoomView } | null>(null);
  const [problem, setProblem] = useState<Problem | null>(null);
  /** The last thing the server refused while in a room, e.g. getting ready without enough gold for the bet. */
  const [roomError, setRoomError] = useState<{ seq: number; error: PvpError } | null>(null);
  /** The last gold match paid out. */
  const [settled, setSettled] = useState<Settled | null>(null);

  const socketRef = useRef<WebSocket | null>(null);
  const listenersRef = useRef(new Set<(m: Incoming) => void>());
  const historyRef = useRef<Incoming[]>([]);
  const seqRef = useRef(0);
  const inRoomRef = useRef(false);
  const lastHeardRef = useRef(0);
  const retryRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  /** When to stop trying to come back. */
  const giveUpAtRef = useRef(0);

  /** Back to the start screen. */
  const drop = useCallback((why: Problem | null) => {
    if (retryRef.current) clearTimeout(retryRef.current);
    retryRef.current = null;
    const socket = socketRef.current;
    socketRef.current = null;
    socket?.close();
    saveSeat(null);
    inRoomRef.current = false;
    historyRef.current = [];
    setRoom(null);
    setLink("offline");
    setProblem(why);
  }, []);

  const open = useCallback((hello: ClientMessage) => {
    const back = hello.type === "rejoin";
    setLink(back ? "reconnecting" : "connecting");
    const waking = back ? null : setTimeout(() => setLink((l) => (l === "connecting" ? "waking" : l)), WAKING_MS);

    const socket = new WebSocket(url);
    socketRef.current = socket;
    /** Ignores a socket that has been replaced by a newer one. */
    const current = () => socketRef.current === socket;

    const retry = () => {
      const seat = loadSeat();
      if (!seat || Date.now() > giveUpAtRef.current) return drop("lost");
      setLink("reconnecting");
      retryRef.current = setTimeout(() => open({ type: "rejoin", v: PROTOCOL, ...seat }), RETRY_MS);
    };

    socket.onopen = () => socket.send(JSON.stringify(hello));
    socket.onclose = () => {
      if (waking) clearTimeout(waking);
      if (!current()) return;
      socketRef.current = null;
      if (!inRoomRef.current && !back) return drop("unreachable");
      if (inRoomRef.current) {
        inRoomRef.current = false;
        giveUpAtRef.current = Date.now() + RECONNECT_MS;
      }
      retry();
    };
    socket.onmessage = (event) => {
      if (!current()) return;
      lastHeardRef.current = Date.now();
      const message = JSON.parse(String(event.data)) as ServerMessage;
      if (message.type === "welcome") {
        if (waking) clearTimeout(waking);
        saveSeat({ code: message.code, token: message.token });
        forgetInvite();
        inRoomRef.current = true;
        setProblem(null);
        setLink("online");
      } else if (message.type === "settled") {
        setSettled({ ...message, seq: ++seqRef.current });
      } else if (message.type === "bye") {
        drop(message.reason === "left" ? null : message.reason);
      } else if (message.type === "error" && !inRoomRef.current) {
        // Couldn't create, join or return to a room. "noRoom" on the way back means the match is gone.
        drop(back && message.error === "noRoom" ? "lost" : message.error);
      } else if (message.type === "room" || message.type === "error") {
        const incoming: Incoming = { ...message, seq: ++seqRef.current, at: Date.now() };
        historyRef.current = [...historyRef.current.slice(1 - KEEP), incoming];
        if (incoming.type === "room") {
          // Everyone in a room plays, and reads, in the language its host picked.
          setLang(incoming.room.lang);
          setRoom({ seq: incoming.seq, at: incoming.at, view: incoming.room });
          setRoomError(null);
        } else {
          setRoomError({ seq: incoming.seq, error: incoming.error });
        }
        listenersRef.current.forEach((listen) => listen(incoming));
      }
    };
  }, [url, drop]);

  // A reload or a visit to the title screen: take the seat back if this tab still has one.
  useEffect(() => {
    const seat = loadSeat();
    if (seat) {
      giveUpAtRef.current = Date.now() + RECONNECT_MS;
      open({ type: "rejoin", v: PROTOCOL, ...seat });
    }
    const check = () => {
      const socket = socketRef.current;
      if (inRoomRef.current && socket && Date.now() - lastHeardRef.current > SILENCE_MS) socket.close();
    };
    const timer = setInterval(check, 5_000);
    document.addEventListener("visibilitychange", check);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", check);
      if (retryRef.current) clearTimeout(retryRef.current);
      const socket = socketRef.current;
      socketRef.current = null;
      socket?.close();
    };
  }, [open]);

  const send = useCallback((message: ClientMessage) => {
    const socket = socketRef.current;
    if (socket?.readyState === WebSocket.OPEN) socket.send(JSON.stringify(message));
  }, []);

  const enter = useCallback((hello: Extract<ClientMessage, { type: "create" | "join" }>) => {
    setProblem(null);
    open(hello);
  }, [open]);

  const leave = useCallback(() => {
    send({ type: "leave" });
    drop(null);
  }, [send, drop]);

  /** Calls `listen` for every message after `seq`, including ones that already arrived. Returns a stop function. */
  const subscribe = useCallback((seq: number, listen: (m: Incoming) => void) => {
    historyRef.current.filter((m) => m.seq > seq).forEach(listen);
    listenersRef.current.add(listen);
    return () => {
      listenersRef.current.delete(listen);
    };
  }, []);

  return { link, room, problem, roomError, settled, enter, send, leave, subscribe };
}

export type RoomLink = ReturnType<typeof useRoom>;
