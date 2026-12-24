import { Suspense } from "react";
import { LoginForm } from "@/components/LoginForm";
import { Loading } from "@/components/ui";

export default function AdminLoginPage() {
  return (
    <Suspense fallback={<Loading />}>
      <LoginForm portal="admin" title="Đăng nhập quản lý" sub="Dành cho nhân viên quản lý nhà xe." />
    </Suspense>
  );
}
