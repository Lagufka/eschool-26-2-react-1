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
    <div>
      <button onClick={resetAll}>Сбросить</button>
      <h3>Книги</h3>
      {books.map((book) => (
        <BookCard
          key={book.id}
          book={book}
          onChange={(patch) => {patchBook(book.id, patch); setSent(false)}}
          defaultState={initialBooks.find((b) => b.id === book.id)}
        />
      ))}

    <h3>Доставка</h3>
      <DeliveryOptions delivery={delivery} setDelivery={(v) => {setDelivery(v); setSent(false)}}/>
  
    <h3>Подарок</h3>
    <GiftSection isGift={isGift} setIsGift={(v) => {setIsGift(v); setSent(false)}} giftNote={giftNote} setGiftNote={(v) => {setGiftNote(v); setSent(false)}}/>

      <button disabled={booksCount <= 0} onClick={() => setSent(true)}>Отправить</button>
      {sent ? (<><p>Отправлен!</p></>) : (<><p>НЕ отправлен!</p></>)}

      <OrderSummary booksCount={booksCount} total={total} />
      <pre></pre>
    </div>
  );
}

export default BookOrder;
