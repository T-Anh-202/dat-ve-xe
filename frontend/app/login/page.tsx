import Link from "next/link";
import { Suspense } from "react";
import { LoginForm } from "@/components/LoginForm";
import { Loading } from "@/components/ui";

export default function LoginPage() {
  return (
    <Suspense fallback={<Loading />}>
      <LoginForm portal="customer" title="Đăng nhập">
        <p className="text-sm">Chưa có tài khoản? <Link className="text-road underline" href="/register">Đăng ký</Link></p>
      </LoginForm>
    </Suspense>
  );
}
