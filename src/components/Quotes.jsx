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
    <div>
      <h3>Цитаты</h3>
      <CategorySelect value={category} onChange={handleCategoryChange} />

      {status === "загрузка" && <p>Загрузка...</p>}
      {status === "готово" && quote && <QuoteCard quote={quote} />}
      {isError && (
        <>
          <p>{status}</p>
          <button onClick={handleRetry}>Повторить</button>
        </>
      )}

      <button onClick={handleRandomQuote}>Получить случайную цитату</button>
    </div>
  );
}

export default Quotes;
