import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import {
  accountsAvailable,
  createSaver,
  loadAccount,
  loadSession,
  storeSession,
  type AccountError,
  type SaveStatus,
  type Saver,
  type Session,
} from "../lib/account";
import {
  playMusic,
  setAudioSuspended,
  setMusicEnabled,
  setSfxEnabled,
  stopMusic,
  installAudioUnlock,
} from "../lib/audio";
import { loadDictionary } from "../lib/dictionary";
import { setLang } from "../lib/i18n";
import { applyUpgrade, type Upgrade } from "../lib/progression";
import {
  loadDeviceLang,
  loadSettings,
  saveDeviceLang,
  saveSettings,
  setActivePet,
  setEquipped,
  winBattle,
  type BattleOutcome,
  type Settings,
} from "../lib/save";
import { buy, type Purchase } from "../lib/shop";
import { invitedRoom, loadSeat } from "../lib/pvp/storage";
import { FINAL_LAND, STAGES, isBeaten, isCleared } from "../lib/stages";
import type { CharmId, Lang, PetId, RunState, StageId } from "../lib/types";
import { STAGE_ACCENT } from "./art/Backgrounds";
import { LoginModal, SignupScreen } from "./Account";
import { BattleScreen } from "./BattleScreen";
import { HowToPlay } from "./HowToPlay";
import { LevelUpModal } from "./LevelUp";
import { EndingScreen, MapScreen, StageClearScreen, TitleScreen, type TitleAccount } from "./Screens";
import { PvpScreen } from "./pvp/PvpScreen";
import { SoundContext } from "./ui";

type Screen =
  | { name: "title" }
  | { name: "signup" }
  | { name: "map" }
  /** A land is fought in one go: every enemy from the first to the boss. `node` is the current one. */
  | { name: "battle"; key: number; stage: number; node: number; walkIn: boolean }
  | { name: "stageClear"; clearedStage: number }
  | { name: "ending" }
  /** Online play. It never changes the adventure; a gold bet is paid by the server, and the account is reloaded after. */
  | { name: "pvp" };

/** The account in use: loading it, loaded, or failed to load. */
type AccountState =
  | { state: "out" }
  | { state: "loading"; session: Session }
  | { state: "in"; session: Session }
  | { state: "error"; session: Session; error: AccountError };

