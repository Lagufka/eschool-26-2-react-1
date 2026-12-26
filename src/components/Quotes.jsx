import { useEffect, useState } from "react";
import CategorySelect from "./CategorySelect";
import QuoteCard from "./QuoteCard";

function Quotes() {
  const [quote, setQuote] = useState(null);
  const [category, setCategory] = useState("");
  const [status, setStatus] = useState("загрузка");
  const [requestId, setRequestId] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    const loadQuote = async () => {
      try {
        let url = "/api/randomquotes";

        if (requestId === 0) {
          url = "/api/quoteoftheday";
        } else if (category) {
          url += `?categories=${encodeURIComponent(category)}`;
        }

        const response = await fetch(url, { signal: controller.signal });

        if (!response.ok) {
          throw new Error(`Ошибка запроса: ${response.status}`);
        }

        const data = await response.json();

        if (!Array.isArray(data) || data.length === 0) {
          throw new Error("API вернул пустой ответ");
        }

        setQuote(data[0]);
        setStatus("готово");
      } catch (error) {
        if (error.name === "AbortError") {
          return;
        }

        setStatus(`ошибка: ${error.message}`);
      }
    };

    loadQuote();

    return () => {
      controller.abort();
    };
  }, [category, requestId]);

  const handleCategoryChange = (value) => {
    setCategory(value);
    setRequestId((id) => id + 1);
    setStatus("загрузка");
  };

  const handleRandomQuote = () => {
    setCategory("");
    setRequestId((id) => id + 1);
    setStatus("загрузка");
  };

  const handleRetry = () => {
    setRequestId((id) => id + 1);
    setStatus("загрузка");
  };

  const isError = status.startsWith("ошибка");

  return (
    <section className="panel quotes-panel">
      <h2>Цитаты</h2>

      <div className="quotes-toolbar">
        <CategorySelect value={category} onChange={handleCategoryChange} />
        <button className="button" onClick={handleRandomQuote}>
          Получить случайную цитату
        </button>
      </div>

      {status === "загрузка" && <p className="status-message">Загрузка...</p>}
      {status === "готово" && quote && <QuoteCard quote={quote} />}
      {isError && (
        <div className="error-box">
          <p>{status}</p>
          <button
            className="button button--ghost button--small"
            onClick={handleRetry}
          >
            Повторить
          </button>
        </div>
      )}
    </section>
  );
}

export default Quotes;
