import { SubmitHandler, useForm } from "react-hook-form";
import {
  MailCreateEntities,
  MailEntities,
} from "../../../../domain/entities/mail.entities";
import TextInputFieldComponent from "../../Atom/InputField/TextInput";
import TextAreaFieldComponent from "../../Atom/InputField/TextAreaInput";
import SubmitLogo from "../../../../assets/submit.png";
import PhotoLogo from "../../../../assets/photo.png";
import { useEffect, useState } from "react";
import { baseUrl } from "../../../../config/constant";
import trash from "../../../../assets/trash.png";

interface RegisterFormProps {
  onSubmit: (data: MailCreateEntities) => void;
  loading: boolean;
  data?: MailEntities;
  deleteForm?: any;
}

const MailForm: React.FC<RegisterFormProps> = ({
  onSubmit,
  loading,
  data,
  deleteForm,
}) => {
  const { register, handleSubmit, control, setValue, watch } =
    useForm<MailCreateEntities>({
      defaultValues: {
        from: localStorage.getItem("username") ?? "",
        to: data?.to ?? "Wahyu Tiara Rosaamalia",
        body: data?.body ?? "",
        closing: data?.closing ?? "",
        header: data?.header ?? "",
        photo: undefined,
        cardId: data?.cardId,
        envelopeId: data?.envelopeId,
        mascotId: data?.mascotId,
      },
    });

  // Register photo field manually
  useEffect(() => {
    register("photo");
  }, [register]);

  const [preview, setPreview] = useState<string | ArrayBuffer | null>(
    data?.photo ? `${baseUrl}/uploads/${data?.photo}` : null
  );

  // Load saved form data & photo preview from localStorage on mount
  useEffect(() => {
    console.log(preview);
    if (!data) {
      const savedData = localStorage.getItem("mailFormData");
      if (savedData) {
        const parsed = JSON.parse(savedData);
        Object.entries(parsed).forEach(([key, value]) => {
          if (
            typeof value === "string" ||
            typeof value === "number" ||
            value === null ||
            value === undefined
          ) {
            setValue(key as keyof MailCreateEntities, value);
          }
        });
      }
    }
  }, [setValue]);

  // Watch form changes except photo to save in localStorage
  useEffect(() => {
    const subscription = watch((value) => {
      const formCopy = { ...value };
      delete formCopy.photo; // do not save File object
      localStorage.setItem("mailFormData", JSON.stringify(formCopy));
    });
    return () => subscription.unsubscribe();
  }, [watch]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setValue("photo", file, { shouldValidate: true, shouldDirty: true });
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result);
        localStorage.setItem("mailPhotoPreview", reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const onLogin: SubmitHandler<MailCreateEntities> = (data) => {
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
      <div className="w-fit">
        <p>dear : </p>
        <TextInputFieldComponent
          type="text"
          name="to"
          control={control}
          placeholder="dear :"
          rules={{
            required: "to wajib",
          }}
        />
      </div>

      <TextAreaFieldComponent
        type="text"
        name="header"
        control={control}
        placeholder="Header :"
        rules={{
          required: "Header wajib",
        }}
      />

      <TextAreaFieldComponent
        type="text"
        name="body"
        control={control}
        placeholder="Body :"
        rules={{
          required: "Body wajib",
        }}
      />

      <div className="flex flex-col">
        <label
          htmlFor="photo"
          className="flex justify-start items-center cursor-pointer px-4 py-2 border text-black rounded"
        >
          <img src={PhotoLogo} alt="" className="w-10" />
          Tambah Kenangan
        </label>
        <input
          id="photo"
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleFileChange}
        />
        {preview && typeof preview === "string" && (
          <img
            src={preview}
            alt="Preview"
            className="mt-2 rounded shadow max-h-64"
          />
        )}
      </div>

      <div className="flex flex-col justify-end items-end">
        <div className="w-fit">
          <TextInputFieldComponent
            type="text"
            name="closing"
            control={control}
            placeholder="Closing"
            rules={{
              required: "Closing wajib",
            }}
          />
        </div>

        <div className="w-fit">
          <TextInputFieldComponent
            type="text"
            name="from"
            control={control}
            placeholder="From :"
            rules={{
              required: "From wajib",
            }}
            disabled
          />
        </div>
      </div>
      <div className="w-full">
        {data && (
          <button
            onClick={() => {
              deleteForm(data?.cardId);
            }}
            className=""
          >
            <img src={trash} alt="delete" className="absolute w-[200px] " />
          </button>
        )}
      </div>

      <div className="w-full flex flex-col justify-center items-center relative mb-[150px]">
        <button type="submit" disabled={loading}>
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

export default MailForm;
