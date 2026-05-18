"use client";

import { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ThemeSelector } from "@/components/theme/ThemeSelector";

export default function SettingsPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    aiSignals: true,
  });
  const [aiPrefs, setAiPrefs] = useState({ riskTolerance: 5, signalFrequency: 5 });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    fetch("/api/profile")
      .then((r) => r.json())
      .then((d) => {
        if (d.user) {
          setName(d.user.name ?? "");
          setEmail(d.user.email ?? "");
          if (d.user.notifications) setNotifications(d.user.notifications);
          if (d.user.aiPreferences) setAiPrefs(d.user.aiPreferences);
        }
      })
      .catch(() => {});
  }, []);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    await fetch("/api/profile", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        email,
        notifications,
        aiPreferences: aiPrefs,
      }),
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  }

  return (
    <>
      <h1 className="mb-2 text-xl font-bold text-[var(--nv-text)] sm:text-2xl">
        Settings
      </h1>
      <p className="mb-6 text-sm text-[var(--nv-text-muted)] sm:mb-8 sm:text-base">
        Manage your profile and preferences
      </p>

      <form onSubmit={handleSave} className="max-w-xl space-y-8">
        <Card>
          <h2 className="mb-4 text-lg font-semibold text-[var(--nv-text)]">
            Appearance
          </h2>
          <p className="mb-4 text-sm text-[var(--nv-text-muted)]">
            Choose light, dark, or match your system preference.
          </p>
          <ThemeSelector />
        </Card>

        <div id="profile" className="scroll-mt-24">
          <Card>
          <h2 className="mb-4 text-lg font-semibold text-[var(--nv-text)]">
            Profile
          </h2>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input id="name" value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>
          </Card>
        </div>

        <Card>
          <h2 className="mb-4 text-lg font-semibold text-[var(--nv-text)]">Notifications</h2>
          <ul className="space-y-3">
            {(
              [
                ["email", "Email alerts"],
                ["push", "Push notifications"],
                ["aiSignals", "AI signal alerts"],
              ] as const
            ).map(([key, label]) => (
              <li key={key}>
                <label className="flex items-center justify-between">
                  <span className="text-[var(--nv-text-body)]">{label}</span>
                  <input
                    type="checkbox"
                    checked={notifications[key]}
                    onChange={(e) =>
                      setNotifications((n) => ({ ...n, [key]: e.target.checked }))
                    }
                    className="h-4 w-4 rounded accent-[#4F8EF7]"
                  />
                </label>
              </li>
            ))}
          </ul>
        </Card>

        <Card>
          <h2 className="mb-4 text-lg font-semibold text-[var(--nv-text)]">AI Preferences</h2>
          <div className="space-y-6">
            <div>
              <Label>Risk tolerance: {aiPrefs.riskTolerance}</Label>
              <input
                type="range"
                min={1}
                max={10}
                value={aiPrefs.riskTolerance}
                onChange={(e) =>
                  setAiPrefs((p) => ({
                    ...p,
                    riskTolerance: Number(e.target.value),
                  }))
                }
                className="mt-2 w-full accent-[#4F8EF7]"
              />
            </div>
            <div>
              <Label>Signal frequency: {aiPrefs.signalFrequency}</Label>
              <input
                type="range"
                min={1}
                max={10}
                value={aiPrefs.signalFrequency}
                onChange={(e) =>
                  setAiPrefs((p) => ({
                    ...p,
                    signalFrequency: Number(e.target.value),
                  }))
                }
                className="mt-2 w-full accent-[#4F8EF7]"
              />
            </div>
          </div>
        </Card>

        <Button type="submit">{saved ? "Saved!" : "Save changes"}</Button>
      </form>
    </>
  );
}
