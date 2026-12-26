import Header from "./components/Header";
import Container from "./components/Container";
import Card from "./components/Card";
import "./App.css";
import BookOrder from "./components/BookOrder";

function App() {
  return (
    <>
      <Header />
      <Container />
      <Card
        title="Карточка 1"
        description="Описание карточки 1"
        backgroundColor="red"
      >
        <p>Ребенок 1</p>
        <p>Ребенок 2</p>
        <p>Ребенок 3</p>
      </Card>
      <Card
        title={"Карточка 2"}
        description={"Описание карточки 2"}
        backgroundColor={"blue"}
      >
        {" "}
        <p>Ребенок 1</p>
        <p>Ребенок 2</p>
        <p>Ребенок 3</p>
      </Card>
      <Card
        title={"Карточка 3"}
        description={"Описание карточки 3"}
        backgroundColor={"#94c751"}
      ></Card>
      <Card
        title={"Карточка 4"}
        description={"Описание карточки 4"}
        backgroundColor={"black"}
      >
        {" "}
        <p>Ребенок 1</p>
        <p>Ребенок 2</p>
        <p>Ребенок 3</p>
      </Card>
      <Card
        title={"Карточка 5"}
        description={""}
        backgroundColor={"purple"}
      ></Card>
      <Card
        title={""}
        description={"Описание карточки 6"}
        backgroundColor={"yellow"}
      ></Card>

      <BookOrder />
    </>
  );
}

export default App;
