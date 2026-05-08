/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  useController,
  FieldValues,
  UseControllerProps,
  PathValue,
  Path,
} from "react-hook-form";

interface CheckboxFieldProps<T extends FieldValues>
  extends UseControllerProps<T> {
  label?: string;
  isLabel?: boolean;
  disabled?: boolean;
  isHidden?: boolean;
  loading?: boolean;
  guide?: string;
}

const CheckboxField = <T extends FieldValues>({
  name,
  control,
  rules,
  defaultValue = false as PathValue<T, Path<T>>,
  label,
  isLabel = true,
  disabled = false,
  isHidden = false,
  loading = false,
  guide,
}: CheckboxFieldProps<T>) => {
  const {
    field: { value = false, onChange },
    fieldState: { error },
  } = useController({
    name,
    control,
    rules,
    defaultValue,
  }) as {
    field: {
      value: boolean;
      onChange: (val: boolean) => void;
    };
    fieldState: {
      error: any;
    };
  };

  return (
    <div className={`w-full ${!isHidden ? "block" : "hidden"}`}>
      <label className="flex items-start gap-2">
        <input
          type="checkbox"
          checked={value}
          onChange={(e) => onChange(e.target.checked)}
          disabled={disabled}
          className={`mt-1 accent-primary dark:accent-darkprimary ${
            disabled ? "cursor-not-allowed" : "cursor-pointer"
          }`}
        />
        <div className="flex flex-col">
          {isLabel && (
            <span className="text-text-light dark:text-text-dark text-sm font-medium">
              {label}
            </span>
          )}
          {guide && (
            <span className=" text-gray-400 text-sm text-justify">{guide}</span>
          )}
        </div>

        {loading && (
          <svg
            className="animate-spin h-4 w-4 text-blue-500 ml-2"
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
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
            />
          </svg>
        )}
      </label>

      {error && (
        <p className="mt-2 text-red-600 dark:text-red-400">{error.message}</p>
      )}
    </div>
  );
};

export default CheckboxField;
