interface DoodleInputProps {
  placeholder?: string;
  className?: string;
  type?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export default function DoodleInput({
  placeholder,
  className = "",
  type = "text",
  value,
  onChange,
}: DoodleInputProps) {
  return (
    <div className="doodle-border bg-surface-container-lowest p-3 relative group">
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={`doodle-input font-body text-on-surface custom-cursor ${className}`}
      />
    </div>
  );
}
