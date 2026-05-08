/* eslint-disable @typescript-eslint/no-explicit-any */
import { SubmitHandler, useForm } from "react-hook-form";
import { FileUploader } from "react-drag-drop-files";
import { useState } from "react";
import ButtonComponent from "../../Atom/Button/LoadingButton";

interface FileFormProps {
  onSubmit: any;
  loading: boolean;
  fileType: string[];
}

interface FormData {
  file: any;
}
const TemplateFileForm: React.FC<FileFormProps> = ({
  onSubmit,
  loading,
  fileType,
}) => {
  const { handleSubmit } = useForm<FormData>();

  const onSubmitData: SubmitHandler<FormData> = () => {
    onSubmit(file);
  };

  const fileTypes = fileType;
  const [file, setFile] = useState<any>(null);
  const handleChange = (file: any) => {
    setFile(file);
  };

  return (
    <form
      className="w-full flex flex-col gap-5"
      onSubmit={handleSubmit(onSubmitData)}
    >
      <FileUploader handleChange={handleChange} name="file" types={fileTypes}>
        <div className="border-2 border-dotted	border-primary dark:border-darkprimary p-20 flex flex-col justify-center align-center text-center">
          <p className="text-center">Drag & Drop to Upload File</p>
          <p className="w-100 text-center">OR</p>
          <p className="py-2 text-center cursor-pointer	 max-w-[150px] p rounded-lg  px-4 bg-primary dark:bg-darkprimary mt-4 text-white m-auto">
            Browse File
          </p>
        </div>{" "}
      </FileUploader>
      <p>{file ? `File name: ${file.name}` : "no files uploaded yet"}</p>
      <ButtonComponent onClick={() => {}} loading={loading}>
        Submit
      </ButtonComponent>
    </form>
  );
};
export default TemplateFileForm;
