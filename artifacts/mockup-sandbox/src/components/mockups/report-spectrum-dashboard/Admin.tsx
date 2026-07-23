import React, { useEffect, useState } from "react";
import "./_group.css";

const BASE = "/__mockup/preview/report-spectrum-dashboard";

export function useAdminSession() {
  const [loggedIn, setLoggedIn] = useState<boolean | null>(null);

  useEffect(() => {
    fetch("/api/admin/me")
      .then((r) => (r.ok ? r.json() : { loggedIn: false }))
      .then((d: { loggedIn: boolean }) => setLoggedIn(d.loggedIn))
      .catch(() => setLoggedIn(false));
  }, []);

  return { loggedIn, setLoggedIn };
}

export function AdminLoginForm({ onLoggedIn }: { onLoggedIn: () => void }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      if (res.ok) {
        onLoggedIn();
      } else if (res.status === 401) {
        setError("Invalid email or password.");
      } else {
        setError("Login is not available right now. Please try again.");
      }
    } catch {
      setError("Login is not available right now. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit} className="bg-white rounded-xl shadow-sm border border-[var(--dash-border)] p-8 w-full max-w-md">
      <div className="flex justify-center mb-6">
        <div className="bg-white rounded-lg px-3 py-2 flex items-center border border-[var(--dash-border)]">
          <img src="/__mockup/images/brand-bot-logo.png" alt="Brain Omega Test" className="h-8 object-contain" />
        </div>
      </div>
      <h1 className="font-display font-bold text-2xl text-[var(--bot-navy)] text-center mb-1">Admin Login</h1>
      <p className="text-sm text-[var(--dash-muted)] text-center mb-6">Sign in to manage the report</p>
      <label className="block text-xs font-bold uppercase tracking-widest text-[var(--bot-navy)] mb-1">Email</label>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
        autoComplete="username"
        className="w-full text-sm border border-[var(--dash-border)] rounded-lg p-3 mb-4 focus:outline-none focus:border-[var(--bot-cyan)]"
      />
      <label className="block text-xs font-bold uppercase tracking-widest text-[var(--bot-navy)] mb-1">Password</label>
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
        autoComplete="current-password"
        className="w-full text-sm border border-[var(--dash-border)] rounded-lg p-3 mb-4 focus:outline-none focus:border-[var(--bot-cyan)]"
      />
      {error && <div className="text-sm font-bold text-[var(--bot-red)] mb-4">{error}</div>}
      <button
        type="submit"
        disabled={busy}
        className="w-full text-xs font-bold uppercase tracking-widest px-4 py-3 rounded-lg bg-[var(--bot-cyan)] text-white hover:brightness-110 transition disabled:opacity-50"
      >
        {busy ? "Signing in…" : "Sign In"}
      </button>
    </form>
  );
}

function NavCard({ title, desc, href }: { title: string; desc: string; href: string }) {
  return (
    <a
      href={href}
      className="block bg-white rounded-xl shadow-sm border border-[var(--dash-border)] p-6 hover:border-[var(--bot-cyan)] hover:shadow-md transition"
    >
      <div className="font-display font-bold text-xl text-[var(--bot-navy)] mb-1">{title}</div>
      <div className="text-sm text-[var(--dash-muted)]">{desc}</div>
      <div className="text-xs font-bold uppercase tracking-widest text-[var(--bot-cyan)] mt-4">Open →</div>
    </a>
  );
}

export function Admin() {
  const { loggedIn, setLoggedIn } = useAdminSession();

  const logout = async () => {
    await fetch("/api/admin/logout", { method: "POST" }).catch(() => {});
    setLoggedIn(false);
  };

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
    <div className="report-spectrum-dashboard min-h-screen bg-[var(--dash-bg)] pb-16">
      <header className="bg-[var(--bot-navy)] text-white px-6 py-4 sticky top-0 z-50 shadow-md">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="bg-white rounded-lg px-3 py-2 flex items-center">
              <img src="/__mockup/images/brand-bot-logo.png" alt="Brain Omega Test" className="h-6 object-contain" />
            </div>
            <div>
              <div className="text-[10px] font-bold uppercase tracking-widest text-[var(--bot-cyan)]">Brain Omega Test</div>
              <div className="font-display font-bold text-xl">Admin Dashboard</div>
            </div>
          </div>
          <button
            onClick={logout}
            className="text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-lg border border-white/30 hover:bg-white/10 transition"
          >
            Log Out
          </button>
        </div>
      </header>
      <main className="max-w-4xl mx-auto px-4 md:px-6 py-10">
        <h2 className="font-display font-bold text-lg text-[var(--bot-navy)] uppercase tracking-wider mb-4">Manage</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <NavCard
            title="Customer Report"
            desc="View the customer-facing Brain Omega Test report exactly as customers see it."
            href={`${BASE}/Report`}
          />
          <NavCard
            title="Report Copy Editor"
            desc="Edit every block of descriptive text on the report — changes save to the backend."
            href={`${BASE}/CopyEditor`}
          />
        </div>
      </main>
    </div>
  );
}
