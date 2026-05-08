/* eslint-disable @typescript-eslint/no-unused-vars */
import { SubmitHandler, useForm } from "react-hook-form";
import ButtonComponent from "../../Atom/Button/LoadingButton";
import { ChangeEvent, useEffect, useState } from "react";
import { WorksheetFieldHooks } from "../../../hooks/WorksheetFieldsHooks";
import TextInputFieldComponent from "../../Atom/InputField/TextInput";
import ImageUpload from "../../Atom/InputField/ImageFile";
import {
  FieldValuesCreateEntities,
  FieldValuesEntities,
  FieldValuesUpdateEntities,
} from "../../../../domain/entities/worksheet/FieldValuesEntities";
import { InspectionFormProps } from "../../../../domain/entities/order/InspectionEntities";
import { baseUrl } from "../../../../config/constant";
import { getFieldType } from "../../../../domain/entities/master/TypeFieldEntities";
import { FieldEntities } from "../../../../domain/entities/worksheet/WorksheetFieldEntities";
import ReactSelectDropdownInputFieldComponent from "../../Atom/InputField/ReactSelectInput";
import DateSingleInputFieldComponent from "../../Atom/InputField/DateSingleInput";
import FileUpload from "../../Atom/InputField/GenericFileInput";
import CheckboxGroupField from "../../Atom/InputField/CheckboxGroupInput copy";

// Define the dynamic form data structure
interface FormData {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [key: string]: any; // To handle dynamic keys like 'file-1', 'file-2', etc.
}

