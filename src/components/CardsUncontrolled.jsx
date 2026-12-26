import { useRef, useState } from "react";
import initialCards from "../data/cards";
import filterCards from "../utils/filterCards";
import CardList from "./CardList";

function CardsUncontrolled() {
  const [query, setQuery] = useState("");
  const inputRef = useRef(null);

  const filteredCards = filterCards(initialCards, query);

  const clearFilter = () => {
    setQuery("");
    inputRef.current.value = "";
    inputRef.current.focus();
  };

  return (
    <section className="panel">
      <h2>Карточки с фильтром</h2>
      <p className="panel-hint">Неконтролируемый инпут</p>
      <div className="filter-bar">
        <input
          ref={inputRef}
          className="input"
          type="text"
          placeholder="Поиск по карточкам"
          defaultValue=""
          onChange={(e) => setQuery(e.target.value)}
        />
        <button className="button button--ghost" onClick={clearFilter}>
          Очистить
        </button>
      </div>
      <CardList cards={filteredCards} />
    </section>
  );
}

export default CardsUncontrolled;
