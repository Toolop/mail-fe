import { SubmitHandler, useForm } from "react-hook-form";
import ButtonComponent from "../../Atom/Button/LoadingButton";
import TextInputFieldComponent from "../../Atom/InputField/TextInput";
import {
  MenuUpdateEntities,
  MenuEntities,
} from "../../../../domain/entities/menu/MenuEntities";
import CheckboxSingleField from "../../Atom/InputField/CheckboxSingleInput";

interface FormProps {
  onSubmit: (data: MenuUpdateEntities) => void;
  loading: boolean;
  data: MenuEntities | undefined;
}

const SettingMenuForm: React.FC<FormProps> = ({ onSubmit, loading, data }) => {
  const { handleSubmit, control } = useForm<MenuUpdateEntities>({
    defaultValues: {
      name: data?.name,
    },
  });

  const onLogin: SubmitHandler<MenuUpdateEntities> = (
    data: MenuUpdateEntities
  ) => {
    onSubmit(data);
  };

  return (
    <form
      className="w-full flex flex-col gap-5"
      onSubmit={handleSubmit(onLogin)}
    >
      <p>Mengubah Setting Menu setiap worksheet</p>
      <TextInputFieldComponent
        type="text"
        name="name"
        control={control}
        label="Nama Worksheet"
        placeholder="Masukkan nama menu"
        rules={{
          required: "Menu wajib",
          maxLength: {
            value: 50, // Set maximum length
            message: "Nama Menu Tidak boleh lebih panjang dari 50 karakter", // Custom error message
          },
        }} // Add validation rule
      />
      <CheckboxSingleField
        name={"StatusAvalaible"}
        label="Set Status Avalaible"
        control={control}
        guide="Enabling this setting will make status and approvall available for this worksheet"
        defaultValue={data?.StatusAvalaible}
      />
      <CheckboxSingleField
        name={"AcceptanceAvailable"}
        label="Set Acceptance Available"
        control={control}
        guide="Enabling this setting will make showing accepatance for this worksheet"
        defaultValue={data?.AcceptanceAvailable}
      />

      <div className="w-full mt-3 flex flex-col justify-center items-center">
        <ButtonComponent onClick={() => {}} loading={loading}>
          Submit
        </ButtonComponent>
      </div>
    </form>
  );
};
export default SettingMenuForm;
