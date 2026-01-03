import { Router } from "express";
import { z } from "zod";
import { Prisma } from "@prisma/client";
import { prisma } from "../lib/prisma";
import { requireAuth } from "../middleware/auth";

const router = Router();

// PROTECTED schema (taruh di atas biar bisa dipakai semua handler)
const BookSchema = z.object({
  title: z.string().min(1),
  author: z.string().min(1),
  description: z.string().min(1),
  publishedYear: z.number().int().optional(),
});

// PUBLIC: list + search
router.get("/", async (req, res) => {
  const search = String(req.query.search || "").trim();

  const books = await prisma.book.findMany({
    where: search
      ? {
          OR: [
            { title:  { contains: search } },
            { author: { contains: search } },
          ],
        }
      : undefined,
    orderBy: { createdAt: "desc" },
  });

  return res.json({ data: books });
});

// (opsional tapi bagus) PUBLIC: detail
router.get("/:id", async (req, res) => {
  const id = String(req.params.id || "").trim();
  if (!id) return res.status(400).json({ message: "Invalid id" });

  const book = await prisma.book.findUnique({ where: { id } });
  if (!book) return res.status(404).json({ message: "Book not found" });

  return res.json({ data: book });
});

// PROTECTED: create
router.post("/", requireAuth, async (req, res) => {
  const parsed = BookSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ message: "Invalid payload", issues: parsed.error.issues });
  }

  const created = await prisma.book.create({ data: parsed.data });
  return res.status(201).json({ data: created });
});

// PROTECTED: update
router.put("/:id", requireAuth, async (req, res) => {
  const id = String(req.params.id || "").trim();
  if (!id) return res.status(400).json({ message: "Invalid id" });

  const parsed = BookSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ message: "Invalid payload", issues: parsed.error.issues });
  }

  try {
    const updated = await prisma.book.update({
      where: { id },
      data: parsed.data,
    });
    return res.json({ data: updated });
  } catch (e: any) {
    if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2025") {
      return res.status(404).json({ message: "Book not found" });
    }
    console.error(e);
    return res.status(500).json({ message: "Internal server error" });
  }
});

// PROTECTED: delete
router.delete("/:id", requireAuth, async (req, res) => {
  const id = String(req.params.id || "").trim();
  if (!id) return res.status(400).json({ message: "Invalid id" });

  try {
    await prisma.book.delete({ where: { id } });
    return res.json({ ok: true });
  } catch (e: any) {
    if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2025") {
      return res.status(404).json({ message: "Book not found" });
    }
    console.error(e);
    return res.status(500).json({ message: "Internal server error" });
  }
});

export default router;
