import { Controller, SubmitHandler, useForm } from "react-hook-form";
import ButtonComponent from "../../Atom/Button/LoadingButton";
import TextInputFieldComponent from "../../Atom/InputField/TextInput";
import {
  MenuCreateEntities,
  MenuEntities,
} from "../../../../domain/entities/menu/MenuEntities";
import { JasaHooks } from "../../../hooks/MasterData/JasaHooks";
import { SelectSearchInput } from "../../Atom/InputField/selectSearchInput";
import { SelectInput } from "../../Atom/InputField/SelectInput";
import { TypemenuHooks } from "../../../hooks/TypeMenuHooks";

interface RegisterFormProps {
  onSubmit: (data: MenuCreateEntities) => void;
  loading: boolean;
  data?: MenuEntities;
}

const MenuForm: React.FC<RegisterFormProps> = ({ onSubmit, loading, data }) => {
  const { dataJasa } = JasaHooks();

  const { dataTypeMenu } = TypemenuHooks();
  const { handleSubmit, control } = useForm<MenuCreateEntities>({
    defaultValues: {
      name: data?.name,
      icon: data?.icon,
      ATTRIBUTE3: data?.ATTRIBUTE3,
      typeMenuId: data?.typeMenuId,
    },
  });

  const onLogin: SubmitHandler<MenuCreateEntities> = (
    data: MenuCreateEntities
  ) => {
    onSubmit(data);
  };

  return (
    <form
      className="w-full flex flex-col gap-5"
      onSubmit={handleSubmit(onLogin)}
    >
      <TextInputFieldComponent
        type="text"
        name="name"
        control={control}
        label="Nama"
        placeholder="Masukkan nama menu"
        rules={{
          required: "Menu wajib",
          maxLength: {
            value: 50, // Set maximum length
            message: "Nama Menu Tidak boleh lebih panjang dari 50 karakter", // Custom error message
          },
        }} // Add validation rule
      />

      <TextInputFieldComponent
        type="text"
        name="icon"
        control={control}
        label="Icon"
        placeholder="Masukkan Icon"
        rules={{ required: "Icon wajib" }}
      />

      <Controller
        name="ATTRIBUTE3"
        control={control}
        defaultValue={data?.ATTRIBUTE3 ?? ""}
        render={({ field }) => (
          <SelectSearchInput
            data={dataJasa}
            detailData={field.value}
            setData={field.onChange}
            loading={loading}
            label="DESCRIPTION"
            label2="ATTRIBUTE3"
            value="ATTRIBUTE3"
            title="Jasa"
          />
        )}
      />

      <Controller
        name="typeMenuId"
        control={control}
        defaultValue={data?.typeMenuId ?? 0}
        render={({ field }) => (
          <SelectInput
            data={dataTypeMenu}
            detailData={field.value}
            setData={field.onChange}
            keyInput="id"
            column="name"
            title="Tipe Menu"
            defaultValue="Tipe Menu"
          />
        )}
      />

      <div className="w-full mt-3 flex flex-col justify-center items-center">
        <ButtonComponent onClick={() => {}} loading={loading}>
          Submit
        </ButtonComponent>
      </div>
    </form>
  );
};
export default MenuForm;
