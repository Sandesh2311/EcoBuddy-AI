import DashboardBody from '../components/DashboardBody';

export default function DashboardPage(props) {
  return (
    <section className="px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <DashboardBody {...props} />
      </div>
    </section>
  );
}
