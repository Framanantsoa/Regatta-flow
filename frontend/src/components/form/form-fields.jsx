export function FormField({ id, label, error, children }) {
  return (
    <div className="field">
      <label className="label has-text-grey-dark" htmlFor={id}>
        {label}
      </label>
      <div className="control">{children}</div>
      {error && <p className="help is-danger">{error}</p>}
    </div>
  );
}

export function TextInput({
  id,
  name,
  label,
  type = 'text',
  value,
  onChange,
  placeholder,
  error,
  required = false,
}) {
  return (
    <FormField id={id} label={label} error={error}>
      <input
        id={id}
        name={name}
        type={type}
        className={`input has-background-white has-text-grey-dark ${error ? 'is-danger' : ''}`}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
      />
    </FormField>
  );
}

export function SelectInput({
  id,
  name,
  label,
  value,
  onChange,
  options,
  placeholder,
  error,
  required = false,
}) {
  return (
    <FormField id={id} label={label} error={error}>
      <div className={`select is-fullwidth ${error ? 'is-danger' : ''}`}>
        <select
          id={id}
          name={name}
          className="has-background-white has-text-grey-dark"
          value={value}
          onChange={onChange}
          required={required}
        >
          {placeholder && <option value="">{placeholder}</option>}
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>
    </FormField>
  );
}
