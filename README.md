# Fullstack Books (Todo-style) Application

A fullstack web application built as part of a technical test.
This project demonstrates authentication, protected CRUD operations,
search/filtering, and frontend–backend integration using a modern stack.

---

## Tech Stack

### Backend
- Node.js
- Express
- Prisma ORM
- Database: SQLite / MySQL (via Prisma)
- JWT Authentication

### Frontend
- Next.js (App Router)
- TypeScript
- Tailwind CSS
- React Query
- Zustand
- Axios
- Zod
- Sonner (toast notifications)

---

## Features

### Authentication
- User login
- Protected routes for create, update, and delete
- Logout functionality

### Books (Todo-style CRUD)
- Get all books
- Search books by title or author
- Create new book (protected)
- Update existing book (protected)
- Delete book (protected)

> The Books entity is used as the main data model and can be treated
> similarly to a Todo list for CRUD and filtering purposes.

---

## Progress Checklist

### Must-have
- [x] Backend running on http://localhost:4000
- [x] Frontend running on http://localhost:3000
- [x] Search endpoint works (no 500 error)
- [x] CRUD Books (Create, Read, Update, Delete)
- [x] Authentication flow (login, logout)

### Nice-to-have / Future Improvements
- [ ] Debounce search input (300–500ms)
- [ ] Improved loading, error, and empty states
- [ ] UI redesign using shadcn/ui components
- [ ] Additional UX polish and animations

---
## Notes

Karena keterbatasan waktu, desain antarmuka (UI) pada proyek ini dibuat secara minimal.
Fokus utama dari submission ini adalah pada fungsionalitas, arsitektur aplikasi,
serta ketepatan alur autentikasi dan operasi CRUD.
Penyempurnaan tampilan dan peningkatan UI dapat dengan mudah dilakukan
pada tahap selanjutnya tanpa mengubah logika inti aplikasi.