/* eslint-disable @typescript-eslint/no-explicit-any */
import { SubmitHandler, useForm } from "react-hook-form";
import ButtonComponent from "../../Atom/Button/LoadingButton";
import {
  AssignCreateEntities,
  AssignEntities,
} from "../../../../domain/entities/auth/AssignEntities";
import { useEffect, useState } from "react";
import { UserHooks } from "../../../hooks/UserHooks";
import { SelectSearchInput } from "../../Atom/InputField/selectSearchInput";

interface AssignFormProps {
  onSubmit: (data: AssignCreateEntities) => void;
  loadingForm: boolean;
  dataDetail?: any;
  allData?: AssignEntities[];
  deleteAssign: (id: number) => void;
}

const AssignForm: React.FC<AssignFormProps> = ({
  onSubmit,
  loadingForm,
  dataDetail,
  deleteAssign,
  allData,
}) => {
  const { data, loading } = UserHooks();

  const [userId, setUserId] = useState<number>(0);

  const { handleSubmit } = useForm<AssignCreateEntities>();

  const onLogin: SubmitHandler<AssignCreateEntities> = (
    data: AssignCreateEntities
  ) => {
    data.orderJasaId = dataDetail?.id;
    data.userId = userId;
    onSubmit(data);
  };
  useEffect(() => {}, []);

  return (
    <form
      className="w-full flex flex-col gap-5"
      onSubmit={handleSubmit(onLogin)}
    >
      <div className="w-full h-full min-h-[400px] flex flex-col gap-5">
        <div className="flex items-center justify-center gap-3">
          <div className="flex w-full flex-col relative">
            <div className="flex justify-center items-center flex-row gap-5">
              <SelectSearchInput
                data={data}
                setData={setUserId}
                value={"id"}
                label={"name"}
                loading={loadingForm}
                detailData={0}
                title="Petugas"
              />
              <div className="w-50 mt-[30px]">
                <ButtonComponent onClick={() => {}} loading={loading}>
                  Add
                </ButtonComponent>
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap border-solid border-2 border-gray-200 rounded p-5 h-100">
          {allData &&
            allData.map((item: AssignEntities, index: number) => (
              <span
                key={index}
                id="badge-dismiss-red"
                className="inline-flex items-center px-2 py-1 me-2 text-sm font-medium text-gray-800 bg-gray-100 rounded dark:bg-red-900 dark:text-red-300"
              >
                {item.User.name}
                <button
                  type="button"
                  className="inline-flex items-center p-1  ms-2 text-sm text-gray-500 bg-transparent rounded-sm hover:bg-gray-200 hover:text-gray-900 "
                  data-dismiss-target="#badge-dismiss-red"
                  aria-label="Remove"
                  onClick={() => deleteAssign(item.id)}
                >
                  <svg
                    className="w-2 h-2"
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 14 14"
                  >
                    <path
                      stroke="currentColor"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6"
                    />
                  </svg>
                  <span className="sr-only">Remove badge</span>
                </button>
              </span>
            ))}
        </div>
      </div>
    </form>
  );
};
export default AssignForm;
