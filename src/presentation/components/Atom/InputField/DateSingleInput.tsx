/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import { Controller } from "react-hook-form";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { FaRegCalendarAlt } from "react-icons/fa";

interface DateInputFieldProps {
  name: string;
  control: any;
  defaultValue?: Date | null;
  rules?: any;
  placeholder?: string;
  disabled?: boolean;
  label?: string;
}

const DateInputFieldComponent: React.FC<DateInputFieldProps> = ({
  name,
  control,
  defaultValue = null,
  rules,
  placeholder = "Select a date",
  disabled = false,
  label,
}) => {
  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={name}
          className="block mb-1 text-sm font-medium text-text-light dark:text-text-dark"
        >
          {label}
        </label>
      )}
      <Controller
        name={name}
        control={control}
        defaultValue={defaultValue}
        rules={rules}
        render={({ field, fieldState }) => (
          <div className="relative">
            {/* Calendar Icon */}
            <FaRegCalendarAlt className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 z-10" />

            <DatePicker
              {...field}
              selected={field.value}
              onChange={(date) => field.onChange(date)}
              disabled={disabled}
              placeholderText={placeholder}
              wrapperClassName="w-full"
              popperClassName="z-50"
              className={`w-full pl-10 pr-4 py-2 rounded-lg border bg-surface dark:bg-darksurface2 text-text-light dark:text-text-dark
          ${
            fieldState.error
              ? "border-red-500"
              : "border-gray-300 dark:border-gray-600"
          }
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

export default DateInputFieldComponent;
