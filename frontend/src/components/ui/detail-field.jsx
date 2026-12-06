export function DetailField({ label, value, className = 'column is-half' }) {
  return (
    <div className={className}>
      <p className="heading has-text-grey">{label}</p>
      <p className="subtitle is-5 has-text-grey-dark">
        {value ?? '—'}
      </p>
    </div>
  );
}
