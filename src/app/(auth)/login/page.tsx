import Link from "next/link";
import { LoginForm } from "@/components/auth/LoginForm";
import { ThemeFloatingToggle } from "@/components/theme/ThemeFloatingToggle";

export default function LoginPage() {
  return (
    <>
      <ThemeFloatingToggle />
      <div className="flex min-h-screen items-center justify-center bg-[var(--nv-bg)] px-4 py-8 sm:px-6">
      <div className="w-full max-w-md rounded-2xl border border-[var(--nv-border)] bg-[var(--nv-surface)] p-6 backdrop-blur-xl sm:p-8">
        <Link href="/" className="mb-8 block text-center text-2xl font-bold text-[var(--nv-text)]">
          Nova<span className="text-[#4F8EF7]">Vest</span> AI
        </Link>
        <h1 className="mb-2 text-center text-xl font-semibold text-[var(--nv-text)]">
          Welcome back
        </h1>
        <p className="mb-8 text-center text-sm text-[var(--nv-text-muted)]">
          Sign in to your portfolio dashboard
        </p>
        <LoginForm />
      </div>
      </div>
    </>
  );
}
