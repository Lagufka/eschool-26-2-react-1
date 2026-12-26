function OrderSummary( {booksCount, total} ) {
  return <div>
    <h3>Итоги</h3>
    <p>Всего книг: {booksCount}</p>
    <p>Итоговая сумма: {total} руб.</p>
  </div>;
}

export default OrderSummary;
