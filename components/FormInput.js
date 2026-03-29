// components/FormInput.js

export default function FormInput({
  label,
  name,
  type = "text",
  defaultValue,
  error,
  isTextArea = false,
  ...props
}) {
  // Centralizamos las clases de Tailwind. Si hay error, borde rojo. Si no, borde ámbar.
  const baseClasses = `w-full border rounded-md p-3 outline-none transition-all shadow-sm ${
    error ? 'border-red-500 focus:ring-red-500' : 'border-amber-300 focus:ring-[#8B4513]'
  }`;

  return (
    <div>
      <label htmlFor={name} className="block font-sans text-sm font-medium text-gray-800 mb-1">
        {label}
      </label>
      
      {isTextArea ? (
        <textarea
          id={name}
          name={name}
          rows="4"
          defaultValue={defaultValue}
          className={`${baseClasses} resize-none`}
          {...props}
        />
      ) : (
        <input
          type={type}
          id={name}
          name={name}
          defaultValue={defaultValue}
          className={baseClasses}
          {...props}
        />
      )}
      
      {/* Si existe un error, lo renderizamos automáticamente abajo */}
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
}