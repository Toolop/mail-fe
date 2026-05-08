import { SubmitHandler, useForm } from "react-hook-form";
import ButtonComponent from "../../Atom/Button/LoadingButton";
import TextInputFieldComponent from "../../Atom/InputField/TextInput";

interface LoginFormProps {
  onSubmit: (email: string, password: string) => void;
  loading: boolean;
}

interface FormData {
  email: string;
  password: string;
}
const LoginForm: React.FC<LoginFormProps> = ({ onSubmit, loading }) => {
  const { control, handleSubmit } = useForm<FormData>();

  const onLogin: SubmitHandler<FormData> = ({ email, password }) => {
    onSubmit(email, password);
  };

  return (
    <form
      className="w-full mt-5 flex flex-col gap-5"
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
      <div className="w-full mt-3 flex flex-col justify-center items-center">
        <ButtonComponent loading={loading} onClick={() => {}}>
          Sign in
        </ButtonComponent>
      </div>
    </form>
  );
};
export default LoginForm;
