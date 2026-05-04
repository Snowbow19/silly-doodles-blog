interface BrutalCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export default function BrutalCard({
  children,
  className = "",
  hover = true,
}: BrutalCardProps) {
  return (
    <div
      className={`brutal-card p-md ${hover ? "brutal-card-hover" : ""} ${className}`}
    >
      {children}
    </div>
  );
}
