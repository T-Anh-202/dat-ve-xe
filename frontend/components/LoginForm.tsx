"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { ErrorBox, Field, PageTitle } from "@/components/ui";
import { errMsg } from "@/lib/api";
import { useAuth } from "@/lib/auth-context";
import { safeNext } from "@/lib/safe-next";

export function LoginForm({ portal, title, sub, children }: { portal: "customer" | "admin"; title: string; sub?: string; children?: ReactNode }) {
  const { user, ready, login } = useAuth();
  const router = useRouter();
  const next = useSearchParams().get("next");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  // Da dang nhap dung loai tai khoan thi khong hien lai bieu mau.
  const matched = ready && user?.role === (portal === "admin" ? "ADMIN" : "CUSTOMER");
  useEffect(() => {
    if (matched) router.replace(safeNext(next, portal));
  }, [matched, next, portal, router]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim() || !password) return setErr("Nhập email và mật khẩu.");
    setBusy(true); setErr("");
    try { await login(email.trim(), password, portal); }
    catch (e) { setErr(errMsg(e)); setBusy(false); }
  }

  return (
    <div className="mx-auto max-w-md">
      <PageTitle sub={sub}>{title}</PageTitle>
      <form onSubmit={submit} className={`card space-y-4 p-6 ${portal === "admin" ? "border-t-4 border-t-road" : ""}`} noValidate>
        <Field label="Email" htmlFor="email"><input id="email" type="email" autoComplete="username" autoFocus className="input" value={email} onChange={(e) => setEmail(e.target.value)} /></Field>
        <Field label="Mật khẩu" htmlFor="password">
          <div className="flex gap-2">
            <input id="password" type={show ? "text" : "password"} autoComplete="current-password" className="input" value={password} onChange={(e) => setPassword(e.target.value)} />
            <button type="button" className="btn shrink-0" aria-pressed={show} aria-controls="password" onClick={() => setShow((v) => !v)}>{show ? "Ẩn" : "Hiện"}</button>
          </div>
        </Field>
        {err && <ErrorBox message={err} />}
        <button className="btn btn-primary w-full" disabled={busy}>{busy ? "Đang đăng nhập…" : "Đăng nhập"}</button>
        {children}
      </form>
    </div>
  );
}
