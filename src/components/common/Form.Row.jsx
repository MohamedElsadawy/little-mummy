// src/components/ui/FormRow.jsx
export default function FormRow({ label, error, leftIcon = null, children }) {
  return (
    <>
      <div className="space-y-1">
        {label ? (
          <label className="block text-sm font-medium text-gray-700">
            {label}
          </label>
        ) : null}

        <div className="relative">
          {leftIcon && (
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
              {leftIcon}
            </span>
          )}
          {children}
        </div>
        {error && <p className="text-red-500 text-sm block w-full">{error}</p>}
      </div>
    </>
  );
}
