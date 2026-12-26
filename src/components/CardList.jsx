import Card from "./Card";

function CardList({ cards }) {
  if (cards.length === 0) {
    return <p>Ничего не найдено</p>;
  }

  return (
    <div>
      {cards.map((card) => (
        <Card
          key={card.id}
          title={card.title}
          description={card.description}
          backgroundColor={card.backgroundColor}
        />
      ))}
    </div>
  );
}

export default CardList;
