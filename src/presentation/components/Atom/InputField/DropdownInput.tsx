/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useRef, useState } from "react";
import IconButtonComponent from "../Button/IconButtonComponent";

interface DropdownProps {
  data: any;
  children: React.ReactNode;
  filter?: any;
  onSubmit: (data: any) => void;
}
const DropdownInputFieldComponent: React.FC<DropdownProps> = ({
  data,
  filter,
  children,
  onSubmit,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  const handleClickOutside = (event: MouseEvent) => {
    if (
      dropdownRef.current &&
      !dropdownRef.current.contains(event.target as Node)
    ) {
      setIsOpen(false);
    }
  };
  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="w-full relative" ref={dropdownRef}>
      <div>
        <IconButtonComponent onClick={toggleDropdown}>
          {children}
        </IconButtonComponent>
      </div>

      <div
        className={`origin-top-right absolute right-0 mt-2 w-56 rounded-md shadow-lg bg-surface dark:bg-darksurface2 ring-1 ring-black dark:ring-gray-700 ring-opacity-5 transition transform ${
          isOpen
            ? "scale-100 opacity-100 z-50"
            : "scale-95 opacity-0 pointer-events-none hidden"
        }`}
      >
        {data.map((item: any, index: number) => (
          <div className="py-1">
            <button
              key={index}
              className="block px-4 py-2 text-sm text-text-light dark:text-text-dark hover:bg-gray-100 dark:hover:bg-darkprimary w-full text-left"
              onClick={() =>
                onSubmit({
                  roleId: item.id,
                  userId: filter.id,
                })
              }
            >
              {item.name}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DropdownInputFieldComponent;
