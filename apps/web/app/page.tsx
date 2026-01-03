"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { Navbar } from "@/components/navbar";
import { useAuthStore } from "@/store/auth";
import { useBooks, useDeleteBook } from "@/features/books/hooks";

export default function HomePage() {
  const user = useAuthStore((s) => s.user);
  const [search, setSearch] = useState("");

  const { data, isLoading } = useBooks(search);
  const books = useMemo(() => data ?? [], [data]);

  const del = useDeleteBook();

  const onDelete = async (id: string) => {
    try {
      await del.mutateAsync(id);
      toast.success("Book deleted");
    } catch (e: any) {
      toast.error(e?.response?.data?.message ?? "Failed to delete");
    }
  };

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-4xl p-4 space-y-4">
        <div className="flex items-center gap-2">
          <input
            className="h-10 flex-1 rounded-md border px-3"
            placeholder="Search by title/author..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {user && (
            <Link
              className="h-10 rounded-md bg-black px-4 text-white flex items-center"
              href="/books/new"
            >
              New
            </Link>
          )}
        </div>

        {isLoading ? (
          <div>Loading...</div>
        ) : (
          <div className="space-y-3">
            {books.map((b) => (
              <div key={b.id} className="rounded-lg border p-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <Link href={`/books/${b.id}`} className="font-semibold hover:underline">
                      {b.title}
                    </Link>
                    <div className="text-sm text-gray-600">{b.author}</div>
                    <div className="mt-2 text-sm line-clamp-2">{b.description}</div>
                  </div>

                  {user && (
                    <div className="flex gap-2">
                      <Link className="h-10 rounded-md border px-3 flex items-center" href={`/books/${b.id}/edit`}>
                        Edit
                      </Link>
                      <button
                        className="h-10 rounded-md bg-red-600 px-3 text-white disabled:opacity-50"
                        disabled={del.isPending}
                        onClick={() => onDelete(b.id)}
                      >
                        Delete
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}

            {books.length === 0 && <div className="text-sm text-gray-500">No books.</div>}
          </div>
        )}
      </main>
    </>
  );
}
