/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";

interface DropdownProps {
  data: any;
  detailData: any;
  setData: React.Dispatch<React.SetStateAction<any>>;
  column: any;
  title?: string;
  keyInput: string;
  defaultValue?: string | number;
  onChange?: (value: any) => void;
  loading?: boolean;
}

export const SelectInput: React.FC<DropdownProps> = ({
  data,
  setData,
  detailData = "",
  title,
  column,
  keyInput,
  defaultValue,
  onChange,
  loading,
}) => {
  const [selectedData, setSelectedData] = useState(detailData);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  useEffect(() => {
    setData(detailData);
  }, []);
  return (
    <div className="mb-4 relative">
      {title && (
        <label
          className="block mb-2 text-sm font-bold text-text-light dark:text-text-dark"
          htmlFor="dropdown"
        >
          {title}
        </label>
      )}

      <button
        type="button"
        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
        disabled={loading}
        className={
          "border rounded-lg w-full py-3 px-2 text-nowrap leading-tight focus:invalid:border-pink-500 text-left" +
          " " +
          (selectedData
            ? "text-text-light dark:text-text-dark"
            : "text-gray-700 dark:text-gray-400")
        }
      >
        {!loading ? (
          data.find((item: any) => item[keyInput] === selectedData)?.[column] ||
          `Pilih ${defaultValue}`
        ) : (
          <p className="flex items-center justify-center">
            <svg
              aria-hidden="true"
              role="status"
              className="inline w-4 h-4 me-3 text-white animate-spin"
              viewBox="0 0 100 101"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z"
                fill="#E5E7EB"
              />
              <path
                d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z"
                fill="currentColor"
              />
            </svg>
          </p>
        )}
      </button>
      {isDropdownOpen && (
        <ul className="absolute w-full mt-2 bg-surface dark:bg-darksurface1 border rounded shadow-lg text-nowrap z-10 overflow-y-auto max-h-48">
          {data.length > 0 ?
            data.map((item: any, index: number) => (
              <li
                key={index}
                className="px-4 py-2 hover:bg-blue-500 hover:text-white text-text-light dark:text-text-dark cursor-pointer text-nowrap"
                onClick={() => {
                  setData(item[keyInput]);
                  setSelectedData(item[keyInput]);
                  setIsDropdownOpen(!isDropdownOpen);
                  if (onChange) {
                    onChange(item[keyInput]); // Call onChange when a selection is made
                  }
                }}
              >
                {item[column]}
              </li>
            )) : (
              <li className="px-4 py-2 text-gray-500 cursor-default">No data found</li>
            )}
        </ul>
      )}
    </div>
  );
};
