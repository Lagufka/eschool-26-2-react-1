import { useState } from "react";
import BookCard from "./BookCard";

function BookOrder() {
  const initialBooks = [
    { id: 1, title: 'Дюна', author: 'Фрэнк Герберт', price: 900, qty: 0, type: 'paper', cover: 'soft' },
    { id: 2, title: 'Мастер и Маргарита', author: 'Михаил Булгаков', price: 400, qty: 0, type: 'ebook' },
    { id: 3, title: 'Атомные привычки', author: 'Джеймс Клир', price: 650, qty: 0, type: 'paper', cover: 'soft' },
  ];
  
  const [books, setBooks] = useState(initialBooks);
  const [delivery, setDelivery] = useState(null);
  const [isGift, setIsGift] = useState(false);
  const [sent, setSent] = useState(false);

  const patchBook = (id, patch) => {
    setBooks((prev) =>
      prev.map((book) =>
        book.id === id ? { ...book, ...patch } : book
      )
    );
  };

  return (
    <div>
      {books.map((book) => (
        <BookCard
          key={book.id}
          book={book}
          onChange={(patch) => patchBook(book.id, patch)}
        />
      ))}
    </div>
  );
}

export default BookOrder;
