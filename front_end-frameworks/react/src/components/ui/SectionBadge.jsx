/* SectionBadge.jsx Compenent */

function SectionBadge({ children }) {
  return (
    <p className="badge">
      <span className="block text-[8px]">✦</span>
      {children}
      <span className="block text-[8px]">✦</span>
    </p>
  );
}

export default SectionBadge;
