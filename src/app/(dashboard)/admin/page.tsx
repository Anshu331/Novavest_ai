"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Card } from "@/components/ui/card";
import { formatDate } from "@/lib/format";

interface AdminUser {
  _id: string;
  name: string;
  email: string;
  role: string;
  createdAt: string;
}

export default function AdminPage() {
  const router = useRouter();
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [role, setRole] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadUsers = useCallback(async () => {
    const res = await fetch("/api/admin/users");
    if (res.status === 403) {
      setRole("investor");
      return;
    }
    if (!res.ok) {
      setError("Could not load users.");
      return;
    }
    const data = await res.json();
    setUsers(data.users ?? []);
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function init() {
      try {
        const profileRes = await fetch("/api/profile");
        const profileData = await profileRes.json();
        const userRole = profileData.user?.role ?? "investor";
        if (cancelled) return;
        setRole(userRole);

        if (userRole !== "admin") return;

        await loadUsers();
      } catch {
        if (!cancelled) setError("Something went wrong.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    init();
    return () => {
      cancelled = true;
    };
  }, [loadUsers]);

  useEffect(() => {
    if (!loading && role !== null && role !== "admin") {
      router.replace("/dashboard");
    }
  }, [loading, role, router]);

  async function updateRole(id: string, newRole: string) {
    const prev = users;
    setUsers((list) =>
      list.map((u) => (u._id === id ? { ...u, role: newRole } : u))
    );

    const res = await fetch("/api/admin/users", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId: id, role: newRole }),
    });

    if (!res.ok) {
      setUsers(prev);
      setError("Failed to update role.");
    }
  }

  if (loading || role === null) {
    return (
      <div>
        <h1 className="mb-2 text-xl font-bold text-[var(--nv-text)] sm:text-2xl">
          Admin
        </h1>
        <p className="text-sm text-[var(--nv-text-muted)]">Loading…</p>
      </div>
    );
  }

  if (role !== "admin") {
    return (
      <div>
        <p className="text-sm text-[var(--nv-text-muted)]">Redirecting…</p>
      </div>
    );
  }

  return (
    <div>
      <h1 className="mb-2 text-xl font-bold text-[var(--nv-text)] sm:text-2xl">
        Admin
      </h1>
      <p className="mb-6 text-sm text-[var(--nv-text-muted)] sm:mb-8 sm:text-base">
        User management
      </p>

      {error && (
        <p className="mb-4 text-sm text-red-400" role="alert">
          {error}
        </p>
      )}

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[var(--nv-border)] text-left text-[var(--nv-text-muted)]">
                <th className="pb-3 pr-4">Name</th>
                <th className="pb-3 pr-4">Email</th>
                <th className="pb-3 pr-4">Role</th>
                <th className="pb-3">Joined</th>
              </tr>
            </thead>
            <tbody>
              {users.length === 0 ? (
                <tr>
                  <td
                    colSpan={4}
                    className="py-6 text-center text-[var(--nv-text-muted)]"
                  >
                    No users found.
                  </td>
                </tr>
              ) : (
                users.map((u) => (
                  <tr
                    key={u._id}
                    className="border-b border-[var(--nv-border-subtle)]"
                  >
                    <td className="py-3 pr-4 text-[var(--nv-text)]">
                      {u.name}
                    </td>
                    <td className="py-3 pr-4 text-[var(--nv-text-secondary)]">
                      {u.email}
                    </td>
                    <td className="py-3 pr-4">
                      <select
                        value={u.role}
                        onChange={(e) => updateRole(u._id, e.target.value)}
                        className="rounded border border-[var(--nv-border)] bg-[var(--nv-bg-card)] px-2 py-1 text-[var(--nv-text)]"
                      >
                        <option value="investor">investor</option>
                        <option value="analyst">analyst</option>
                        <option value="admin">admin</option>
                      </select>
                    </td>
                    <td className="py-3 text-[var(--nv-text-secondary)]">
                      {formatDate(u.createdAt)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
