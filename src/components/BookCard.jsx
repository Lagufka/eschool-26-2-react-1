import QuantityInput from "./QuanityInput";
import RadioInput from "./RadioInput";

function BookCard({ book, onChange, defaultState }) {
  return (
    <div>
      <label>
        {book.title} - {book.author}
      </label>
      <i>Цена: {book.price}</i>


      <div>Кол-во: {book.qty}</div>
      <QuantityInput
        qty={book.qty}
        setQty={(v) => {
          onChange({ qty: v });
        }}
      />


      <div>Тип книги: {book.type}</div>
      <RadioInput
        radionName={`type-${book.id}`}
        trackedValue={book.type}
        setTrackedValue={(v) => {
          onChange({ type: v });
        }}
        choices={[
          { name: "Бумажная", value: "paper" },
          { name: "Электронная", value: "ebook" },
        ]}
      />


      {book.type !== "ebook" && (
        <>
          <div>Обложка: {book.cover}</div>
          <RadioInput
            radionName={`cover-${book.id}`}
            trackedValue={book.cover}
            setTrackedValue={(v) => {
              onChange({ cover: v });
            }}
            choices={[
              { name: "Мягкая (+0 руб.)", value: "soft" },
              { name: "Твердая (+200 руб.)", value: "hard" },
            ]}
          />
        </>
      )}
      <button onClick={() => onChange({...defaultState})}>Сбросить книгу</button>
    </div>
  );
}

export default BookCard;