export default function Game() {
  const [loaded, setLoaded] = useState(false);
  const [run, setRun] = useState<RunState | null>(null);
  const [account, setAccount] = useState<AccountState>({ state: "out" });
  const [accountsReady, setAccountsReady] = useState<boolean | null>(null);
  const [saveStatus, setSaveStatus] = useState<SaveStatus>("saved");
  const saverRef = useRef<Saver | null>(null);
  const [deviceLang, setDeviceLang] = useState<Lang>("en");
  const [loginOpen, setLoginOpen] = useState(false);
  /** Level-ups to spend before the game moves on; `then` is where it goes next. */
  const [levelUp, setLevelUp] = useState<{ then: () => void } | null>(null);
  const [settings, setSettings] = useState<Settings>({ sfx: true, music: true });
  const [screen, setScreen] = useState<Screen>({ name: "title" });
  /** The word list of one language; only usable while it matches the run's language. */
  const [loadedDict, setLoadedDict] = useState<{ lang: Lang; words: Set<string> } | null>(null);
  const [failedLang, setFailedLang] = useState<Lang | null>(null);
  const [help, setHelp] = useState(false);
  const [pvpStage, setPvpStage] = useState<StageId | null>(null);

  /** Starts saving to this account. */
  const startSaving = useCallback((session: Session) => {
    saverRef.current?.stop();
    saverRef.current = createSaver(session, (status, error) => {
      setSaveStatus(status);
      if (error === "badSession") setAccount({ state: "error", session, error });
    });
    setSaveStatus("saved");
  }, []);

  /** Puts a loaded adventure in play, in its language. */
  const enterRun = useCallback((session: Session, next: RunState) => {
    setLang(next.lang);
    saveDeviceLang(next.lang);
    setDeviceLang(next.lang);
    setRun(next);
    setAccount({ state: "in", session });
  }, []);

  const fetchAccount = useCallback(
    async (session: Session) => {
      setAccount({ state: "loading", session });
      const result = await loadAccount(session);
      if (result.ok) enterRun(session, result.run);
      else setAccount({ state: "error", session, error: result.error });
    },
    [enterRun],
  );

  useEffect(() => {
    const saved = loadSettings();
    setSfxEnabled(saved.sfx);
    setMusicEnabled(saved.music);
    setSettings(saved);
    const lang = loadDeviceLang();
    setLang(lang);
    setDeviceLang(lang);
    const session = loadSession();
    if (session) {
      startSaving(session);
      void fetchAccount(session);
    }
    accountsAvailable().then(setAccountsReady);
    // An invite link, or a reload in the middle of an online match.
    if (invitedRoom() || loadSeat()) setScreen({ name: "pvp" });
    setLoaded(true);
  }, [fetchAccount, startSaving]);

  // A change still waiting to be saved is sent as the page closes.
  useEffect(() => {
    const onHide = () => saverRef.current?.flushOnExit();
    window.addEventListener("pagehide", onHide);
    return () => window.removeEventListener("pagehide", onHide);
  }, []);

  const lang = run?.lang ?? deviceLang;
  const dict = loadedDict?.lang === lang ? loadedDict.words : null;
  useEffect(() => {
    if (!loaded) return;
    let stale = false;
    loadDictionary(lang).then(
      (words) => !stale && setLoadedDict({ lang, words }),
      () => !stale && setFailedLang(lang),
    );
    return () => {
      stale = true;
    };
  }, [loaded, lang]);

  useEffect(() => {
    const onVisibility = () => setAudioSuspended(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    const removeUnlock = installAudioUnlock();
    return () => {
      removeUnlock();
      document.removeEventListener("visibilitychange", onVisibility);
      stopMusic();
    };
  }, []);

  // Battles play their land's theme (faster for bosses); everything else plays the title theme.
  const battleStage = screen.name === "battle" ? screen.stage : -1;
  const battleNode = screen.name === "battle" ? screen.node : -1;
  useEffect(() => {
    if (!loaded) return;
    if (battleStage >= 0) playMusic(STAGES[battleStage].id, STAGES[battleStage].enemies[battleNode].boss);
    else playMusic(pvpStage ?? "title");
  }, [loaded, battleStage, battleNode, pvpStage]);

  const toggle = useCallback((key: keyof Settings) => {
    setSettings((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      saveSettings(next);
      if (key === "sfx") setSfxEnabled(next.sfx);
      else setMusicEnabled(next.music);
      return next;
    });
  }, []);
  const sound = useMemo(() => ({ settings, toggle }), [settings, toggle]);

  /** Every change to the adventure goes through here, and on to the account. */
  const updateRun = (next: RunState) => {
    setLang(next.lang);
    setRun(next);
    saverRef.current?.queue(next);
  };

  const onLoggedIn = (session: Session, next: RunState) => {
    storeSession(session);
    startSaving(session);
    enterRun(session, next);
    setLoginOpen(false);
    setScreen({ name: "map" });
  };

  const onSignedUp = (session: Session, next: RunState) => onLoggedIn(session, next);

  const logout = async () => {
    await saverRef.current?.flush();
    saverRef.current?.stop();
    saverRef.current = null;
    storeSession(null);
    setAccount({ state: "out" });
    setRun(null);
    setLang(deviceLang);
    setScreen({ name: "title" });
  };

  const toTitle = () => {
    setLang(lang);
    setScreen({ name: "title" });
  };

  /** The last land's boss leads to the ending. The finished run is kept, so its lands stay open on the map. */
  const afterStageClear = (cleared: number) => setScreen(STAGES[cleared].id === FINAL_LAND ? { name: "ending" } : { name: "map" });

  /** Every land starts from its first enemy, and the fights follow each other until the boss. */
  const fight = (stage: number) => {
    if (!run) return;
    // The carried board and statuses belong to the land the hero was in; a different land starts fresh.
    if (stage !== run.stage) updateRun({ ...run, stage, board: null, status: null });
    setScreen({ name: "battle", key: Date.now(), stage, node: 0, walkIn: true });
  };

  const onWin = (outcome: BattleOutcome) => {
    if (!run || screen.name !== "battle") return;
    const { stage, node } = screen;
    const last = node === STAGES[stage].enemies.length - 1;
    const walkOn = () => setScreen({ name: "battle", key: Date.now(), stage, node: node + 1, walkIn: true });
    const refight = isBeaten(run, stage, node);
    const result = winBattle(run, outcome, stage, node);
    updateRun(result.run);
    const next = result.bossCleared
      ? () => setScreen({ name: "stageClear", clearedStage: stage })
      : refight && last
        ? () => setScreen({ name: "map" })
        : walkOn;
    // A level-up is spent right away, before the next fight; the points can also be kept for later.
    if (result.levelUps.length) setLevelUp({ then: next });
    else next();
  };

  const onRetry = () => {
    if (!run || screen.name !== "battle") return;
    updateRun({ ...run, hp: run.maxHp });
    setScreen({ ...screen, key: Date.now(), walkIn: false });
  };

  const onEquip = (equipped: CharmId[]) => run && updateRun(setEquipped(run, equipped));
  const onPet = (pet: PetId | null) => run && updateRun(setActivePet(run, pet));
  const onBuy = (p: Purchase) => run && updateRun(buy(run, p));
  const onUpgrade = (u: Upgrade) => run && updateRun(applyUpgrade(run, u));

  /** PvP reads charms, pets and gold from the account, so it has to be up to date first. */
  const openPvp = async () => {
    await saverRef.current?.flush();
    setScreen({ name: "pvp" });
  };

  /** A bet was paid out on the server: take the new gold from the account. */
  const reloadAccount = useCallback(async () => {
    if (account.state !== "in") return;
    const result = await loadAccount(account.session);
    if (result.ok) setRun(result.run);
  }, [account]);

  const titleAccount: TitleAccount =
    account.state === "in" && run
      ? { state: "in", username: account.session.username, run }
      : account.state === "loading"
        ? { state: "loading", username: account.session.username }
        : account.state === "error"
          ? { state: "error", username: account.session.username, error: account.error }
          : { state: "out" };

  const stageId = pvpStage ? pvpStage : screen.name === "battle" ? STAGES[screen.stage].id : screen.name === "title" || screen.name === "signup" || screen.name === "pvp" || !run ? "jungle" : STAGES[run.stage].id;
  const rootStyle = { "--wb-stage-bg": STAGE_ACCENT[stageId].bg } as CSSProperties;

  return (
    <SoundContext.Provider value={sound}>
      <div className="wb-root" style={rootStyle} lang={lang}>
        {!loaded ? (
          <div className="grid min-h-dvh place-items-center text-sm opacity-60">Loading…</div>
        ) : (
          <>
            {screen.name === "title" && (
              <TitleScreen
                account={titleAccount}
                accountsReady={accountsReady}
                dictStatus={dict ? "ready" : failedLang === lang ? "error" : "loading"}
                onLogin={() => setLoginOpen(true)}
                onSignup={() => setScreen({ name: "signup" })}
                onContinue={() => setScreen({ name: "map" })}
                onRetry={() => account.state === "error" && fetchAccount(account.session)}
                onLogout={logout}
                onDuel={openPvp}
                onHelp={() => setHelp(true)}
              />
            )}
            {screen.name === "signup" && (
              <SignupScreen
                deviceLang={deviceLang}
                onDone={onSignedUp}
                onBack={() => {
                  setLang(deviceLang);
                  setScreen({ name: "title" });
                }}
              />
            )}
            {screen.name === "pvp" && (
              <PvpScreen
                baseLang={lang}
                account={account.state === "in" && run ? { session: account.session, run } : null}
                onAccountChanged={reloadAccount}
                paused={help}
                onStage={setPvpStage}
                onHelp={() => setHelp(true)}
                onExit={toTitle}
              />
            )}
            {screen.name === "map" && run && (
              <MapScreen
                run={run}
                saveStatus={saveStatus}
                dictReady={!!dict}
                onFight={fight}
                onEquip={onEquip}
                onPet={onPet}
                onBuy={onBuy}
                onUpgrade={onUpgrade}
                onTitle={toTitle}
                onHelp={() => setHelp(true)}
              />
            )}
            {screen.name === "battle" && run && dict && (
              <BattleScreen
                key={screen.key}
                run={run}
                stageIndex={screen.stage}
                nodeIndex={screen.node}
                refight={isBeaten(run, screen.stage, screen.node)}
                landRefight={isCleared(run, screen.stage)}
                walkIn={screen.walkIn}
                dict={dict}
                onWin={onWin}
                onRetry={onRetry}
                onExit={() => setScreen({ name: "map" })}
                onHelp={() => setHelp(true)}
                paused={help || !!levelUp}
              />
            )}
            {screen.name === "stageClear" && run && (
              <StageClearScreen clearedStage={screen.clearedStage} run={run} onContinue={() => afterStageClear(screen.clearedStage)} />
            )}
            {screen.name === "ending" && run && <EndingScreen run={run} onExplore={() => setScreen({ name: "map" })} />}
            {loginOpen && <LoginModal onDone={onLoggedIn} onClose={() => setLoginOpen(false)} />}
            {levelUp && run && (
              <LevelUpModal
                run={run}
                onUpgrade={onUpgrade}
                onClose={() => {
                  levelUp.then();
                  setLevelUp(null);
                }}
              />
            )}
          </>
        )}
        {help && <HowToPlay onClose={() => setHelp(false)} />}
      </div>
    </SoundContext.Provider>
  );
}
