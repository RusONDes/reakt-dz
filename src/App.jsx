import ServiceCard from './components/ServiceCard.jsx';

const services = [
  {
    title: 'Айдентика',
    description: 'Мы занимаемся дизайном логотипов, элементов фирменного стиля',
  },
  {
    title: 'Иллюстрации',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod',
  },
  {
    title: 'Логотипы',
    description: 'Quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat',
  },
  {
    title: 'Веб сайты',
    description: 'Excepteur sint occaecat cupidatat non proident, sunt in culpa deserunt',
  },
  {
    title: 'Креативы',
    description: 'Dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation',
  },
  {
    title: 'Презентации',
    description: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum',
  },
];

export default function App() {
  return (
    <main className="services-page">
      <section className="services-grid" aria-label="Услуги">
        {services.map((service) => (
          <ServiceCard
            key={service.title}
            title={service.title}
            description={service.description}
          />
        ))}
      </section>
    </main>
  );
}
