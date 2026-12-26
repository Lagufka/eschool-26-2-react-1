function Card({ children, title, description, color }) {
  return (
    <article className={`card card--${color || "default"}`}>
      <h3>{title}</h3>
      <p>{description}</p>
      {children}
    </article>
  );
}

export default Card;
