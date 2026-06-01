import { cn } from "@/lib/utils";

interface EnhancedButtonProps {
  children: React.ReactNode;
  href: string;
  external?: boolean;
  className?: string;
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  disabled?: boolean;
}

export const EnhancedButton = ({
  children,
  href,
  external = false,
  className = "",
  variant = "primary",
  size = "md",
  loading = false,
  disabled = false,
}: EnhancedButtonProps) => {
  const baseClasses =
    "inline-flex items-center justify-center font-pt-sans font-semibold rounded-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed";

  const variantClasses = {
    primary:
      "bg-white text-[#17395F] hover:bg-[#1c41b0] hover:text-white shadow-[0_4px_20px_rgba(107,139,175,0.25)]",
    secondary: "bg-[#1C41B0] text-white hover:bg-[#164a9e] shadow-lg",
    ghost: "bg-transparent text-[#17395F] hover:bg-gray-100",
  };

  const sizeClasses = {
    sm: "px-4 py-2 text-sm",
    md: "px-5 py-3 text-base",
    lg: "px-6 py-4 text-lg",
  };

  const buttonClasses = cn(
    baseClasses,
    variantClasses[variant],
    sizeClasses[size],
    className
  );

  const content = (
    <>
      {loading && (
        <svg
          className="animate-spin -ml-1 mr-3 h-4 w-4"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          ></circle>
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          ></path>
        </svg>
      )}
      {children}
    </>
  );

  if (disabled || loading) {
    return (
      <span className={cn(buttonClasses, "cursor-not-allowed")}>{content}</span>
    );
  }

  return (
    <a
      href={href}
      className={buttonClasses}
      {...(external && {
        target: "_blank",
        rel: "noopener noreferrer",
      })}
    >
      {content}
    </a>
  );
};
