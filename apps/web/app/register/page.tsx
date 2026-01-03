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
  name: z.string().min(1),
  email: z.string().email(),
  password: z.string().min(6),
});

export default function RegisterPage() {
  const router = useRouter();
  const setAuth = useAuthStore((s) => s.setAuth);

  const [name, setName] = useState("Aldy");
  const [email, setEmail] = useState(`aldy${Date.now()}@demo.com`);
  const [password, setPassword] = useState("password123");
  const [loading, setLoading] = useState(false);

  const onSubmit = async () => {
    const parsed = Schema.safeParse({ name, email, password });
    if (!parsed.success) return toast.error("Invalid form");

    setLoading(true);
    try {
      const res = await api.post("/auth/register", parsed.data);

      const token = res.data?.token ?? res.data?.data?.token;
      const user = res.data?.user ?? res.data?.data?.user;

      if (token && user) {
        setAuth(token, user);
        toast.success("Registered & logged in");
        router.push("/");
        return;
      }

      toast.success("Registered. Please login.");
      router.push("/login");
    } catch (e: any) {
      toast.error(e?.response?.data?.message ?? "Register failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-md p-4">
        <div className="rounded-lg border p-4 space-y-3">
          <div className="text-xl font-semibold">Register</div>

          <input className="h-10 w-full rounded-md border px-3" value={name} onChange={(e) => setName(e.target.value)} />
          <input className="h-10 w-full rounded-md border px-3" value={email} onChange={(e) => setEmail(e.target.value)} />
          <input className="h-10 w-full rounded-md border px-3" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />

          <Button className="w-full" onClick={onSubmit} disabled={loading}>
            {loading ? "Creating..." : "Create account"}
          </Button>
        </div>
      </main>
    </>
  );
}
