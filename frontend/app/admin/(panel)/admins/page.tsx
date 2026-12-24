"use client";
import { useState } from "react";
import { ErrorBox, Field, Loading, Notice, PageTitle } from "@/components/ui";
import { api, errMsg } from "@/lib/api";
import { useAuth } from "@/lib/auth-context";
import { dateTime } from "@/lib/format";
import { useFetch } from "@/lib/hooks";

const EMPTY = { fullName: "", email: "", password: "" };

export default function Admins() {
  const { user } = useAuth();
  const { data, error, loading, reload } = useFetch<any>("/api/admin/admins");
  const [f, setF] = useState(EMPTY);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement>) => setF((s) => ({ ...s, [k]: e.target.value }));

  async function create(e: React.FormEvent) {
    e.preventDefault();
    if (f.fullName.trim().length < 2) return setMsg({ ok: false, text: "Nhập họ tên (tối thiểu 2 ký tự)." });
    if (!/^\S+@\S+\.\S+$/.test(f.email.trim())) return setMsg({ ok: false, text: "Email không hợp lệ." });
    if (f.password.length < 8 || !/[A-Za-z]/.test(f.password) || !/[0-9]/.test(f.password)) return setMsg({ ok: false, text: "Mật khẩu tối thiểu 8 ký tự, gồm chữ và số." });
    setBusy(true); setMsg(null);
    try {
      await api("/api/admin/admins", { method: "POST", body: { fullName: f.fullName.trim(), email: f.email.trim(), password: f.password } });
      setMsg({ ok: true, text: `Đã tạo tài khoản quản lý ${f.email.trim()}.` }); setF(EMPTY); reload();
    } catch (e) { setMsg({ ok: false, text: errMsg(e) }); } finally { setBusy(false); }
  }
  async function setStatus(id: string, status: "ACTIVE" | "LOCKED") {
    try { await api(`/api/admin/admins/${id}/status`, { method: "PATCH", body: { status } }); setMsg(null); reload(); } catch (e) { setMsg({ ok: false, text: errMsg(e) }); }
  }

  return (
    <div className="space-y-4">
      <PageTitle>Tài khoản quản lý</PageTitle>
      {msg && (msg.ok ? <Notice tone="ok">{msg.text}</Notice> : <ErrorBox message={msg.text} />)}
      <form onSubmit={create} className="card grid gap-4 p-6 sm:grid-cols-3" noValidate>
        <Field label="Họ và tên" htmlFor="fullName"><input id="fullName" className="input" autoComplete="off" value={f.fullName} onChange={set("fullName")} /></Field>
        <Field label="Email" htmlFor="email"><input id="email" type="email" className="input" autoComplete="off" value={f.email} onChange={set("email")} /></Field>
        <Field label="Mật khẩu ban đầu" htmlFor="password"><input id="password" type="password" className="input" autoComplete="new-password" value={f.password} onChange={set("password")} /></Field>
        <div className="sm:col-span-3"><button className="btn btn-primary" disabled={busy}>{busy ? "Đang tạo…" : "Tạo tài khoản quản lý"}</button></div>
      </form>
      {loading && !data ? <Loading /> : error ? <ErrorBox message={error} onRetry={reload} /> : (
        <div className="card overflow-x-auto"><table className="table"><thead><tr><th>Họ tên</th><th>Email</th><th>Ngày tạo</th><th>Trạng thái</th><th /></tr></thead>
          <tbody>{data.items.map((u: any) => <tr key={u.id}><td className="font-medium">{u.fullName}</td><td>{u.email}</td><td>{dateTime(u.createdAt)}</td><td>{u.status === "ACTIVE" ? "Hoạt động" : "Đã khóa"}</td>
            <td className="text-right">{u.id === user?.id ? "Bạn" : u.status === "ACTIVE" ? <button className="btn btn-danger" onClick={() => setStatus(u.id, "LOCKED")}>Khóa</button> : <button className="btn" onClick={() => setStatus(u.id, "ACTIVE")}>Mở khóa</button>}</td></tr>)}</tbody></table></div>)}
    </div>
  );
}
