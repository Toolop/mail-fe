import { SubmitHandler, useForm } from "react-hook-form";
import ButtonComponent from "../../Atom/Button/LoadingButton";
import TextInputFieldComponent from "../../Atom/InputField/TextInput";
import { RoleCreateUpdateEntities, RoleEntities } from "../../../../domain/entities/user/RoleEntities";

interface RegisterRoleFormProps {
  onSubmit: (data: RoleCreateUpdateEntities) => void;
  loading: boolean;
  data?: RoleEntities;
}

const RegisterRoleForm: React.FC<RegisterRoleFormProps> = ({
  onSubmit,
  loading,
  data,
}) => {
  const { handleSubmit, control, setValue } = useForm<RoleCreateUpdateEntities>();

  const onLogin: SubmitHandler<RoleCreateUpdateEntities> = (
    data: RoleCreateUpdateEntities
  ) => {
    onSubmit(data);
  };

  if (data) {
    setValue("name", data?.name);
  }

  return (
    <form
      className="w-full flex flex-col gap-5"
      onSubmit={handleSubmit(onLogin)}
    >
      <TextInputFieldComponent
        name="name"
        control={control}
        label="Nama"
        placeholder="Masukkan Nama"
        rules={{ required: "Nama wajib" }} // Add validation rule
      />

      <div className="w-full mt-3 flex flex-col justify-center items-center">
        <ButtonComponent onClick={() => {}} loading={loading}>
          Submit
        </ButtonComponent>
      </div>
    </form>
  );
};
export default RegisterRoleForm;
