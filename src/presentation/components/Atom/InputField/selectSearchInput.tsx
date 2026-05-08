/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import { getNestedValue } from "../../../../data/utils/get_nested_values";

interface DropdownProps {
  data: any;
  detailData?: any;
  setData: React.Dispatch<React.SetStateAction<any>>;
  isAllData?: boolean;
  loading?: boolean;
  label: string;
  value: string;
  label2?: string;
  title?: string;
  name?: string;
  disabled?: boolean;
  disabledText?: string | null;
  heightfull?: boolean;
}

export const SelectSearchInput: React.FC<DropdownProps> = ({
  data,
  detailData = "",
  setData,
  isAllData,
  title,
  label2,
  label,
  value,
  name,
  disabled = false,
  disabledText = null,
  heightfull = true,
}) => {
  const [filter, setFilter] = useState("");
  const [selectedValue, setSelectedValue] = useState(detailData);
  const [isOpen, setIsOpen] = useState(false);

  const handleFilterChange = (e: any) => {
    setFilter(e.target.value);
  };

  const handleOptionClick = (value: any, options: any) => {
    setSelectedValue(value);
    if (isAllData) {
      setData(options);
    } else {
      setData(value);
    }
    setIsOpen(false); // Close the dropdown when an option is selected
  };

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  const filteredOptions = data.filter((item: any) => {
    const value1 = getNestedValue(item, label)?.toLowerCase();
    const value2 = label2 ? getNestedValue(item, label2)?.toLowerCase() : "";

    return (
      value1?.includes(filter.toLowerCase()) ||
      value2?.includes(filter.toLowerCase())
    );
  });

  useEffect(() => {
    setData(detailData);
  }, []);

  return (
    <div className="relative w-full h-full">
      {title && (
        <label className="text-text-light dark:text-text-dark text-sm font-bold mb-2 text-nowrap overflow-hidden text-ellipsis whitespace-nowrap">
          {title}
        </label>
      )}
      <div
        className={` ${
          selectedValue
            ? "text-text-light dark:text-text-dark"
            : "text-gray-400"
        }  border rounded ${
          heightfull ? "py-3" : "h-full text-sm"
        } px-2 flex items-center ${
          disabled
            ? "cursor-not-allowed bg-gray-100 dark:bg-darksurface2"
            : "cursor-pointer bg-surface dark:bg-darksurface1"
        } text-nowrap overflow-hidden text-ellipsis whitespace-nowrap rounded-lg`}
        onClick={disabled ? () => {} : toggleDropdown}
      >
        {selectedValue
          ? label2
            ? `${
                data.find((option: any) => option[value] === selectedValue)?.[
                  label2
                ]
              } - ${
                data.find((option: any) => option[value] === selectedValue)?.[
                  label
                ]
              }`
            : data.find((option: any) => option[value] === selectedValue)?.[
                label
              ]
          : disabled && disabledText
          ? disabledText
          : `Pilih ${title ?? name}`}
      </div>

      {isOpen && (
        <div className="absolute w-full border mt-2 bg-surface dark:bg-darksurface1 rounded shadow-lg z-10">
          <input
            type="text"
            value={filter}
            onChange={handleFilterChange}
            className="w-full p-2 border-b outline-none text-text-light dark:text-text-dark bg-surface dark:bg-darksurface1"
            placeholder="Search..."
          />

          <ul className="max-h-40 overflow-y-auto">
            {!data ? (
              <li className="p-2 text-gray-500">Loading...</li>
            ) : filteredOptions.length > 0 ? (
              filteredOptions.map((option: any, index: number) => (
                <ul key={index}>
                  {index === 0 && (
                    <li
                      onClick={() => handleOptionClick("", index)}
                      className="p-2 hover:bg-gray-100 dark:hover:bg-darkprimary cursor-pointer"
                    >
                      <p>Pilih {name}</p>
                    </li>
                  )}
                  <li
                    onClick={() => handleOptionClick(option[value], option)}
                    className="p-2 hover:bg-gray-100 dark:hover:bg-darkprimary cursor-pointer"
                  >
                    <p>
                      {!label2
                        ? option[label]
                        : `${option[label2]} - ${option[label]}`}
                    </p>
                  </li>
                </ul>
              ))
            ) : (
              <li className="p-2 text-gray-500">{title} Not found</li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
};
