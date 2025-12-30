import { useEffect, useState } from "react";
import { LibraryAPI } from "../library/services";
import type { Book, BorrowRecord } from "../library/types";
import { useAuth } from "../auth/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Admin() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const [books, setBooks] = useState<Book[]>([]);
  const [borrowed, setBorrowed] = useState<BorrowRecord[]>([]);
  const [title, setTitle] = useState("");
  const [stock, setStock] = useState(1);
  const [editId, setEditId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    setLoading(true);
    setBooks(await LibraryAPI.getBooks());
    setBorrowed(LibraryAPI.getBorrowed());
    setLoading(false);
  };

  useEffect(() => {
    loadData();
  }, []);

  const saveBook = () => {
    if (!title) return;

    if (editId) {
      LibraryAPI.updateBook(editId, title, stock);
      setEditId(null);
    } else {
      LibraryAPI.addBook(title, stock);
    }

    setTitle("");
    setStock(1);
    loadData();
  };

  const editBook = (book: Book) => {
    setEditId(book.id);
    setTitle(book.title);
    setStock(book.stock);
  };

  const deleteBook = (id: string) => {
    LibraryAPI.deleteBook(id);
    loadData();
  };

  const returnBook = (userId: string, bookId: string) => {
    LibraryAPI.returnBook(userId, bookId);
    loadData();
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <>
      <div className="dashboard-header">
        <div>
          <h2>Admin Dashboard</h2>
          <span>Role: ADMIN</span>
        </div>
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>

      <div className="admin-page">
        {loading ? (
          <div className="loader"></div>
        ) : (
          <>
            {/* --------------------------------ADD / EDIT ----------------------------*/}
            <div className="admin-section">
              <h3>{editId ? "Edit Book" : "Add Book"}</h3>
              <div className="admin-form">
                <input
                  placeholder="Book title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
                <input
                  type="number"
                  value={stock}
                  onChange={(e) => setStock(Number(e.target.value))}
                />
                <button onClick={saveBook}>{editId ? "Update" : "Add"}</button>
              </div>
            </div>

            {/* ----------------------------INVENTORY --------------------------------------*/}
            <div className="admin-section">
              <h3>Inventory</h3>
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Stock</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {books.map((book) => (
                    <tr key={book.id}>
                      <td>{book.title}</td>
                      <td>{book.stock}</td>
                      <td>
                        <button
                          className="btn btn-edit"
                          onClick={() => editBook(book)}
                        >
                          Edit
                        </button>{" "}
                        <button
                          className="btn btn-delete"
                          onClick={() => deleteBook(book.id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* --------------------------BORROW TRACKING -------------------------*/}
            <div className="admin-section">
              <h3>Borrowed Books</h3>
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>User</th>
                    <th>Book</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {borrowed.map((b, i) => (
                    <tr key={i}>
                      <td>{b.userName}</td>
                      <td>{b.bookTitle}</td>
                      <td
                        className={
                          b.returned ? "status-returned" : "status-not-returned"
                        }
                      >
                        {b.returned ? "Returned" : "Not Returned"}
                      </td>
                      <td>
                        {!b.returned && (
                          <button
                            className="btn btn-return"
                            onClick={() => returnBook(b.userId, b.bookId)}
                          >
                            Mark Returned
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </>
  );
}
