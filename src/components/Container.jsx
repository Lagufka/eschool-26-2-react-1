import { useState } from "react";
import Greeting from "./Greeting";
import NameChangeButton from "./NameChangeButton";

function Container() {
  const names = ["Антон", "Маским", "Иван"];
  const [name, setName] = useState(
    names[Math.floor(Math.random() * names.length)],
  );
  const [hasChanged, setHasChanged] = useState(false);

  return (
    <div>
      <Greeting name={name} hasChanged={hasChanged} />
      <NameChangeButton
        onCLick={() => {
          const newName = names[Math.floor(Math.random() * names.length)];
          setName(newName);
          setHasChanged(newName != name);
        }}
      />
    </div>
  );
}

export default Container;
