import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth";
import bookRoutes from "./routes/books";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => res.json({ ok: true }));

app.use("/auth", authRoutes);
app.use("/books", bookRoutes);

const port = Number(process.env.PORT || 4000);
app.listen(port, () => console.log(`✅ API running on http://localhost:${port}`));
