import { Controller, SubmitHandler, useForm, useWatch } from "react-hook-form";
import ButtonComponent from "../../Atom/Button/LoadingButton";
import {
  UserCreateEntities,
  UserEntities,
} from "../../../../domain/entities/user/UserEntities";
import TextInputFieldComponent from "../../Atom/InputField/TextInput";
import AutoCompleteMultipleComponent from "../../Atom/InputField/AutocompleteMultiple";
import { RoleHooks } from "../../../hooks/RoleHooks";
import { SubPortofolioHooks } from "../../../hooks/MasterData/SubPortofolioHooks";
import { SelectSearchInput } from "../../Atom/InputField/selectSearchInput";

interface RegisterUserFormProps {
  onSubmit: (data: UserCreateEntities) => void;
  loading: boolean;
  data?: UserEntities;
}

const RegisterUserForm: React.FC<RegisterUserFormProps> = ({
  onSubmit,
  loading,
  data,
}) => {
  const {
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<UserCreateEntities>({
    defaultValues: {
      email: data?.email ?? "",
      name: data?.name ?? "",
      password: "",
      roles: data?.roleUser?.map((data) => data.Role) ?? [],
    },
  });
  const onLogin: SubmitHandler<UserCreateEntities> = (
    data: UserCreateEntities
  ) => {
    onSubmit(data);
  };
  const emailValue =
    useWatch({
      control,
      name: "email",
    }) || "";

  const { data: dataRole, loading: loadingRole } = RoleHooks();
  const { dataSubPortofolio, loadingSubPorto } = SubPortofolioHooks();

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
      {!emailValue.includes("@sucofindo.co.id") && (
        <TextInputFieldComponent
          type="password"
          name="password"
          control={control}
          label="Password"
          placeholder="Masukkan Password"
          rules={data ? {} : { required: "Password wajib" }} // Add validation rule
        />
      )}
      <TextInputFieldComponent
        name="name"
        control={control}
        label="Nama"
        placeholder="Masukkan Nama"
        rules={{ required: "Nama wajib" }} // Add validation rule
      />
      <Controller
        name="roles"
        control={control}
        rules={{ required: "Role wajib dipilih" }}
        render={({ field }) => (
          <AutoCompleteMultipleComponent
            listData={dataRole}
            title="Role"
            keyInput="id"
            label="name"
            loading={loadingRole}
            selectedOptions={field.value || []}
            setSelectedOptions={(selected) => field.onChange(selected)}
            error={errors.roles?.message}
          />
        )}
      />
      <Controller
        name="KODE_SUBPORTOFOLIO"
        control={control}
        defaultValue={data?.kodeSubPortofolio ?? ""}
        render={({ field }) => (
          <SelectSearchInput
            data={dataSubPortofolio}
            detailData={field.value}
            setData={field.onChange}
            value="KODE_SUBPORTOFOLIO"
            label="SUBPORTOFOLIO"
            label2="KODE_SUBPORTOFOLIO"
            loading={loadingSubPorto}
            title="Sub Portofolio"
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
export default RegisterUserForm;
