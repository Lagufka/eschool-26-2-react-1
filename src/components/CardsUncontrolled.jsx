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
    <div>
      <h3>Карточки с фильтром (неконтролируемый инпут)</h3>
      <input
        ref={inputRef}
        type="text"
        placeholder="Поиск по карточкам"
        defaultValue=""
        onChange={(e) => setQuery(e.target.value)}
      />
      <button onClick={clearFilter}>Очистить</button>
      <CardList cards={filteredCards} />
    </div>
  );
}

export default CardsUncontrolled;
