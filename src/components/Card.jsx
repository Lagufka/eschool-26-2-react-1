function Card({ children, title, description, backgroundColor }) {
  return (
    <div style={{background: backgroundColor}}>
      <h3>{title}</h3>
      <i>{description}</i>
      {children}
    </div>
  );
}

export default Card;
