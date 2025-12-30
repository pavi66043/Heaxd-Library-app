import type { Book } from "../library/types";

export default function BookCard({
  book,
  onBorrow,
}: {
  book: Book;
  onBorrow: () => void;
}) {
  const available = book.stock > 0;

  return (
    <div className="card p-4 flex flex-col gap-3">
      <h3 className="font-semibold">{book.title}</h3>

      <span
        className={`text-xs px-3 py-1 rounded-full w-fit ${
          available ? "bg-green-100 text-green-700" : "bg-red-100 text-red-600"
        }`}
      >
        {available ? `${book.stock} Available` : "Not Available"}
      </span>

      <button
        disabled={!available}
        onClick={onBorrow}
        className={`mt-auto ${
          available
            ? "btn-primary"
            : "bg-gray-300 text-gray-600 py-2 rounded-lg"
        }`}
      >
        Borrow Book
      </button>
    </div>
  );
}
