"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";

export function Header() {
  const { user, ready, logout } = useAuth();
  const router = useRouter();
  const path = usePathname();
  const link = "rounded px-2 py-1 hover:bg-white/10";
  return (
    <header className="bg-road text-white">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3" aria-label="Điều hướng chính">
        <Link href="/" className="mr-auto text-lg font-bold tracking-tight">Chuyến Việt</Link>
        <Link href="/" className={link}>Tìm chuyến</Link>
        {user?.role === "CUSTOMER" && <Link href="/bookings" className={link}>Vé của tôi</Link>}
        {user?.role === "ADMIN" && <Link href="/admin" className={link}>Quản trị</Link>}
        {ready && !user && !path.startsWith("/admin") && (<><Link href="/login" className={link}>Đăng nhập</Link><Link href="/register" className="rounded bg-signal px-3 py-1 font-medium text-ink hover:brightness-95">Đăng ký</Link></>)}
        {user && (<>
          <Link href="/account" className={link}>{user.fullName}</Link>
          <button className={`${link} cursor-pointer`} onClick={async () => { const to = user.role === "ADMIN" ? "/admin/login" : "/"; await logout(); router.push(to); }}>Đăng xuất</button>
        </>)}
      </nav>
    </header>
  );
}
