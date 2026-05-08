/* eslint-disable @typescript-eslint/no-explicit-any */
import { IoIosSearch } from "react-icons/io";

interface TextFilterProps {
  setSearch: React.Dispatch<React.SetStateAction<any>>;
  placeholder: string;
}

export const TextFilterComponent: React.FC<TextFilterProps> = ({
  setSearch,
  placeholder,
}) => {
  return (
    <div className="relative">
      <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none text-text-light dark:text-text-dark">
        <IoIosSearch />
      </div>
      <input
        type="search"
        onChange={(event) => setSearch(event.target.value)}
        className="bg-surface dark:bg-darksurface1 block w-full p-2 ps-9 text-sm border text-text-light dark:text-text-dark rounded-lg focus:ring-primary dark:focus:ring-darkprimary focus:border-primary dark:focus:border-darkprimary"
        placeholder={placeholder}
      />
    </div>
  );
};
