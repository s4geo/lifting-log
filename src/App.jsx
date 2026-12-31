import React, { useCallback, useEffect, useState, useLayoutEffect } from "react";
import { C, display, mono } from "./theme";
import { getProgram, slotAt, totalSlots } from "./programs";
import { db, sessionForSlot, requestPersistence, activeCycle, importAll } from "./db";
import { supabase, syncConfigured, startAutoSync, pendingCount, syncNow } from "./sync";
import { subscribe as subscribeStatus, noteAuth, notePending } from "./status";
import { StatusBar } from "./components";
import Home from "./screens/Home";
import Lift from "./screens/Lift";
import Cardio from "./screens/Cardio";
import Progress from "./screens/Progress";
import Cycles from "./screens/Cycles";
import Status from "./screens/Status";

export default function App() {
  const [ready, setReady] = useState(false);
  const [sessions, setSessions] = useState([]);
  const [cycle, setCycle] = useState(null);
  const [view, setView] = useState({ name: "home" });
  // Every screen shares one page, so start each at the top rather than wherever
  // the last one was scrolled to.
  useLayoutEffect(() => { window.scrollTo(0, 0); }, [view.name, view.session?.id]);
  const [syncStatus, setSyncStatus] = useState(syncConfigured() ? "local" : "local");
  const [pending, setPending] = useState(0);
  const [email, setEmail] = useState(null);
  const [status, setStatus] = useState({ sync: "local", pending: 0, lastWriteAt: null, lastSyncAt: null, signedIn: false });

  useEffect(() => subscribeStatus(setStatus), []);

  const reload = useCallback(async () => {
    // May be null: the app never starts a cycle by itself, you choose one.
    const c = await activeCycle();
    setCycle(c);
    setSessions(c ? await db.sessions.where("cycle_id").equals(c.id).toArray() : []);
    const p = await pendingCount();
    setPending(p);
    notePending(p);
  }, []);

  useEffect(() => {
    (async () => {
      await requestPersistence();
      await reload();
      setReady(true);
    })();
  }, [reload]);

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => {
      setEmail(data?.session?.user?.email || null);
      noteAuth(Boolean(data?.session));
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => {
      setEmail(s?.user?.email || null);
      noteAuth(Boolean(s));
      if (s) syncNow({ onStatus: setSyncStatus }).then(reload);
    });
    return () => sub?.subscription?.unsubscribe();
  }, [reload]);

  useEffect(() => {
    if (!supabase) return;
    const stop = startAutoSync(async (s) => {
      setSyncStatus(s);
      if (s === "synced" || s === "pending") await reload();
    });
    return stop;
  }, [reload]);

  const openSlot = async (i) => {
    const s = await sessionForSlot(cycle, i);
    setView({ name: "session", session: s });
  };

  const back = async () => {
    await reload();
    if (supabase) syncNow({ onStatus: setSyncStatus });
    setView({ name: "home" });
  };

    const signIn = async () => {
    if (!supabase) return alert("Supabase keys aren't set in this build.");
    const addr = prompt("Email address:");
    if (!addr) return;
    const email = addr.trim();

    const { error } = await supabase.auth.signInWithOtp({ email });
    if (error) {
      const wait = /rate limit|too many/i.test(error.message)
        ? "\n\nSupabase allows 2 auth emails an hour on the free tier. Try again on the hour."
        : "";
      return alert(`Couldn't send it: ${error.message}${wait}`);
    }

    const pasted = prompt(
      "Check your email.\n\n" +
      "Either type the 6-digit code, or long-press the button in the email, " +
      "Copy Link, and paste the whole thing here:"
    );
    if (!pasted) return;

    // Accept a bare 6-digit code, or dig the token out of a pasted magic link.
    const raw = pasted.trim();
    const match =
      raw.match(/^[0-9]{6,10}$/) ||
      raw.match(/[?&#](?:token|otp)=([^&#\s]+)/) ||
      raw.match(/\b([0-9]{6,10})\b/);
    if (!match) return alert("Couldn't find a code or token in that.");
    const token = match[1] || match[0];

    // A pasted link carries a token_hash; a typed code is an OTP. Try both.
    let signedIn = false;
    let lastError = null;
    for (const attempt of [
      () => supabase.auth.verifyOtp({ email, token, type: "email" }),
      () => supabase.auth.verifyOtp({ token_hash: token, type: "email" }),
      () => supabase.auth.verifyOtp({ token_hash: token, type: "magiclink" }),
    ]) {
      const { error: e } = await attempt();
      if (!e) { signedIn = true; break; }
      lastError = e;
    }

    alert(signedIn ? "Signed in." : `Rejected: ${lastError?.message || "unknown error"}`);
  };

  const program = cycle ? getProgram(cycle.program_id, cycle.program_version) : null;
  const total = program ? totalSlots(program) : 0;

  const cursor = (() => {
    const byIndex = Object.fromEntries(sessions.map((s) => [s.slot_index, s]));
    for (let i = 0; i < total; i++) if (!byIndex[i]?.done) return i;
    return Math.max(0, total - 1);
  })();

  if (!ready) return <div style={{ padding: 24, color: C.steel }}>Loading…</div>;
  // Between cycles there is nothing to show on the block screen, so offer the ways
  // forward. Cycles, Progress and Data status don't need a running programme.
  if (!program && !["cycles", "progress", "status"].includes(view.name)) {
    const other = { marginTop: 20, padding: 0, border: "none", background: "none", color: C.steel, fontSize: 14, textDecoration: "underline", display: "block" };
    return (
      <div style={{ background: C.iron, minHeight: "100vh", padding: 24, paddingTop: "calc(env(safe-area-inset-top) + 24px)", color: C.chalk, fontFamily: "'Barlow', system-ui, sans-serif" }}>
        <h1 style={{ fontFamily: display, fontWeight: 700, fontSize: 38, textTransform: "uppercase", lineHeight: 1, margin: 0 }}>No cycle running</h1>
        <p style={{ color: C.steel, lineHeight: 1.5 }}>Pick a programme to start your next one. Everything you've logged is kept.</p>
        <button onClick={() => setView({ name: "cycles" })} style={{ marginTop: 8, padding: "12px 20px", borderRadius: 2, border: "none", background: C.chalk, color: C.iron, fontWeight: 600 }}>
          Choose a programme
        </button>
        <button onClick={() => setView({ name: "progress" })} style={other}>Progress</button>
        <button onClick={() => setView({ name: "status" })} style={other}>Data status</button>
        {!email && <button onClick={signIn} style={other}>Sign in</button>}
        <label style={{ ...other, cursor: "pointer" }}>
          Restore a backup file
          <input type="file" accept="application/json" style={{ display: "none" }} onChange={async (e) => {
            const f = e.target.files?.[0];
            if (!f) return;
            try { await importAll(JSON.parse(await f.text())); await reload(); }
            catch { alert("Couldn't read that. It should be the JSON file this app exports."); }
          }} />
        </label>
      </div>
    );
  }

  return (
    <div style={{ background: C.iron, minHeight: "100vh", fontFamily: "'Barlow', system-ui, sans-serif", paddingTop: "env(safe-area-inset-top)" }}>
      <div style={{ maxWidth: 520, margin: "0 auto" }}>
        {view.name !== "status" && (
          <StatusBar status={status} onOpen={() => setView({ name: "status" })} />
        )}
        {view.name === "home" && (
          <Home
            program={program}
            cycle={cycle}
            sessions={sessions}
            cursor={cursor}
            go={openSlot}
            openProgress={() => setView({ name: "progress" })}
            openCycles={() => setView({ name: "cycles" })}
            openStatus={() => setView({ name: "status" })}
            syncStatus={navigator.onLine ? syncStatus : "offline"}
            pending={pending}
            onSignIn={signIn}
            email={email}
            onReload={reload}
          />
        )}
        {view.name === "progress" && <Progress back={back} cycle={cycle} />}
        {view.name === "cycles" && <Cycles back={back} activeId={cycle?.id} onChanged={reload} />}
        {view.name === "status" && <Status back={back} status={status} email={email} />}
        {view.name === "session" &&
          (slotAt(program, view.session.slot_index).kind === "lift"
            ? <Lift program={program} session={view.session} back={back} />
            : <Cardio program={program} session={view.session} back={back} />)}
      </div>
    </div>
  );
}
