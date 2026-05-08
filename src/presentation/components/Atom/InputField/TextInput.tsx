import { useState } from "react";
import {
  useController,
  FieldValues,
  UseControllerProps,
} from "react-hook-form";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import GuideBox from "../Guide/GuideBoxComponent";

interface InputFieldProps<T extends FieldValues> extends UseControllerProps<T> {
  label?: string;
  placeholder?: string;
  type?: string;
  isLabel?: boolean;
  disabled?: boolean;
  isHidden?: boolean;
  loading?: boolean;
  widthfull?: boolean;
  isChange?: boolean;
  onChange?: (
    e?:
      | React.ChangeEvent<HTMLInputElement>
      | React.ChangeEvent<HTMLTextAreaElement>
  ) => void | undefined;
  guide?: string;
}

const TextInputFieldComponent = <T extends FieldValues>({
  name,
  control,
  rules,
  defaultValue,
  label,
  placeholder,
  isHidden = false,
  isLabel = true,
  type = "text",
  disabled = false,
  loading = false,
  widthfull = true,
  onChange,
  guide,
}: InputFieldProps<T>) => {
  const {
    field,
    fieldState: { error },
  } = useController({
    name,
    control,
    rules,
    defaultValue,
  });

  const [typeInput, setType] = useState("password");
  const [icon, setIcon] = useState(0);

  const handlePassword = () => {
    if (icon == 1) {
      setType("password");
      setIcon(0);
    } else {
      setType("text");
      setIcon(1);
    }
  };

  return (
    <div
      className={`${widthfull ? "w-full" : ""} ${
        !isHidden ? "block" : "hidden"
      }`}
    >
      {isLabel && (
        <label
          htmlFor={name}
          className="block text-black text-sm font-bold mb-2"
        >
          {label}
        </label>
      )}

      {type != "password" ? (
        !onChange ? (
          <div className="relative">
            <input
              id={name}
              type={type}
              placeholder={placeholder}
              defaultChecked={type == "checkbox" ? defaultValue : undefined}
              disabled={disabled}
              hidden={isHidden}
              {...field}
              className={`border rounded-lg w-full py-3 px-2 
             leading-tight focus:invalid:border-pink-500 min-w-[200px] 
            ${type === "checkbox" ? "accent-primary " : ""}
                ${
                  disabled
                    ? "bg-transparent  cursor-not-allowed"
                    : "bg-transparent "
                } 
                `}
            />
            {loading && (
              <div className="absolute inset-y-0 right-0 flex items-center pr-3">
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
                    stroke-width="4"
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
        ) : (
          <div className="relative">
            <input
              id={name}
              type={type}
              placeholder={placeholder}
              defaultChecked={type == "checkbox" ? defaultValue : undefined}
              disabled={disabled}
              hidden={isHidden}
              {...field}
              onChange={onChange}
              className={`border rounded-lg w-full py-3 px-2 
          text-text-lightleading-tight focus:invalid:border-pink-500 min-w-[200px] 
          ${type === "checkbox" ? "accent-primary dark:accent-darkprimary" : ""}
              ${disabled ? "bg-gray-100 cursor-not-allowed" : "bg-surface"} 
              `}
            />
            {loading && (
              <div className="absolute inset-y-0 right-0 flex items-center pr-3">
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
                    stroke-width="4"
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
        )
      ) : (
        <div className="flex items-center justify-center">
          <input
            id={name}
            type={typeInput}
            placeholder={placeholder}
            {...field}
            className="border rounded-lg w-full py-3 px-2 bg-surface  text-text-light dark:text-text-dark leading-tight focus:invalid:border-pink-500 min-w-[200px]"
          />
          <span
            className="flex justify-around items-center text-gray cursor-pointer"
            onClick={handlePassword}
          >
            {icon == 0 ? (
              <FaEyeSlash className="absolute mr-10" />
            ) : (
              <FaEye className="absolute mr-10" />
            )}
          </span>
        </div>
      )}

      {error && (
        <p className="mt-2 text-red-600 dark:text-red-400">{error.message}</p>
      )}

      {guide && <GuideBox guide={guide} />}
    </div>
  );
};

export default TextInputFieldComponent;
