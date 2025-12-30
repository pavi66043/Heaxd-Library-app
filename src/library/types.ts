export type Role = "USER" | "ADMIN";

export interface User {
  id: string;
  name: string;
  role: Role;
}

export interface Book {
  id: string;
  title: string;
  stock: number;
}

export interface BorrowRecord {
  userId: string;
  userName: string;
  bookId: string;
  bookTitle: string;
}

export interface Book {
  id: string;
  title: string;
  stock: number;
}

export interface BorrowRecord {
  userId: string;
  userName: string;
  bookId: string;
  bookTitle: string;
  returned: boolean;
}

export interface Book {
  id: string;
  title: string;
  stock: number;
}

export interface BorrowRecord {
  userId: string;
  userName: string;
  bookId: string;
  bookTitle: string;
  returned: boolean;
}
