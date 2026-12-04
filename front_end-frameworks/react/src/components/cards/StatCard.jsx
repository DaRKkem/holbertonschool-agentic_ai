/* StatCard.jsx Component */

function StatCard({ value, label }) {
  return (
    <div className="p-6 rounded-xl border border-line bg-bg shadow-xl shadow-bg/40">
      <strong className="block text-4xl font-black text-accent-soft">{value}</strong>
      <span className="block mt-1 text-xs text-text-dim">{label}</span>
    </div>
  );
}

export default StatCard;
