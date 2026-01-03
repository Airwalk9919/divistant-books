"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { Navbar } from "@/components/navbar";
import { BookForm, type BookInput } from "@/components/book-form";
import { useCreateBook } from "@/features/books/hooks";
import { useAuthStore } from "@/store/auth";

export default function NewBookPage() {
  const router = useRouter();
  const user = useAuthStore((s) => s.user);
  const [saving, setSaving] = useState(false);

  const create = useCreateBook();

  if (!user) {
    router.push("/login");
    return null;
  }

  const onSubmit = async (data: BookInput) => {
    setSaving(true);
    try {
      const created = await create.mutateAsync(data as any);
      toast.success("Book created");
      router.push(`/books/${created.id}`);
    } catch (e: any) {
      toast.error(e?.response?.data?.message ?? "Failed to create");
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-2xl p-4">
        <div className="rounded-lg border p-4 space-y-4">
          <div className="text-xl font-semibold">New Book</div>
          <BookForm onSubmit={onSubmit} submitting={saving} />
        </div>
      </main>
    </>
  );
}
