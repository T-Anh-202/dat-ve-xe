/** Chi cho chuyen huong noi bo, va khong vuot sang khu vuc cua cong dang nhap khac. */
export function safeNext(next: string | null, portal: "customer" | "admin"): string {
  const home = portal === "admin" ? "/admin" : "/";
  // "//host" va "/\\host" bi trinh duyet hieu la dia chi ngoai.
  if (!next || !/^\/(?![/\\])/.test(next) || /[\\\t\r\n]/.test(next)) return home;
  const inAdmin = /^\/admin(\/|\?|#|$)/.test(next);
  if (inAdmin !== (portal === "admin") || next.startsWith("/admin/login")) return home;
  return next;
}
