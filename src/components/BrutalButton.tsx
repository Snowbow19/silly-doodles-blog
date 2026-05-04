interface BrutalButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "red";
  size?: "sm" | "md" | "lg";
  className?: string;
  onClick?: () => void;
}

export default function BrutalButton({
  children,
  variant = "primary",
  size = "md",
  className = "",
  onClick,
}: BrutalButtonProps) {
  const baseClasses =
    "brutal-button inline-flex items-center justify-center gap-2 font-heading font-bold transition-all duration-200";

  const variantClasses = {
    primary: "hover:bg-secondary hover:text-on-secondary",
    secondary: "bg-secondary text-on-secondary hover:bg-primary hover:text-on-primary",
    red: "hover:bg-error hover:text-on-error",
  };

  const sizeClasses = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-4 py-2 text-base",
    lg: "px-6 py-3 text-lg",
  };

  return (
    <button
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
