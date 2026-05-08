/* eslint-disable @typescript-eslint/no-explicit-any */
import { SubmitHandler, useForm } from "react-hook-form";
import ButtonComponent from "../../Atom/Button/LoadingButton";
import TextInputFieldComponent from "../../Atom/InputField/TextInput";
import { useEffect } from "react";
import { CgAdd } from "react-icons/cg";
import {
  WorksheetFieldDropdownColumn,
  WorksheetFieldDropdownCreateEntities,
} from "../../../../domain/entities/worksheet/WorksheetDropdown";

import { TableComponent } from "../../Atom/Table/tableComponent";

interface RegisterFormProps {
  onSubmit: any;
  loading: boolean;
  data?: any;
  detailData: any;
  editData: any;
  deleteData: any;
  dataFieldId: any;
}

const FieldDropdownForm: React.FC<RegisterFormProps> = ({
  onSubmit,
  loading,
  data,
  detailData,
  editData,
  deleteData,
  dataFieldId,
}) => {
  const { handleSubmit, control } =
    useForm<WorksheetFieldDropdownCreateEntities>();

  const onLogin: SubmitHandler<WorksheetFieldDropdownCreateEntities> = (
    data: WorksheetFieldDropdownCreateEntities
  ) => {
    data.fieldId = dataFieldId;
    onSubmit(data);
  };
  useEffect(() => {}, []);

  return (
    <div className="w-full">
      <form
        className="w-full flex flex-col gap-5"
        onSubmit={handleSubmit(onLogin)}
      >
        <div className="flex items-end justify-end gap-5">
          <TextInputFieldComponent
            type="text"
            name="name"
            control={control}
            label="Data Dropdown"
            placeholder="Masukkan nama menu"
            rules={{
              required: "Menu wajib",
            }}
          />
          <div className="w-fit mb-1">
            <ButtonComponent onClick={() => {}} loading={loading}>
              <CgAdd />
            </ButtonComponent>
          </div>
        </div>
      </form>
      <div className="max-h-[500px] mt-5 overlow-auto">
        <TableComponent
          columns={WorksheetFieldDropdownColumn}
          datas={data}
          editButton={editData}
          deleteButton={deleteData}
          detailData={detailData}
        />
      </div>
    </div>
  );
};
export default FieldDropdownForm;
