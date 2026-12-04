/* FeatureCard.jsx Component */

function FeatureCard({ icon: Icon, title, description }) {
  return (
    <article className="card p-8 flex flex-col justify-start items-start gap-4 text-start">
      {/* Icon */}
      <div className="icon-box w-8 h-8">
        <Icon className="w-5 h-5" />
      </div>

      {/* Content */}
      <h3 className="text-sm font-bold">{title}</h3>
      <p className="-mt-3 text-sm text-text-dim">{description}</p>
    </article>
  );
}

export default FeatureCard;
