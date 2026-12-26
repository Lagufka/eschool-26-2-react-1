import { useState } from "react";
import BookCard from "./BookCard";
import DeliveryOptions from "./DeliveryOptions";
import GiftSection from "./GiftSection";
import OrderSummary from "./OrderSummary";

function BookOrder() {
  const initialBooks = [
    { id: 1, title: 'Дюна', author: 'Фрэнк Герберт', price: 900, qty: 0, type: 'paper', cover: 'soft' },
    { id: 2, title: 'Мастер и Маргарита', author: 'Михаил Булгаков', price: 400, qty: 0, type: 'ebook' },
    { id: 3, title: 'Атомные привычки', author: 'Джеймс Клир', price: 650, qty: 0, type: 'paper', cover: 'soft' },
  ];
  
  const [books, setBooks] = useState(initialBooks);
  const [delivery, setDelivery] = useState({});
  const [isGift, setIsGift] = useState(false);
  const [giftNote, setGiftNote] = useState("");
  const [sent, setSent] = useState(false);


  let booksCount = books.reduce((acc, book) => acc + book.qty, 0)

  let total = books.reduce((acc, book) => {
    const base = book.qty * book.price;
    const coverExtra = book.cover === "hard" ? 200 * book.qty : 0;
    return acc + base + coverExtra;
  }, 0);
  total += delivery.giftWrap ? 100 : 0;

  const order = {
    books: books.filter((book) => book.qty > 0),
    delivery,
    isGift,
    giftNote: isGift ? giftNote : "",
    booksCount,
    total,
  };

  const patchBook = (id, patch) => {
    setBooks((prev) =>
      prev.map((book) =>
        book.id === id ? { ...book, ...patch } : book
      )
    );
  };

  const resetAll = () => {
    setBooks(initialBooks);
    setDelivery({});
    setIsGift(false);
    setGiftNote("");
    setSent(false);
  }

  return (
    <section className="panel">
      <div className="panel-header">
        <h2>Заказ книг</h2>
        <button className="button button--ghost button--small" onClick={resetAll}>
          Сбросить
        </button>
      </div>

      <div className="book-list">
        {books.map((book) => (
          <BookCard
            key={book.id}
            book={book}
            onChange={(patch) => {patchBook(book.id, patch); setSent(false)}}
            defaultState={initialBooks.find((b) => b.id === book.id)}
          />
        ))}
      </div>

      <div className="order-section">
        <h3>Доставка</h3>
        <DeliveryOptions delivery={delivery} setDelivery={(v) => {setDelivery(v); setSent(false)}}/>
      </div>

      <div className="order-section">
        <h3>Подарок</h3>
        <GiftSection isGift={isGift} setIsGift={(v) => {setIsGift(v); setSent(false)}} giftNote={giftNote} setGiftNote={(v) => {setGiftNote(v); setSent(false)}}/>
      </div>

      <div className="order-section order-checkout">
        <div className="order-actions">
          <button
            className="button button--primary"
            disabled={booksCount <= 0}
            onClick={() => setSent(true)}
          >
            Оформить заказ
          </button>
          <p className={`status-text${sent ? " status-text--sent" : ""}`}>
            {sent ? "Заказ отправлен" : "Заказ не отправлен"}
          </p>
        </div>

        <OrderSummary booksCount={booksCount} total={total} />

        {sent && <pre className="order-json">{JSON.stringify(order, null, 2)}</pre>}
      </div>
    </section>
  );
}

export default BookOrder;
