import { SubmitHandler, useForm } from "react-hook-form";

import TextInputFieldComponent from "../../Atom/InputField/TextInput";
import SubmitLogo from "../../../../assets/submit.png";
import { useEffect } from "react";

interface RegisterFormProps {
  onSubmit: (username: string) => void;
}

const UserNameForm: React.FC<RegisterFormProps> = ({ onSubmit }) => {
  const { register, handleSubmit, control } = useForm<any>();

  // Register photo field manually
  useEffect(() => {
    register("photo");
  }, [register]);

  const onLogin: SubmitHandler<any> = (data) => {
    console.log("Submitting form data:", data);
    onSubmit(data);

    // Optional: clear localStorage after submit
    localStorage.removeItem("mailFormData");
    localStorage.removeItem("mailPhotoPreview");
  };

  return (
    <form
      className="w-full flex flex-col gap-5"
      onSubmit={handleSubmit(onLogin)}
    >
      <div className="w-full">
        <TextInputFieldComponent
          type="text"
          name="Nama"
          label="Nama"
          control={control}
          placeholder="Nama Kamu"
          rules={{
            required: "to wajib",
          }}
        />
      </div>

      <div className="w-full flex flex-col justify-center items-center relative mb-[150px]">
        <button type="submit">
          <img
            src={SubmitLogo}
            alt="submit"
            className="w-[200px] absolute ml-[0px] lg:ml-[100px]"
          />
        </button>
      </div>
    </form>
  );
};

export default UserNameForm;
