"use client";

import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { Navbar } from "@/components/navbar";
import { BookForm, type BookInput } from "@/components/book-form";
import { useAuthStore } from "@/store/auth";
import { useBook, useUpdateBook } from "@/features/books/hooks";

export default function EditBookPage() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const user = useAuthStore((s) => s.user);
  const [saving, setSaving] = useState(false);

  if (!user) {
    router.push("/login");
    return null;
  }

  const { data, isLoading } = useBook(params.id);
  const update = useUpdateBook(params.id);

  const onSubmit = async (payload: BookInput) => {
    setSaving(true);
    try {
      await update.mutateAsync(payload as any);
      toast.success("Book updated");
      router.push(`/books/${params.id}`);
    } catch (e: any) {
      toast.error(e?.response?.data?.message ?? "Failed to update");
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-2xl p-4">
        <div className="rounded-lg border p-4 space-y-4">
          <div className="text-xl font-semibold">Edit Book</div>

          {isLoading ? (
            <div>Loading...</div>
          ) : data ? (
            <BookForm
              initial={{
                title: data.title,
                author: data.author,
                description: data.description,
                publishedYear: data.publishedYear ?? undefined,
              }}
              onSubmit={onSubmit}
              submitting={saving}
            />
          ) : (
            <div>Not found</div>
          )}
        </div>
      </main>
    </>
  );
}
