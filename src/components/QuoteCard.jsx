function QuoteCard({ quote }) {
  return (
    <figure className="quote-card">
      <blockquote className="quote-text">
        <p>{quote.quote}</p>
      </blockquote>
      <figcaption className="quote-author">— {quote.author}</figcaption>
    </figure>
  );
}

export default QuoteCard;
