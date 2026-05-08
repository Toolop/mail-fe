import { SubmitHandler, useForm } from "react-hook-form";
import ButtonComponent from "../../Atom/Button/LoadingButton";
import { UserCreateEntities } from "../../../../domain/entities/user/UserEntities";
import TextInputFieldComponent from "../../Atom/InputField/TextInput";

interface TemplateFormProps {
  onSubmit: (data: UserCreateEntities) => void;
  loading: boolean;
  data?: UserCreateEntities;
}

const TemplateForm: React.FC<TemplateFormProps> = ({
  onSubmit,
  loading,
  data,
}) => {
  const { handleSubmit, control, setValue } = useForm<UserCreateEntities>();

  const onLogin: SubmitHandler<UserCreateEntities> = (
    data: UserCreateEntities
  ) => {
    onSubmit(data);
  };

  if (data) {
    setValue("email", data?.email);
    setValue("name", data?.name);
  }

  return (
    <form
      className="w-full flex flex-col gap-5"
      onSubmit={handleSubmit(onLogin)}
    >
      <TextInputFieldComponent
        type="email"
        name="email"
        control={control}
        label="Email"
        placeholder="Masukkan Email"
        rules={{ required: "Email wajib" }} // Add validation rule
      />
      <TextInputFieldComponent
        type="password"
        name="password"
        control={control}
        label="Password"
        placeholder="Masukkan Password"
        rules={{ required: "Password wajib" }} // Add validation rule
      />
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
export default TemplateForm;
