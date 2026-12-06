export function LanguageSwitcher({ lang = 'en', onChange }) {
  const languages = [
    { code: 'en', label: 'EN', disabled: false },
    { code: 'fr', label: 'FR', disabled: true },
  ];

  return (
    <div className="rf-lang-switcher" role="group" aria-label="Language switcher">
      {languages.map(({ code, label, disabled }) => (
        <button
          key={code}
          type="button"
          disabled={disabled}
          onClick={() => !disabled && onChange?.(code)}
          className={`rf-lang-btn ${lang === code ? 'is-active' : ''}`}
          title={disabled ? 'French coming soon' : undefined}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
