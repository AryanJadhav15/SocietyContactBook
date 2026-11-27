export default function Field({ label, children, required = false }) {
  return (
    <label className="block space-y-1.5">
      <span className="label">
        {label}
        {required && (
          <span className="ml-1 text-[var(--color-danger)]" aria-hidden="true">
            *
          </span>
        )}
      </span>
      {children}
    </label>
  );
}
