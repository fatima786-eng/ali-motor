export default function Card({ title, img }) {
  return (
    <div className="card">
      <img src={img} alt={title} />
      <h3>{title}</h3>
    </div>
  );
}