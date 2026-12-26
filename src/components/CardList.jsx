import Card from "./Card";

function CardList({ cards }) {
  if (cards.length === 0) {
    return <p className="empty-state">Ничего не найдено</p>;
  }

  return (
    <div className="card-grid">
      {cards.map((card) => (
        <Card
          key={card.id}
          title={card.title}
          description={card.description}
          color={card.color}
        />
      ))}
    </div>
  );
}

export default CardList;
