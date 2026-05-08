/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  useController,
  FieldValues,
  UseControllerProps,
} from "react-hook-form";

interface CheckboxGroupFieldProps<T extends FieldValues>
  extends UseControllerProps<T> {
  label?: string;
  options: any[];
  isLabel?: boolean;
  disabled?: boolean;
  isHidden?: boolean;
  loading?: boolean;
  layout?: "row" | "column";
}

const CheckboxGroupField = <T extends FieldValues>({
  name,
  control,
  rules,
  defaultValue,
  label,
  options,
  isLabel = true,
  disabled = false,
  isHidden = false,
  loading = false,
  layout = "column",
}: CheckboxGroupFieldProps<T>) => {
  const parsedDefaultValue = defaultValue ? JSON.parse(defaultValue) : [];

  const {
    field: { value = [], onChange },
    fieldState: { error },
  } = useController({
    name,
    control,
    rules,
    defaultValue: parsedDefaultValue,
  }) as {
    field: {
      value: (string | number)[];
      onChange: (val: any) => void;
    };
    fieldState: {
      error: any;
    };
  };

  const handleCheckboxChange = (checkboxValue: string | number) => {
    const newValue = value.includes(checkboxValue)
      ? value.filter((val: string | number) => val !== checkboxValue)
      : [...value, checkboxValue];
    onChange(newValue);
  };

  return (
    <div className={`w-full ${!isHidden ? "block" : "hidden"}`}>
      {isLabel && (
        <label className="block text-text-light dark:text-text-dark text-sm font-bold mb-2">
          {label}
        </label>
      )}

      <div
        className={`flex ${
          layout === "row" ? "flex-wrap gap-4" : "flex-col gap-2"
        }`}
      >
        {options.map((option) => (
          <label
            key={option.id}
            className="flex justify-start items-start gap-2"
          >
            <input
              type="checkbox"
              value={option.id}
              checked={value.includes(option.id)}
              disabled={disabled}
              onChange={() => handleCheckboxChange(option.id)}
              className={`accent-primary dark:accent-darkprimary mt-1 ${
                disabled ? "cursor-not-allowed" : "cursor-pointer"
              }`}
            />
            <div className="flex flex-col">
              <p className=" text-text-light dark:text-text-dark font-medium">
                {option.name}
              </p>
              {option.guide && (
                <span className=" text-gray-400 text-sm text-justify">
                  {option.guide}
                </span>
              )}
            </div>
          </label>
        ))}

        {loading && (
          <div className="flex items-center ml-2">
            <svg
              className="animate-spin h-5 w-5 text-blue-500"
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
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
              ></path>
            </svg>
          </div>
        )}
      </div>

      {error && (
        <p className="mt-2 text-red-600 dark:text-red-400">{error.message}</p>
      )}
    </div>
  );
};

export default CheckboxGroupField;
