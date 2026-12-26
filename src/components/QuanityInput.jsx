function QuantityInput({ qty, setQty }) {

  const increase = () => {setQty(qty + 1)}
  const decrease = () => {setQty(Math.max(0, qty - 1))}

  return <div>
    <button onClick={increase}>+</button>
    <button onClick={decrease} disabled={qty <= 0}>-</button>
  </div>;
}

export default QuantityInput;