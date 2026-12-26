function Greeting({ name, hasChanged }) {
  if (!hasChanged) {
    return <p className="greeting">Привет, {name}!</p>;
  }
  return (
    <p className="greeting">Привет, у тебя поменялось имя, теперь ты {name}!</p>
  );
}

export default Greeting;
