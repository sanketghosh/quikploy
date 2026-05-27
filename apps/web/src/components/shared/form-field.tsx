type FormFieldProps = {
  label: string;
  error?: string;
  description?: string;
  children: React.ReactNode;
};

export function FormField({
  label,
  error,
  description,
  children,
}: FormFieldProps) {
  return (
    <fieldset className="fieldset w-full">
      <label htmlFor={label} className="fieldset-legend capitalize">
        {label}
      </label>

      {children}

      {error ? (
        <p className="fieldset-label text-error">{error}</p>
      ) : description ? (
        <p className="fieldset-label">{description}</p>
      ) : null}
    </fieldset>
  );
}
