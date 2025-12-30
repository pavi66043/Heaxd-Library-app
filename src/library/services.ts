import type { Book, BorrowRecord } from "./types";

const BOOKS_KEY = "library_books";
const BORROWED_KEY = "library_borrowed";

/* ---------------- HELPERS ---------------- */

const loadBooks = (): Book[] =>
  JSON.parse(localStorage.getItem(BOOKS_KEY) || "[]");

const saveBooks = (books: Book[]) =>
  localStorage.setItem(BOOKS_KEY, JSON.stringify(books));

const loadBorrowed = (): BorrowRecord[] =>
  JSON.parse(localStorage.getItem(BORROWED_KEY) || "[]");

const saveBorrowed = (records: BorrowRecord[]) =>
  localStorage.setItem(BORROWED_KEY, JSON.stringify(records));

/* -------- INITIAL SEED (RUNS ONCE) -------- */

const seedData = () => {
  if (!localStorage.getItem(BOOKS_KEY)) {
    const initialBooks: Book[] = [
      { id: "1", title: "Clean Code", stock: 0 },
      { id: "2", title: "Refactoring", stock: 1 },
      { id: "3", title: "Design Patterns", stock: 0 },
    ];
    saveBooks(initialBooks);
  }

  if (!localStorage.getItem(BORROWED_KEY)) {
    saveBorrowed([]);
  }
};

seedData();

/* ---------------- API ---------------- */

export const LibraryAPI = {
  /* ----------------------------BOOK CRUD --------------------------------*/
  getBooks: async (): Promise<Book[]> => {
    return loadBooks();
  },

  addBook: (title: string, stock: number) => {
    const books = loadBooks();
    books.push({
      id: Date.now().toString(),
      title,
      stock,
    });
    saveBooks(books);
  },

  updateBook: (id: string, title: string, stock: number) => {
    const books = loadBooks().map((book) =>
      book.id === id ? { ...book, title, stock } : book
    );
    saveBooks(books);
  },

  deleteBook: (id: string) => {
    const books = loadBooks().filter((b) => b.id !== id);
    const borrowed = loadBorrowed().filter((b) => b.bookId !== id);

    saveBooks(books);
    saveBorrowed(borrowed);
  },

  /* --------------------------BORROW ----------------------------------*/
  borrowBook: (userId: string, userName: string, book: Book) => {
    const borrowed = loadBorrowed();
    const books = loadBooks();

    const userBooks = borrowed.filter(
      (b) => b.userId === userId && !b.returned
    );

    if (userBooks.length >= 2) {
      throw new Error("Maximum 2 books allowed");
    }

    const targetBook = books.find((b) => b.id === book.id);
    if (!targetBook || targetBook.stock <= 0) {
      throw new Error("Book not available");
    }

    targetBook.stock -= 1;

    borrowed.push({
      userId,
      userName,
      bookId: book.id,
      bookTitle: book.title,
      returned: false,
    });

    saveBooks(books);
    saveBorrowed(borrowed);
  },

  /* --------------------------------RETURN--------------------------- */
  returnBook: (userId: string, bookId: string) => {
    const borrowed = loadBorrowed();
    const books = loadBooks();

    const record = borrowed.find(
      (b) => b.userId === userId && b.bookId === bookId && !b.returned
    );

    if (!record) throw new Error("Invalid return");

    record.returned = true;

    const book = books.find((b) => b.id === bookId);
    if (book) book.stock += 1;

    saveBooks(books);
    saveBorrowed(borrowed);
  },

  /* ----------------------------TRACKING-----------------------------*/
  getBorrowed: (): BorrowRecord[] => {
    return loadBorrowed();
  },
};