const InspectionForm: React.FC<InspectionFormProps> = ({
  onCreate,
  onUpdate,
  loading,
  menuId,
  state,
}) => {
  const [selectedFiles, setSelectedFiles] = useState<{
    [key: string]: File | null;
  }>({});
  const [imagePreviews, setImagePreviews] = useState<{
    [key: string]: string | null;
  }>({});
  const values = (state?.FieldValues as FieldValuesEntities[]) ?? null;

  const {
    register,
    handleSubmit,
    control,
    // watch,
    formState: { errors },
  } = useForm<FormData>();

  const handleFileChange =
    (fieldId: string, type: string) =>
    (event: ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      if (file) {
        setSelectedFiles((prevFiles) => ({
          ...prevFiles,
          [fieldId]: file,
        }));

        if (type === "image") {
          const reader = new FileReader();
          reader.onload = (e) => {
            if (e.target?.result) {
              setImagePreviews((prevPreviews) => ({
                ...prevPreviews,
                [fieldId]: e.target?.result as string,
              }));
            }
          };
          reader.readAsDataURL(file);
        }
      } else {
        setSelectedFiles((prevFiles) => ({
          ...prevFiles,
          [fieldId]: null,
        }));
        if (type === "image")
          setImagePreviews((prevPreviews) => ({
            ...prevPreviews,
            [fieldId]: null,
          }));
      }
    };

  const { dataField } = WorksheetFieldHooks(menuId, "Excel");

  const onSubmitData: SubmitHandler<FormData> = (data) => {
    const transformedData = dataField
      .map((field) => {
        const isFile =
          field.TypeField.isFile || field.TypeField.isImage || false;
        const isDate = field.TypeField.isDate;
        const isCheckbox = field.TypeField.isCheckbox;

        let value;
        if (isFile) {
          value = selectedFiles[field.id] || null;
        } else if (isDate) {
          const dateValue = data[field.column];
          value = dateValue
            ? new Date(dateValue).toISOString().slice(0, 10)
            : null; // format to 'YYYY-MM-DD'
        } else if (isCheckbox) {
          value = JSON.stringify(data[field.column]);
        } else {
          value = data[field.column].toString() || null;
        }

        if (isFile && !value) return null;

        const entity = {
          value: value,
          fieldId: field.id,
          isFile: isFile,
        };

        const fieldValue =
          values &&
          values.find((fieldValue) => fieldValue.fieldId === field.id);
        if (fieldValue) {
          return {
            id: fieldValue?.id || null,
            ...entity,
          } as FieldValuesUpdateEntities;
        }
        return entity as FieldValuesCreateEntities;
      })
      .filter(
        (item): item is FieldValuesCreateEntities | FieldValuesUpdateEntities =>
          item !== null
      );

    state ? onUpdate(state.id, transformedData) : onCreate(transformedData);
  };

  useEffect(() => {
    const previews: { [key: string]: string | null } = {};
    dataField.forEach((field) => {
      const fieldValue =
        values &&
        values.find(
          (fieldValue: FieldValuesEntities) => fieldValue.fieldId === field.id
        );
      if ((field.TypeField.isFile || field.TypeField.isImage) && fieldValue) {
        previews[field.id] = `${baseUrl}/${fieldValue.value}`; // Assuming this is a valid image URL
      }
    });
    setImagePreviews(previews);
  }, [dataField, values]);

  const renderFieldComponent = (
    field: FieldEntities,
    fieldValue: FieldValuesEntities | undefined
  ) => {
    const fieldType = getFieldType(field.TypeField);
    switch (fieldType) {
      case "file":
        return (
          <div className="flex flex-col">
            <FileUpload
              selectedFile={selectedFiles[field.id] || null}
              handleFileChange={handleFileChange(field.id.toString(), "file")}
              filenamePlaceholder={fieldValue?.value.split("/").pop()}
              title={field.column}
              id={`file-${field.id}`}
              useInput={false}
            />
            {/* File input for react-hook-form with dynamic field ID */}
            <input
              id={`file-${field.id}`}
              type="file"
              {...register(`file-${field.id}`, {
                required: field.isRequired && !fieldValue?.value,
              })}
              className="hidden"
              onChange={handleFileChange(field.id.toString(), "file")}
            />
            {errors[`file-${field.id}`] && (
              <p className="text-red-600 dark:text-red-400">
                Please upload a file.
              </p>
            )}
          </div>
        );
      case "image":
        return (
          <div className="flex flex-col">
            <ImageUpload
              selectedFile={selectedFiles[field.id] || null}
              imagePreview={imagePreviews[field.id] || null}
              handleFileChange={handleFileChange(field.id.toString(), "image")}
              title={field.column}
              id={`file-${field.id}`}
              useInput={false}
            />
            {/* File input for react-hook-form with dynamic field ID */}
            <input
              id={`file-${field.id}`}
              type="file"
              accept="image/*"
              {...register(`file-${field.id}`, {
                required: field.isRequired && !fieldValue?.value,
              })}
              className="hidden"
              onChange={handleFileChange(field.id.toString(), "image")}
            />
            {errors[`file-${field.id}`] && (
              <p className="text-red-600 dark:text-red-400">
                Please upload a file.
              </p>
            )}
          </div>
        );
      case "dropdown":
        return (
          <ReactSelectDropdownInputFieldComponent
            control={control}
            label={field.column}
            name={field.column}
            data={field.FieldDropdown}
            selectedValue={Number(fieldValue?.value)}
            value="id"
            column="name"
          />
        );
      case "date":
        return (
          <DateSingleInputFieldComponent
            name={field.column}
            control={control}
            label={`${field.column}`}
            placeholder={`${field.column}`}
            rules={{
              ...(field.isRequired && { required: `${field.column} wajib` }),
            }}
            defaultValue={
              fieldValue?.value && !isNaN(new Date(fieldValue.value).getTime())
                ? new Date(fieldValue.value)
                : null
            }
          />
        );
      case "checkbox":
        return (
          <CheckboxGroupField
            name={field.column}
            control={control}
            label={`${field.column}`}
            options={field.FieldDropdown}
            layout="row"
            defaultValue={fieldValue?.value}
          />
        );
      default:
        return (
          <TextInputFieldComponent
            type="text"
            name={field.column}
            control={control}
            label={`${field.column}`}
            placeholder={`${field.column}`}
            rules={{
              ...(field.isRequired && { required: `${field.column} wajib` }),
            }}
            defaultValue={fieldValue?.value ?? ""}
          />
        );
    }
  };

  return (
    <form
      className="w-full flex flex-col gap-5"
      onSubmit={handleSubmit(onSubmitData)}
    >
      {(!dataField || dataField.length === 0) && (
        <p className="text-red-600 dark:text-red-400">Data Form belum diisi</p>
      )}
      {dataField &&
        dataField.map((field, index) => {
          const fieldValue =
            values &&
            values.find(
              (fieldValue: FieldValuesEntities) =>
                fieldValue.fieldId === field.id
            );
          const component = renderFieldComponent(field, fieldValue);

          return (
            <div className="flex flex-col" key={index}>
              <div
                className="flex gap-5 items-center justify-center flex-wrap lg:flex-nowrap"
                key={field.id}
              >
                {component}
              </div>
            </div>
          );
        })}
      {dataField && dataField.length > 0 && (
        <ButtonComponent loading={loading} onClick={() => {}}>
          Submit
        </ButtonComponent>
      )}
    </form>
  );
};

export default InspectionForm;
