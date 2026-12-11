export function DetailField({ label, value, className = 'column is-half' }) {
  return (
    <div className={className}>
      <p className="has-text-grey is-size-6">{label}</p>
      <p className="heading is-5 has-text-grey-dark">
        {value ?? '—'}
      </p>
    </div>
  );
}
