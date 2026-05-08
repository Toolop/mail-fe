import { useState, useEffect } from "react";

interface ReadOnlyFieldProps {
  label?: string;
  isLabel?: boolean;
  isHidden?: boolean;
  placeholder?: string;
  value?: string | number | null;
}

const ReadOnlyFieldComponent = ({
  label,
  isLabel = true,
  isHidden = false,
  placeholder = "-",
  value,
}: ReadOnlyFieldProps) => {
  const [displayValue, setDisplayValue] = useState(
    value !== null && value !== undefined && value !== "" ? value : placeholder
  );

  useEffect(() => {
    if (value) setDisplayValue(value);
  }, [value]);

  return (
    <div className={`w-full ${!isHidden ? "block" : "hidden"}`}>
      {isLabel && (
        <label className="block text-text-light dark:text-text-dark text-sm font-bold mb-2">
          {label}
        </label>
      )}
      <div className={`py-3 px-4 min-w-[200px] border rounded-lg bg-gray-100 dark:bg-darksurface2 
        ${displayValue === placeholder ? "text-gray-400" : "text-text-light dark:text-text-dark"}`}>
        {displayValue}
      </div>
    </div>
  );
};

export default ReadOnlyFieldComponent;