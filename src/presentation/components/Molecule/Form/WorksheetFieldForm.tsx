/* eslint-disable @typescript-eslint/no-explicit-any */
import { SubmitHandler, useFieldArray, useForm } from "react-hook-form";
import ButtonComponent from "../../Atom/Button/LoadingButton";
import TextInputFieldComponent from "../../Atom/InputField/TextInput";
import { useEffect } from "react";
import { FieldCreateEntities } from "../../../../domain/entities/worksheet/WorksheetFieldEntities";
import { IoAddOutline } from "react-icons/io5";
import BasicButtonComponent from "../../Atom/Button/BasicButton";
import { MdDelete } from "react-icons/md";
import { TypeFieldHooks } from "../../../hooks/TypeFieldHooks";
import ReactSelectDropdownInputFieldComponent from "../../Atom/InputField/ReactSelectInput";
import ModalComponent from "../../Atom/Modal/ModalComponent";
import FieldDropdownForm from "./FieldDropdownForm";
import ModalDeleteComponent from "../../Atom/Modal/ModalDeleteComponent";
import { WorksheetFieldDropdownHooks } from "../../../hooks/WorksheetFieldDropdownHooks";

interface FieldFormProps {
  onSubmit: (data: FieldCreateEntities[]) => void;
  loading: boolean;
  data: any;
  detailData: any;
  deleteData: (data: number) => void;
  disable?: boolean | false;
}

const WorksheetFieldForm: React.FC<FieldFormProps> = ({
  onSubmit,
  loading,
  data,
  detailData,
  deleteData,
}) => {
  const { handleSubmit, control, reset } = useForm<{
    data: FieldCreateEntities[];
  }>({
    defaultValues: {
      data: [
        {
          column: "",
          typeFieldId: "",
          menuId: detailData.id,
          isRequired: false,
        },
      ],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "data",
  });

  const { dataTypeField } = TypeFieldHooks();

  const submitForm: SubmitHandler<{ data: FieldCreateEntities[] }> = (
    formData
  ) => {
    onSubmit(formData.data);
  };

  const {
    dataWorksheetFieldDropdown,
    isModalFieldDropdownOpen,
    createModal,
    editData,
    addData,
    deleteModalFieldDropdown,
    isDeleteModalFieldDropdownOpen,
    setFieldId,
    fieldId,
    deleteDataFieldDropdown,
    idFieldDropdown,
    setIdFieldDropdown,
  } = WorksheetFieldDropdownHooks();

  useEffect(() => {
    if (data.length > 0) {
      reset({
        data: data.map((item: any) => ({
          id: item.id,
          column: item.column,
          typeFieldId: item.typeFieldId,
          menuId: detailData.id,
          isRequired: item.isRequired,
        })),
      });
    } else {
      reset({
        data: [
          {
            column: "",
            typeFieldId: "",
            menuId: detailData.id,
            isRequired: false,
          },
        ],
      });
    }
  }, [data, detailData.id, reset]);

  return (
    <div className="w-full h-full">
      <form
        className="w-full flex flex-col items-start align-center h-full"
        onSubmit={handleSubmit(submitForm)}
      >
        <div className="flex flex-col items-between justify-bewteen w-fit h-full border p-5">
          {fields.map((field, index) => (
            <div className="flex flex-col" key={index}>
              <div
                className="flex gap-5 items-center justify-center flex-wrap lg:flex-nowrap"
                key={field.id}
              >
                <TextInputFieldComponent
                  type="text"
                  name={`data.${index}.column`}
                  control={control}
                  label="Nama Field"
                  placeholder="Nama Field"
                  rules={{ required: "Field wajib" }}
                />
                <div className="flex items-center justify-center gap-5 w-full">
                  {dataTypeField && (
                    <ReactSelectDropdownInputFieldComponent
                      control={control}
                      label="Type Field"
                      name={`data.${index}.typeFieldId`}
                      data={dataTypeField}
                      value="id"
                      column="name"
                    />
                  )}
                  {data &&
                  data[index] &&
                  (data[index].TypeField.name == "Dropdown" ||
                    data[index].TypeField.name == "Checkbox") ? (
                    <button
                      type="button"
                      className=" bg-green-300 rounded-full w-[24px] h-[24px] font-bold flex items-center justify-center mt-7"
                      onClick={() => {
                        createModal();
                        setFieldId(data[index].id);
                      }}
                    >
                      <IoAddOutline />
                    </button>
                  ) : (
                    <button
                      type="button"
                      className=" bg-green-300 rounded-full w-[24px] h-[24px] font-bold flex items-center justify-center mt-5 invisible"
                    >
                      <IoAddOutline />
                    </button>
                  )}
                </div>

                <TextInputFieldComponent
                  type="checkbox"
                  name={`data.${index}.isRequired`}
                  defaultValue={Boolean(field.isRequired)}
                  control={control}
                  label="IsRequired"
                  placeholder="Masukkan Icon"
                />

                <div className="w-50 mt-[30px]">
                  <ButtonComponent
                    onClick={() => {
                      if (fields.length > 1) {
                        if (data && data[index]) {
                          deleteData(data[index].id);
                        }
                        remove(index);
                      }
                    }}
                    loading={loading}
                    variant="danger"
                    onSubmit={false}
                  >
                    <MdDelete />
                  </ButtonComponent>
                </div>
              </div>
              <div
                className={`w-fit mt-[30px]  ${
                  index == fields.length - 1 ? "" : "invisible"
                }`}
              >
                <BasicButtonComponent
                  onClick={() => {
                    append({
                      id: undefined,
                      column: "",
                      typeFieldId: "",
                      isRequired: false,
                      menuId: detailData.id,
                    });
                  }}
                  onSubmit={false}
                >
                  <div className="flex items-center justify-center gap-2">
                    <IoAddOutline /> Tambah
                  </div>
                </BasicButtonComponent>
              </div>
            </div>
          ))}

          <div className="w-full flex justify-end items-end">
            <div className="w-fit mt-3 flex flex-col justify-center items-center">
              <ButtonComponent onClick={() => {}} loading={loading}>
                Submit
              </ButtonComponent>
            </div>
          </div>
        </div>
      </form>

      <ModalComponent
        isOpen={isModalFieldDropdownOpen}
        onClose={createModal}
        title={"Dropdown"}
      >
        <FieldDropdownForm
          onSubmit={addData}
          loading={loading}
          data={dataWorksheetFieldDropdown}
          detailData={setIdFieldDropdown}
          dataFieldId={fieldId}
          editData={editData}
          deleteData={deleteModalFieldDropdown}
        />
      </ModalComponent>

      <ModalDeleteComponent
        isOpen={isDeleteModalFieldDropdownOpen}
        onClose={deleteModalFieldDropdown}
        title={"Delete User"}
        data={idFieldDropdown}
        submit={deleteDataFieldDropdown}
      >
        test
      </ModalDeleteComponent>
    </div>
  );
};
export default WorksheetFieldForm;
