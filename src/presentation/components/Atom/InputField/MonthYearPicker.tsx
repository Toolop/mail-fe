/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect } from "react";
import { Controller, useWatch } from "react-hook-form";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

interface MonthYearPickerProps {
  control: any;
  setValue: any;
  monthName: string;
  yearName: string;
  label?: string;
  rules?: any;
  defaultDate?: Date | null;
  placeholder?: string;
  disabled?: boolean;
  width?: string;
}

const MonthYearPickerComponent: React.FC<MonthYearPickerProps> = ({
  control,
  setValue,
  monthName,
  yearName,
  label,
  rules,
  defaultDate = null,
  placeholder = "Pilih bulan dan tahun",
  disabled = false,
  width = "fit",
}) => {
  // Watch values to recompute the selected date
  const month = useWatch({ control, name: monthName });
  const year = useWatch({ control, name: yearName });

  const selectedDate =
    month && year ? new Date(year, month - 1, 1) : defaultDate || null;

  useEffect(() => {
    if (defaultDate) {
      setValue(monthName, defaultDate.getMonth() + 1);
      setValue(yearName, defaultDate.getFullYear());
    }
  }, []);

  return (
    <div className="w-full">
      {label && (
        <label className="block mb-1 text-sm font-bold text-text-light dark:text-text-dark">
          {label}
        </label>
      )}

      <Controller
        name={yearName} // Register only one (but both are still tracked)
        control={control}
        rules={rules}
        render={({ fieldState }) => (
          <div className="relative">
            <DatePicker
              selected={selectedDate}
              onChange={(date: Date | null) => {
                if (!date) return;
                setValue(monthName, date.getMonth() + 1);
                setValue(yearName, date.getFullYear());
                console.log(date.getMonth() + 1, date.getFullYear())
              }}
              locale="id"
              dateFormat="MMMM yyyy"
              showMonthYearPicker
              showFullMonthYearPicker
              disabled={disabled}
              placeholderText={placeholder}
              wrapperClassName={width === "full" ? "w-full" : ""}
              className={`w-full pl-4 pr-4 py-2 rounded-lg border bg-surface dark:bg-darksurface2 text-text-light dark:text-text-dark cursor-pointer
                ${fieldState.error ? "border-red-500" : ""}
                focus:outline-none focus:ring-2 focus:ring-primary`}
            />

            {fieldState.error && (
              <p className="mt-1 text-sm text-red-500">
                {fieldState.error.message}
              </p>
            )}
          </div>
        )}
      />
    </div>
  );
};

export default MonthYearPickerComponent