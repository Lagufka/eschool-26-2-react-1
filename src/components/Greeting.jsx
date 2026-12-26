function Greeting({ name, hasChanged }) {
  if(!hasChanged){
    return <div>Привет, {name}!</div>
  }
  return <div>Привет, у тебя поменялось имя, теперь ты {name}!</div>;
}

export default Greeting;
