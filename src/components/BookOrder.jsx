import { useState } from "react";
import BookCard from "./BookCard";
import DeliveryOptions from "./DeliveryOptions";
import GiftSection from "./GiftSection";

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

  const patchBook = (id, patch) => {
    setBooks((prev) =>
      prev.map((book) =>
        book.id === id ? { ...book, ...patch } : book
      )
    );
  };

  return (
    <div>
      <h3>Книги</h3>
      {books.map((book) => (
        <BookCard
          key={book.id}
          book={book}
          onChange={(patch) => {patchBook(book.id, patch); setSent(false)}}
        />
      ))}

    <h3>Доставка</h3>
      <DeliveryOptions delivery={delivery} setDelivery={(v) => {setDelivery(v); setSent(false)}}/>
  
    <h3>Подарок</h3>
    <GiftSection isGift={isGift} setIsGift={(v) => {setIsGift(v); setSent(false)}} giftNote={giftNote} setGiftNote={(v) => {setGiftNote(v); setSent(false)}}/>

      <button onClick={() => setSent(true)}>Отправить</button>
      {sent ? (<><p>Отправлен!</p></>) : (<><p>НЕ отправлен!</p></>)}
    </div>
  );
}

export default BookOrder;
