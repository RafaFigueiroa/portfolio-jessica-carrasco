import AdminLogin from "./ui/admin-login";
import AdminHome from "./ui/admin-home";
import { cookies } from "next/headers";
import { ADMIN_SESSION_COOKIE, isValidAdminSession } from "@/app/lib/admin-auth";

export default async function AdminPage() {
  const session = (await cookies()).get(ADMIN_SESSION_COOKIE)?.value;
  return isValidAdminSession(session) ? <AdminHome /> : <AdminLogin />;
}
