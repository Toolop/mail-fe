import React from "react";

interface ButtonComponentProps {
  onClick: () => void;
  children: React.ReactNode;
  color?: string;
  colorTheme?: "primary" | "confirm" | "danger" | "warning";
  hover?: string;
  textColor?: string;
  onSubmit?: boolean;
  width?: "full" | "fit";
  height?: "full" | "fit";
  disabled?: boolean;
}

const BasicButtonComponent: React.FC<ButtonComponentProps> = ({
  onClick,
  color,
  colorTheme = "primary",
  children,
  textColor,
  onSubmit = true,
  width = "full",
  height = "fit",
  disabled = false,
}) => {
  const colorClasses: Record<string, string> = {
    primary: "bg-primary hover:bg-primary-variant dark:bg-darkprimary dark:hover:bg-darkprimary-variant",
    confirm: "bg-green-500 hover:bg-green-600 dark:bg-green-600 dark:hover:bg-green-700",
    danger: "bg-red-500 hover:bg-red-600 dark:bg-red-600 dark:hover:bg-red-700",
    warning: "bg-amber-400 hover:bg-amber-500 dark:bg-amber-500 dark:hover:bg-amber-600",
  };

  const selectedColorClass = colorClasses[colorTheme];

  return (
    <button
      className={`
        ${width === "full" ? "w-full " : ""}
        ${height === "full" ? "h-full " : ""}
        ${selectedColorClass}
        ${disabled ? "opacity-50 cursor-not-allowed" : ""}
        text-white font-bold p-2 flex rounded focus:outline-none focus:shadow-outline gap-3 justify-center items-center`}
      type={`${onSubmit ? "submit" : "button"}`}
      style={{
        backgroundColor: color,
        color: textColor,
      }}
      onClick={disabled ? undefined : onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

export default BasicButtonComponent;
