interface BrutalInputProps {
  placeholder?: string;
  className?: string;
  type?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export default function BrutalInput({
  placeholder,
  className = "",
  type = "text",
  value,
  onChange,
}: BrutalInputProps) {
  return (
    <div className="brutal-input-border bg-surface-container-lowest p-3 relative group">
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={`brutal-input font-body text-on-surface custom-cursor ${className}`}
      />
    </div>
  );
}
