/**
 * StatCard component — one summary card on the dashboard
 * (Total / Pending / In Progress / Completed).
 *
 * Props:
 * - label: card heading, e.g. "Total Tasks"
 * - value: the count to display
 */
const StatCard = ({ label, value }) => (
  <article className="card-card">
    <h3>{label}</h3>
    <p>{value}</p>
  </article>
);

export default StatCard;
