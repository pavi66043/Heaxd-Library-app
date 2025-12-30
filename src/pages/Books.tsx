import { useEffect, useState } from "react";
import { LibraryAPI } from "../library/services";
import type { Book } from "../library/types";
import { useAuth } from "../auth/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Books() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);

  const loadBooks = async () => {
    setLoading(true);
    const data = await LibraryAPI.getBooks();
    setBooks(data);
    setLoading(false);
  };

  const [toast, setToast] = useState<{
    message: string;
    type: "success" | "error";
  } | null>(null);

  useEffect(() => {
    loadBooks();
  }, []);

  const borrowBook = (book: Book) => {
    try {
      LibraryAPI.borrowBook(user!.id, user!.name, book);
      setToast({
        message: "Book borrowed successfully!",
        type: "success",
      });
      loadBooks();
    } catch (e: any) {
      setToast({
        message: e.message,
        type: "error",
      });
    }

    setTimeout(() => setToast(null), 3000);
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <>
      <div className="dashboard-header">
        <div>
          <h2>Hello, {user?.name}</h2>
          <span>Role: USER</span>
        </div>
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>

      <div className="dashboard">
        <h3>Available Books</h3>

        {loading ? (
          <div className="loader"></div>
        ) : (
          <div className="book-grid">
            {books.map((book) => (
              <div className="book-card" key={book.id}>
                <h3>{book.title}</h3>

                <div
                  className={
                    book.stock > 0 ? "stock-available" : "stock-unavailable"
                  }
                >
                  {book.stock > 0 ? `${book.stock} Available` : "Not Available"}
                </div>

                <button
                  disabled={book.stock <= 0}
                  onClick={() => borrowBook(book)}
                >
                  Borrow Book
                </button>
              </div>
            ))}
            {toast && (
              <div className={`toast toast-${toast.type}`}>{toast.message}</div>
            )}
          </div>
        )}
      </div>
    </>
  );
}
