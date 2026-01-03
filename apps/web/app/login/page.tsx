"use client";

import { z } from "zod";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { useAuthStore } from "@/store/auth";
import { Navbar } from "@/components/navbar";
import { Button } from "@/components/ui/button";

const Schema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export default function LoginPage() {
  const router = useRouter();
  const setAuth = useAuthStore((s) => s.setAuth);

  const [email, setEmail] = useState("admin@demo.com");
  const [password, setPassword] = useState("password123");
  const [loading, setLoading] = useState(false);

  const onSubmit = async () => {
    const parsed = Schema.safeParse({ email, password });
    if (!parsed.success) return toast.error("Email/password invalid");

    setLoading(true);
    try {
      const res = await api.post("/auth/login", parsed.data);

      // support {token,user} OR {data:{token,user}}
      const token = res.data?.token ?? res.data?.data?.token;
      const user = res.data?.user ?? res.data?.data?.user;

      if (!token || !user) {
        console.log("LOGIN RES", res.data);
        toast.error("Login response invalid (cek console)");
        return;
      }

      setAuth(token, user);
      toast.success("Logged in");
      router.push("/");
    } catch (e: any) {
      toast.error(e?.response?.data?.message ?? "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-md p-4">
        <div className="rounded-lg border p-4 space-y-3">
          <div className="text-xl font-semibold">Login</div>

          <input className="h-10 w-full rounded-md border px-3" value={email} onChange={(e) => setEmail(e.target.value)} />
          <input className="h-10 w-full rounded-md border px-3" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />

          <Button className="w-full" onClick={onSubmit} disabled={loading}>
            {loading ? "Signing in..." : "Sign in"}
          </Button>
        </div>
      </main>
    </>
  );
}