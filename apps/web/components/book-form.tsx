"use client";

import { z } from "zod";
import { useState } from "react";

export const BookSchema = z.object({
  title: z.string().min(1),
  author: z.string().min(1),
  description: z.string().min(1),
  publishedYear: z
    .preprocess((v) => (v === "" || v == null ? undefined : Number(v)), z.number().int().optional())
    .optional(),
});

export type BookInput = z.infer<typeof BookSchema>;

export function BookForm({
  initial,
  onSubmit,
  submitting,
}: {
  initial?: Partial<BookInput>;
  onSubmit: (data: BookInput) => void;
  submitting?: boolean;
}) {
  const [title, setTitle] = useState(initial?.title ?? "");
  const [author, setAuthor] = useState(initial?.author ?? "");
  const [description, setDescription] = useState(initial?.description ?? "");
  const [publishedYear, setPublishedYear] = useState(initial?.publishedYear ? String(initial.publishedYear) : "");

  const handle = () => {
    const parsed = BookSchema.safeParse({ title, author, description, publishedYear });
    if (!parsed.success) return alert("Invalid form");
    onSubmit(parsed.data);
  };

  return (
    <div className="space-y-3">
      <input className="h-10 w-full rounded-md border px-3" placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
      <input className="h-10 w-full rounded-md border px-3" placeholder="Author" value={author} onChange={(e) => setAuthor(e.target.value)} />
      <input className="h-10 w-full rounded-md border px-3" placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} />
      <input className="h-10 w-full rounded-md border px-3" placeholder="Published Year (optional)" value={publishedYear} onChange={(e) => setPublishedYear(e.target.value)} />

      <button className="h-10 rounded-md bg-black px-4 text-white disabled:opacity-50" onClick={handle} disabled={submitting}>
        {submitting ? "Saving..." : "Save"}
      </button>
    </div>
  );
}