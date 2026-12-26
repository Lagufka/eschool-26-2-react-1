import QuantityInput from "./QuanityInput";
import RadioInput from "./RadioInput";

function BookCard({ book, onChange, defaultState }) {
  return (
    <article className="book-card">
      <div>
        <h3 className="book-title">{book.title}</h3>
        <p className="book-author">{book.author}</p>
      </div>

      <p className="book-price">Цена: {book.price} руб.</p>

      <div className="book-field">
        <span className="field-label">Количество</span>
        <QuantityInput
          qty={book.qty}
          setQty={(v) => {
            onChange({ qty: v });
          }}
        />
      </div>

      <div className="book-field">
        <span className="field-label">Тип книги</span>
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
      </div>

      {book.type !== "ebook" && (
        <div className="book-field">
          <span className="field-label">Обложка</span>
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
        </div>
      )}

      <button
        className="button button--ghost button--small book-reset"
        onClick={() => onChange({ ...defaultState })}
      >
        Сбросить книгу
      </button>
    </article>
  );
}

export default BookCard;
