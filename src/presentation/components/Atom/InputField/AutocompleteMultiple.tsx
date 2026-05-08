/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState, useEffect, useRef } from "react";

interface AutoCompleteMultipleProps {
  listData: any[];
  label: string;
  setSelectedOptions?: React.Dispatch<React.SetStateAction<any[]>>;
  onChange?: (updatedRow: any[]) => void;
  selectedOptions: any[];
  title?: string;
  keyInput: string;
  label2?: string;
  loading?: boolean;
  widthfull?: boolean;
  flexDirection?: "row" | "col" | "col-reverse" | "row-reverse" | null;
  error?: string;
}

const AutoCompleteMultipleComponent: React.FC<AutoCompleteMultipleProps> = ({
  listData,
  title,
  keyInput,
  label,
  label2,
  setSelectedOptions,
  onChange,
  selectedOptions,
  widthfull = true,
  flexDirection = null,
  error,
}) => {
  const [inputValue, setInputValue] = useState("");
  const [filteredOptions, setFilteredOptions] = useState<any[]>(listData);
  const [showOptions, setShowOptions] = useState(false);
  const inputRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        inputRef.current &&
        !inputRef.current.contains(event.target as Node)
      ) {
        setShowOptions(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const getFilteredOptions = (value: string | null = null) => {
    return listData.filter((data: any) => {
      const match =
        data[label]?.toLowerCase().includes(value?.toLowerCase() || "") ||
        (label2 &&
          data[label2]?.toLowerCase().includes(value?.toLowerCase() || ""));
      const notSelected = !selectedOptions.some(
        (selected) => selected[keyInput] === data[keyInput]
      );
      return match && notSelected;
    });
  };

  useEffect(() => {
    setFilteredOptions(getFilteredOptions(inputValue));
  }, [selectedOptions, keyInput, listData]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setInputValue(value);
    setFilteredOptions(getFilteredOptions(value));
    setShowOptions(true);
  };

  const handleOptionClick = (option: any) => {
    const updated = [...selectedOptions, option];
    onChange?.(updated);
    setSelectedOptions?.(updated);
    setInputValue("");
    setShowOptions(false);
  };

  const handleRemoveOption = (option: any) => {
    const updated = selectedOptions.filter(
      (selected) => selected[keyInput] !== option[keyInput]
    );
    onChange?.(updated);
    setSelectedOptions?.(updated);
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && inputValue) {
      const newOption = { [keyInput]: inputValue, [label]: inputValue };
      const updated = [...selectedOptions, newOption];
      onChange?.(updated);
      setSelectedOptions?.(updated);
      setInputValue("");
      setShowOptions(false);
    }
  };

  const handleInputFocus = () => {
    setFilteredOptions(getFilteredOptions(inputValue));
    setShowOptions(true);
  };

  return (
    <div className={`relative${widthfull ? " w-full" : ""}`}>
      {title && (
        <label
          className="block mb-2 text-text-light dark:text-text-dark text-sm font-bold"
          htmlFor="dropdown"
        >
          {title}
        </label>
      )}
      <div ref={inputRef} className="relative">
        <div
          className={`flex flex-wrap${
            flexDirection ? ` flex-${flexDirection}` : ""
          } gap-1 p-2 border border-gray-300 rounded-lg`}
        >
          {selectedOptions.map((option) => (
            <span
              key={option[keyInput]}
              className="inline-flex items-center px-2 py-1 me-2 text-sm font-medium text-gray-800 bg-gray-100 dark:bg-darkprimary rounded"
            >
              <p>{option[label]}</p>
              <button
                type="button"
                className="inline-flex items-center p-1 ms-2 text-sm text-text-light dark:text-text-dark bg-transparent rounded-sm hover:bg-gray-200 hover:text-gray-900 dark:hover:bg-gray-600 dark:hover:text-white"
                onClick={() => handleRemoveOption(option)}
              >
                <svg
                  className="w-2 h-2"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 14 14"
                >
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6"
                  />
                </svg>
              </button>
            </span>
          ))}
          <input
            type="text"
            value={inputValue}
            onChange={handleInputChange}
            onFocus={handleInputFocus}
            onKeyDown={handleKeyPress}
            className="flex-grow focus:outline-none bg-surface dark:bg-darksurface2 pl-2 text-text-light dark:text-text-dark"
            placeholder="Add..."
          />
        </div>

        {showOptions && (
          <ul className="absolute z-10 w-full mt-1 bg-surface dark:bg-darksurface1 border border-gray-300 rounded-lg shadow-md max-h-40 overflow-y-auto">
            {filteredOptions.length > 0 ? (
              filteredOptions.map((option) => (
                <li
                  key={option[keyInput]}
                  onClick={() => handleOptionClick(option)}
                  className="p-2 cursor-pointer hover:bg-gray-100 dark:hover:bg-darkprimary text-text-light dark:text-text-dark"
                >
                  {label2
                    ? `${option[label]} - ${option[label2]}`
                    : option[label]}
                </li>
              ))
            ) : (
              <li className="p-2 text-gray-500 dark:text-gray-400">
                No options found
              </li>
            )}
          </ul>
        )}
      </div>
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
};

export default AutoCompleteMultipleComponent;
