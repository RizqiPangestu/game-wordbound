import { useEffect, useState } from "react";
import type { Session } from "../../lib/account";
import { loadDictionary } from "../../lib/dictionary";
import { getLang, setLang, t } from "../../lib/i18n";
import { findPvpServer } from "../../lib/pvp/server";
import { forgetInvite } from "../../lib/pvp/storage";
import type { Lang, RunState, StageId } from "../../lib/types";
import { PvpHome, PvpRoom } from "./PvpLobby";
import { PvpMatch } from "./PvpMatch";
import { useRoom } from "./useRoom";

interface Props {
  /** The adventure's language, restored on the way out. */
  baseLang: Lang;
  /** A logged-in player brings their charms and pet, and can play for gold. Null for a guest. */
  account: { session: Session; run: RunState } | null;
  /** A gold match was paid out: the account has new gold. */
  onAccountChanged: () => void;
  paused: boolean;
  /** The land being fought in, for the music and page colors. Null outside a match. */
  onStage: (stage: StageId | null) => void;
  onHelp: () => void;
  onExit: () => void;
}

/** Online play, once it's known where the server is. */
export function PvpScreen(props: Props) {
  /** undefined = still looking, null = this website has no PvP server. */
  const [server, setServer] = useState<string | null>();
  useEffect(() => {
    let stale = false;
    findPvpServer().then((url) => !stale && setServer(url));
    return () => {
      stale = true;
    };
  }, []);

  if (server) return <Online server={server} {...props} />;
  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-sm flex-col items-center justify-center gap-4 px-4 text-center">
      <h2 className="wb-display text-3xl text-amber-300">{t("Duel a friend")}</h2>
      <p className="text-sm opacity-85">{server === undefined ? t("Connecting…") : t("Online play isn't available here yet.")}</p>
      <button type="button" className="wb-btn wb-btn-primary" onClick={props.onExit}>{t("Back")}</button>
    </div>
  );
}

/** From picking a nickname to the last round. */
function Online({ server, baseLang, account, onAccountChanged, paused, onStage, onHelp, onExit }: Props & { server: string }) {
  const { link, room, problem, roomError, settled, enter, send, leave, subscribe } = useRoom(server);
  /** The finished match whose result was dismissed, to look at the room instead. */
  const [dismissed, setDismissed] = useState<number | null>(null);
  const [dict, setDict] = useState<{ lang: Lang; words: Set<string> } | null>(null);

  const view = room?.view;
  const lang = view?.lang;
  const match = view?.match ?? null;
  const fighting = !!view && !!match && view.phase !== "lobby" && !(view.phase === "over" && dismissed === match.id);
  const stage = fighting ? match.stage : null;

  useEffect(() => {
    onStage(stage);
  }, [onStage, stage]);

  // The server changed this account's gold: load the account again so the adventure shows it.
  const settledSeq = settled?.seq;
  useEffect(() => {
    if (settledSeq) onAccountChanged();
  }, [settledSeq, onAccountChanged]);

  // Only used to say "valid" while spelling. The server has the last word, so a failed download isn't fatal.
  useEffect(() => {
    if (!lang) return;
    let stale = false;
    loadDictionary(lang).then((words) => !stale && setDict({ lang, words }), () => {});
    return () => {
      stale = true;
    };
  }, [lang]);

  const quit = () => {
    leave();
    setLang(baseLang);
  };
  const exit = () => {
    forgetInvite();
    setLang(baseLang);
    onExit();
  };

  if (!view || !room) {
    return (
      <div lang={getLang()}>
        <PvpHome link={link} problem={problem} account={account} onEnter={enter} onBack={exit} onHelp={onHelp} />
      </div>
    );
  }

  return (
    <div lang={view.lang}>
      {fighting ? (
        <PvpMatch
          key={match.id}
          initial={room}
          link={link}
          dict={dict?.lang === view.lang ? dict.words : null}
          paused={paused}
          send={send}
          subscribe={subscribe}
          onLeave={quit}
          onRoom={() => setDismissed(match.id)}
          onHelp={onHelp}
          settled={settled}
        />
      ) : (
        <PvpRoom room={view} error={roomError} send={send} onLeave={quit} onHelp={onHelp} />
      )}
    </div>
  );
}
