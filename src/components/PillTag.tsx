interface PillTagProps {
  children: React.ReactNode;
  color?: "default" | "blue" | "red";
  hover?: boolean;
  onClick?: () => void;
}

export default function PillTag({
  children,
  color = "default",
  hover = true,
  onClick,
}: PillTagProps) {
  const colorClasses = {
    default: "border-primary hover:bg-primary hover:text-on-primary",
    blue: "border-secondary hover:bg-secondary hover:text-on-secondary",
    red: "border-error hover:bg-error hover:text-on-error",
  };

  return (
    <span
      className={`pill-tag cursor-pointer transition-colors ${colorClasses[color]} ${hover ? "hover-wiggle" : ""}`}
      onClick={onClick}
    >
      {children}
    </span>
  );
}
