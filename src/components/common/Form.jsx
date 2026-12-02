import { Loader2 } from "lucide-react";

export default function Form({
  onSubmit,
  children,
  submitLabel,
  isLoading = false,
  className = "",
}) {
  return (
    <form
      onSubmit={onSubmit}
      className={`flex flex-col md:flex-row gap-4 ${className}`}
    >
      {children}

      <button
        type="submit"
        disabled={isLoading}
        className={`
    relative
    w-full md:w-auto      
    min-w-[220px]
    h-[56px]
    flex items-center justify-center
    rounded-lg bg-orange-500
    px-6 text-white font-semibold
    transition-all duration-200
    ${isLoading ? "opacity-70 cursor-not-allowed" : "hover:bg-orange-600"}
  `}
      >
        <span className={isLoading ? "opacity-0" : "opacity-100"}>
          {submitLabel}
        </span>

        {/* Loading Overlay */}
        {isLoading && (
          <span className="absolute inset-0 flex items-center justify-center gap-2">
            <Loader2 className="h-5 w-5 animate-spin" />
            {/* <span>Sending...</span> */}
          </span>
        )}
      </button>
    </form>
  );
}
