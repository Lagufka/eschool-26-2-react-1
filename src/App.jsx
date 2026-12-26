import Header from "./components/Header";
import Container from "./components/Container";
import BookOrder from "./components/BookOrder";
import CardsControlled from "./components/CardsControlled";
import CardsUncontrolled from "./components/CardsUncontrolled";
import Timer from "./components/Timer";
import Quotes from "./components/Quotes";
import "./App.css";

function App() {
  return (
    <div className="app">
      <Header />
      <Container />
      <BookOrder />
      <CardsControlled />
      <CardsUncontrolled />
      <Timer />
      <Quotes />
    </div>
  );
}

export default App;
