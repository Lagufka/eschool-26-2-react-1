function QuantityInput({ qty, setQty }) {
  const increase = () => {
    setQty(qty + 1);
  };
  const decrease = () => {
    setQty(Math.max(0, qty - 1));
  };

  return (
    <div className="quantity">
      <button
        className="button button--ghost button--small"
        onClick={decrease}
        disabled={qty <= 0}
        aria-label="Уменьшить количество"
      >
        −
      </button>
      <span className="quantity-value">{qty}</span>
      <button
        className="button button--ghost button--small"
        onClick={increase}
        aria-label="Увеличить количество"
      >
        +
      </button>
    </div>
  );
}

export default QuantityInput;
