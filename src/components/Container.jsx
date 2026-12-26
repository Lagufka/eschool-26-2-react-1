import { useState } from "react";
import Greeting from "./Greeting";
import NameChangeButton from "./NameChangeButton";

function Container() {
  const names = ["Антон", "Маским", "Иван"];
  const [name, setName] = useState(
    () => names[Math.floor(Math.random() * names.length)],
  );
  const [hasChanged, setHasChanged] = useState(false);

  return (
    <section className="panel greeting-panel">
      <Greeting name={name} hasChanged={hasChanged} />
      <NameChangeButton
        onCLick={() => {
          const newName = names[Math.floor(Math.random() * names.length)];
          setName(newName);
          setHasChanged(newName != name);
        }}
      />
    </section>
  );
}

export default Container;
