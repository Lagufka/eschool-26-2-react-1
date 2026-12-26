function OrderSummary({ booksCount, total }) {
  return (
    <div className="order-summary">
      <h3>Итоги</h3>
      <p>
        Всего книг: <strong>{booksCount}</strong>
      </p>
      <p>
        Итоговая сумма: <strong>{total} руб.</strong>
      </p>
    </div>
  );
}

export default OrderSummary;
