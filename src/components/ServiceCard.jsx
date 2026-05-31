export default function ServiceCard({ title, description }) {
  return (
    <div className="service-card">
      <div>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>

      <a className="service-link" href="#">
        Подробнее
        <span aria-hidden="true">→</span>
      </a>
    </div>
  );
}
