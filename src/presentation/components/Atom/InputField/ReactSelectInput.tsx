/* eslint-disable @typescript-eslint/no-explicit-any */
import { Control, Controller } from "react-hook-form";
import Select from "react-select";

interface DropdownProps {
  control: Control<any>; // React Hook Form control type
  name: string;
  data: any[];
  placeholder?: string;
  label: string;
  isLabel?: boolean;
  selectedValue?: number;
  value: string;
  column: string;
  widthfull?: boolean;
  useMinWidth?: boolean;
  mapNullTo?: any;
}

const ReactSelectDropdownInputFieldComponent: React.FC<DropdownProps> = ({
  control,
  name,
  data,
  placeholder,
  label,
  isLabel = true,
  selectedValue = null,
  value,
  column,
  widthfull = true,
  useMinWidth = true,
  mapNullTo = null,
}) => {
  const formattedOptions = data.map((data) => ({
    value: data[value],
    label: data[column],
  }));

  return (
    <div className={`${widthfull ? "w-full " : ""}${useMinWidth ? "min-w-[200px] " : ""}h-full`}>
      {isLabel ? (
        <label className="block mb-2 text-sm font-bold ">
          <p>{label}</p>
        </label>
      ) : (
        ""
      )}

      <Controller
        name={name}
        control={control}
        defaultValue={selectedValue ?? mapNullTo}
        render={({ field }) => (
          <Select
            {...field}
            options={formattedOptions}
            isSearchable={true}
            placeholder={placeholder || "Select or search..."}
            onChange={(selectedOption: any) => {
              const rawValue = selectedOption?.value;
              field.onChange(rawValue === mapNullTo ? null : rawValue);
            }}
            value={
              formattedOptions.find((option) => option.value === (field.value ?? mapNullTo)) || null
            }
            classNames={{
              control: () =>
                "bg-surface dark:bg-darksurface2 border-primary text-text-light dark:text-text-dark",
              input: () => "text-text-light dark:text-text-dark",
              menu: () =>
                "bg-white dark:bg-darksurface2 border border-white dark:border-gray-600",
              singleValue: () => "text-text-light dark:text-text-dark",
              option: ({ isSelected }) =>
                isSelected
                  ? "bg-primary text-white dark:bg-darkprimary dark:text-white"
                  : "bg-surface text-text-light dark:bg-darksurface1 dark:text-text-dark hover:bg-primary dark:hover:bg-darksurface1 hover:text-white",
            }}
            styles={{
              control: (provided) => ({
                ...provided,
                backgroundColor: "transparent", // Prevents unwanted overrides
                borderWidth: "1px",
                boxShadow: "none !important", // Prevent unwanted focus styles
              }),
              input: (provided) => ({
                ...provided,
                color: "", // Ensures Tailwind text color applies
              }),
              menu: (provided) => ({
                ...provided,
                backgroundColor: "", // Prevents unwanted overrides
                borderWidth: "1px",
              }),
              singleValue: (provided) => ({
                ...provided,
                color: "", // Ensures Tailwind text color applies
              }),
              option: (provided) => ({
                ...provided,
                // backgroundColor: state.isSelected ? "primary" : "inherit",
                // backgroundColor: "inherit",
                color: "text-text-light dark:text-text-dark",
                // ":hover": {
                //   backgroundColor: "darksurface2", // Light mode hover color
                // },
              }),
            }}
            theme={(theme) => ({
              ...theme,
              colors: {
                ...theme.colors,
                primary: "primary", // Prevent default selected bg color
              },
            })}
          />
        )}
      />
    </div>
  );
};

export default ReactSelectDropdownInputFieldComponent;
