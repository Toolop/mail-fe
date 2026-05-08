import React from "react";

interface ButtonComponentProps {
  onClick: () => void;
  children: React.ReactNode;
  color?: string;
  hover?: string;
}

const IconButtonComponent: React.FC<ButtonComponentProps> = ({
  onClick,
  color,
  children,
}) => {
  return (
    <button
      className="bg-primary dark:bg-darkprimary hover:bg-primary-variant dark:hover:bg-darkprimary-variant text-white font-bold p-1 w-full rounded-full focus:outline-none focus:shadow-outline"
      type="submit"
      style={{
        backgroundColor: color,
      }}
      onClick={onClick}
    >
      {children}
    </button>
  );
};

export default IconButtonComponent;
