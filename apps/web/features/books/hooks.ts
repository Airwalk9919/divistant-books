import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import type { Book } from "@/types/book";

export function useBooks(search: string) {
  return useQuery({
    queryKey: ["books", search],
    queryFn: async () => {
      const res = await api.get<{ data: Book[] }>("/books", {
        params: { search: search || undefined },
      });
      return res.data.data;
    },
  });
}

export function useBook(id: string) {
  return useQuery({
    queryKey: ["book", id],
    queryFn: async () => {
      const res = await api.get<{ data: Book }>(`/books/${id}`);
      return res.data.data;
    },
    enabled: !!id,
  });
}

export function useCreateBook() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (payload: Omit<Book, "id">) => {
      const res = await api.post<{ data: Book }>("/books", payload);
      return res.data.data;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["books"] }),
  });
}

export function useUpdateBook(id: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (payload: Omit<Book, "id">) => {
      const res = await api.put<{ data: Book }>(`/books/${id}`, payload);
      return res.data.data;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["books"] });
      qc.invalidateQueries({ queryKey: ["book", id] });
    },
  });
}

export function useDeleteBook() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      await api.delete(`/books/${id}`);
      return true;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["books"] }),
  });
}
