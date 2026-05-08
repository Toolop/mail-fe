import {
  useController,
  FieldValues,
  UseControllerProps,
} from "react-hook-form";
import GuideBox from "../Guide/GuideBoxComponent";

interface AreaFieldProps<T extends FieldValues> extends UseControllerProps<T> {
  label?: string;
  placeholder?: string;
  type?: string;
  isLabel?: boolean;
  disabled?: boolean;
  widthfull?: boolean;
  guide?: string;
}

const TextAreaFieldComponent = <T extends FieldValues>({
  name,
  control,
  rules,
  defaultValue,
  label,
  placeholder,
  isLabel = true,
  type = "text",
  disabled = false,
  widthfull = true,
  guide,
}: AreaFieldProps<T>) => {
  const {
    field,
    fieldState: { error },
  } = useController({
    name,
    control,
    rules,
    defaultValue,
  });

  return (
    <div className={`${widthfull ? "w-full" : ""}`}>
      {isLabel && (
        <label
          htmlFor={name}
          className="block text-text-light dark:text-text-dark text-sm font-bold mb-2"
        >
          {label}
        </label>
      )}
      <textarea
        id={name}
        placeholder={placeholder}
        defaultChecked={type == "checkbox" ? defaultValue : undefined}
        disabled={disabled}
        {...field}
        onChange={(e) => {
          field.onChange(e);
          e.target.style.height = "auto";
          e.target.style.height = `${e.target.scrollHeight}px`;
        }}
        className="border bg-transparent dark:bg-darksurface1 rounded-lg w-full py-3 px-2 text-text-light dark:text-text-dark leading-tight focus:invalid:border-pink-500 min-w-[200px]"
      />

      {error && <p className="text-red-600">{error.message}</p>}
      {guide && <GuideBox guide={guide} />}
    </div>
  );
};

export default TextAreaFieldComponent;
