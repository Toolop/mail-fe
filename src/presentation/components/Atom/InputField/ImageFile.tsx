import React, { ChangeEvent } from "react";

interface ImageUploadProps {
  selectedFile?: string | File | null;
  imagePreview: string | null;
  handleFileChange: (event: ChangeEvent<HTMLInputElement>) => void;
  title?: string;
  id?: string;
  useInput: boolean;
}

const ImageUpload: React.FC<ImageUploadProps> = ({
  selectedFile,
  imagePreview,
  handleFileChange,
  title,
  id,
  useInput = true,
}) => {
  return (
    <div className="w-full mx-auto bg-white dark:bg-darksurface1 rounded-lg  overflow-hidden items-center">
      {title && (
        <label className="block text-text-light dark:text-text-dark text-sm font-bold mb-2">
          {title}
        </label>
      )}
      <div className="px-4 py-6">
        <div
          id="image-preview"
          className={`max-w-sm p-6 mb-4 ${
            imagePreview
              ? ""
              : "bg-gray-100 dark:bg-darksurface2 border-dashed border-2 border-gray-400 dark:border-gray-200"
          } rounded-lg items-center mx-auto text-center cursor-pointer`}
          onClick={() => document.getElementById(id || "upload")?.click()}
        >
          {imagePreview ? (
            <img
              src={imagePreview}
              className="max-h-48 rounded-lg mx-auto"
              alt="Image preview"
            />
          ) : (
            <>
              {useInput && (
                <input
                  id={id || "upload"}
                  type="file"
                  className="hidden"
                  accept="image/*"
                  onChange={handleFileChange}
                />
              )}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
                className="w-8 h-8 text-gray-700 dark:text-text-dark mx-auto mb-4"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5"
                />
              </svg>
              <h5 className="mb-2 text-xl font-bold tracking-tight text-gray-700 dark:text-text-dark">
                Upload picture
              </h5>
              <p className="font-normal text-sm text-gray-400 dark:text-gray-400 md:px-6">
                Choose photo size should be less than{" "}
                <b className="text-gray-600 dark:text-gray-300">2mb</b>
              </p>
              <p className="font-normal text-sm text-gray-400 dark:text-gray-400 md:px-6">
                and should be in{" "}
                <b className="text-gray-600 dark:text-gray-300">
                  JPG, PNG, or GIF
                </b>{" "}
                format.
              </p>
              <span
                id="filename"
                className="text-gray-500 dark:text-gray-200 bg-gray-200 dark:bg-darksurface1 z-50"
              >
                {selectedFile instanceof File
                  ? selectedFile.name
                  : selectedFile}
              </span>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ImageUpload;
