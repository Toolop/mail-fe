/* eslint-disable @typescript-eslint/no-explicit-any */
interface DropdownFilterProps {
  data: Record<string, any>;
  setData: any;
  title: string;
  column: string;
  atribut: string;
}

export const DropDownFilterComponent: React.FC<DropdownFilterProps> = ({
  data,
  setData,
  title,
  column,
  atribut,
}) => {
  return (
    <div className="flex w-full flex-col">
      <select
        onChange={(e) => setData(e.target.value)}
        className="border text-text-light dark:text-text-dark bg-surface dark:bg-darksurface1 text-sm rounded-lg focus:ring-primary dark:focus:ring-darkprimary focus:border-primary dark:focus:border-darkprimary block w-full py-2 px-1 "
      >
        <option value="" selected>
          <p> {title}</p>
        </option>
        {data.map((value: any, key: number) => (
          <option key={key} value={value[atribut]}>
            <p> {value[column]}</p>
          </option>
        ))}
      </select>
    </div>
  );
};
