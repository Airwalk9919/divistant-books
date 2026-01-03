"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { Navbar } from "@/components/navbar";
import { useBook } from "@/features/books/hooks";
import { useAuthStore } from "@/store/auth";

export default function BookDetailPage() {
  const params = useParams<{ id: string }>();
  const user = useAuthStore((s) => s.user);

  const { data, isLoading } = useBook(params.id);

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-3xl p-4">
        {isLoading ? (
          <div>Loading...</div>
        ) : data ? (
          <div className="rounded-lg border p-4 space-y-2">
            <div className="text-2xl font-semibold">{data.title}</div>
            <div className="text-sm text-gray-600">
              {data.author} {data.publishedYear ? `• ${data.publishedYear}` : ""}
            </div>
            <p className="pt-2">{data.description}</p>

            <div className="pt-4 flex gap-2">
              <Link className="h-10 rounded-md border px-3 flex items-center" href="/">
                Back
              </Link>
              {user && (
                <Link className="h-10 rounded-md bg-black px-4 text-white flex items-center" href={`/books/${data.id}/edit`}>
                  Edit
                </Link>
              )}
            </div>
          </div>
        ) : (
          <div>Not found</div>
        )}
      </main>
    </>
  );
}
