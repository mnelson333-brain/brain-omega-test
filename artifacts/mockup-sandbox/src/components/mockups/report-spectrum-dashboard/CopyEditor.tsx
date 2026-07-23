import React, { useEffect, useState } from "react";
import "./_group.css";
import { copyDefaults, copyLabels } from "./reportCopy";
import { AdminLoginForm, useAdminSession } from "./Admin";

type SaveState = "idle" | "saving" | "saved" | "error";

function Field({
  fieldKey,
  label,
  initial,
  overridden,
  onSaved,
}: {
  fieldKey: string;
  label: string;
  initial: string;
  overridden: boolean;
  onSaved: () => void;
}) {
  const [value, setValue] = useState(initial);
  const [state, setState] = useState<SaveState>("idle");
  const dirty = value !== initial;

  useEffect(() => {
    setValue(initial);
  }, [initial]);

  const save = async () => {
    setState("saving");
    try {
      const res = await fetch(`/api/report-copy/${encodeURIComponent(fieldKey)}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ value }),
      });
      if (!res.ok) throw new Error("save failed");
      setState("saved");
      onSaved();
      setTimeout(() => setState("idle"), 2000);
    } catch {
      setState("error");
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-[var(--dash-border)] p-5">
      <div className="flex items-center justify-between gap-3 mb-2">
        <div className="text-xs font-bold uppercase tracking-widest text-[var(--bot-navy)]">{label}</div>
        {overridden && (
          <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded bg-[#E0F5FD] text-[var(--bot-cyan)]">Edited</span>
        )}
      </div>
      <textarea
        value={value}
        onChange={(e) => setValue(e.target.value)}
        rows={Math.max(2, Math.ceil(value.length / 90))}
        className="w-full text-sm leading-relaxed border border-[var(--dash-border)] rounded-lg p-3 focus:outline-none focus:border-[var(--bot-cyan)] resize-y"
      />
      <div className="flex items-center gap-3 mt-2">
        <button
          onClick={save}
          disabled={!dirty || state === "saving"}
          className="text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-lg bg-[var(--bot-cyan)] text-white disabled:opacity-40 hover:brightness-110 transition"
        >
          {state === "saving" ? "Saving…" : "Save"}
        </button>
        {state === "saved" && <span className="text-xs font-bold text-[#16A34A] uppercase tracking-widest">Saved ✓</span>}
        {state === "error" && <span className="text-xs font-bold text-[var(--bot-red)] uppercase tracking-widest">Save failed — try again</span>}
      </div>
    </div>
  );
}

export function CopyEditor() {
  const { loggedIn, setLoggedIn } = useAdminSession();
  const [overrides, setOverrides] = useState<Record<string, string>>({});
  const [loaded, setLoaded] = useState(false);

  const load = () => {
    fetch("/api/report-copy")
      .then((r) => (r.ok ? r.json() : []))
      .then((rows: { key: string; value: string }[]) => {
        const map: Record<string, string> = {};
        for (const row of rows) map[row.key] = row.value;
        setOverrides(map);
        setLoaded(true);
      })
      .catch(() => setLoaded(true));
  };

  useEffect(load, []);

  const keys = Object.keys(copyDefaults);

  if (loggedIn === null) {
    return (
      <div className="report-spectrum-dashboard min-h-screen flex items-center justify-center bg-[var(--dash-bg)]">
        <div className="text-sm text-[var(--dash-muted)]">Loading…</div>
      </div>
    );
  }

  if (!loggedIn) {
    return (
      <div className="report-spectrum-dashboard min-h-screen flex items-center justify-center bg-[var(--dash-bg)] p-4">
        <AdminLoginForm onLoggedIn={() => setLoggedIn(true)} />
      </div>
    );
  }

  return (
    <div className="report-spectrum-dashboard min-h-screen pb-16 bg-[var(--dash-bg)]">
      <header className="bg-[var(--bot-navy)] text-white px-6 py-4 sticky top-0 z-50 shadow-md">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div>
            <div className="text-[10px] font-bold uppercase tracking-widest text-[var(--bot-cyan)]">Brain Omega Test Dashboard</div>
            <div className="font-display font-bold text-xl">Report Copy Editor</div>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-xs opacity-80 hidden md:block">Changes save to the backend and appear on the report after a refresh.</div>
            <a href="/__mockup/preview/report-spectrum-dashboard/Admin" className="text-xs font-bold uppercase tracking-widest px-3 py-2 rounded-lg border border-white/30 hover:bg-white/10 transition whitespace-nowrap">← Dashboard</a>
          </div>
        </div>
      </header>
      <main className="max-w-4xl mx-auto px-4 md:px-6 py-8 space-y-4">
        {!loaded && <div className="text-sm text-[var(--dash-muted)]">Loading…</div>}
        {loaded &&
          keys.map((k) => (
            <Field
              key={k}
              fieldKey={k}
              label={copyLabels[k] ?? k}
              initial={overrides[k] ?? copyDefaults[k]}
              overridden={k in overrides}
              onSaved={load}
            />
          ))}
      </main>
    </div>
  );
}
