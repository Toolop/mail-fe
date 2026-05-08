/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import ReadOnlyFieldComponent from "../../Atom/View/ReadOnlyFieldComponent";
import { SelectInput } from "../../Atom/InputField/SelectInput";
import { SupervisionMonthsList } from "../../../../domain/entities/supervision/SupervisionEntities";
import { UserEntities } from "../../../../domain/entities/user/UserEntities";
import { UserHooks } from "../../../hooks/UserHooks";
import AutoCompleteMultipleComponent from "../../Atom/InputField/AutocompleteMultiple";
import { ScheduleYearlyCreateUpdateEntities, ScheduleYearlyEntities } from "../../../../domain/entities/supervision/ScheduleYearlyEntities";
import { SubmitHandler, useFieldArray, useForm } from "react-hook-form";
import ReactSelectDropdownInputFieldComponent from "../../Atom/InputField/ReactSelectInput";
import { JasaHooks } from "../../../hooks/MasterData/JasaHooks";
import ButtonComponent from "../../Atom/Button/LoadingButton";
import { IoAddOutline } from "react-icons/io5";
import { MdDelete } from "react-icons/md";
import TextAreaFieldComponent from "../../Atom/InputField/TextAreaInput";
import { useSelector } from "react-redux";
import { ScheduleYearlyHeaderEntities } from "../../../../domain/entities/supervision/ScheduleYearlyHeaderEntities";
import { ScheduleYearlyAssignmentEntities } from "../../../../domain/entities/supervision/ScheduleYearlyAssignmentEntities";

interface ScheduleYearlyFormProps {
  onSubmit: (
    unitId: number, unitName: string,
    year: number,
    data: ScheduleYearlyCreateUpdateEntities[]
  ) => void;
  data: ScheduleYearlyHeaderEntities | undefined;
  dataLoading: boolean;
  submitLoading: boolean;
  yearsList: any;
}

const ScheduleYearlyForm: React.FC<ScheduleYearlyFormProps> = ({
  onSubmit,
  data,
  dataLoading,
  submitLoading,
  yearsList,
}) => {
  const auth = useSelector((state: any) => state.authReducer.auth);
  const [year, setYear] = useState(data ? data.year : new Date().getFullYear());
  const [selectedEmployees, setSelectedEmployees] = useState<UserEntities[][]>([]);
  const [loading, setLoading] = useState(dataLoading || submitLoading);
  const [unitId, setUnitId] = useState(data ? data.unitId : auth.unitId);
  const [unitName, setUnitName] = useState(data ? data.unitName : auth.unitKerja);

  useEffect(() => {
    const loading = data ? (dataLoading || submitLoading) : submitLoading;
    setLoading(loading);
  }, [dataLoading, submitLoading]);

  const { handleSubmit, control, reset } = useForm<{
    data: ScheduleYearlyCreateUpdateEntities[];
  }>({
    defaultValues: {
      data: [
        {
          jasaCode: "",
          month: 0,
          note: "",
        },
      ],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "data",
  });

  const onFormSubmit: SubmitHandler<{
    data: ScheduleYearlyCreateUpdateEntities[];
  }> = (formData) => {
    formData.data.forEach((item, index) => {
      item.userIds = selectedEmployees[index].map((employee) => employee.id);
    })
    onSubmit(unitId, unitName, year, formData.data);
    setSelectedEmployees([]);
  };

  const { data: employees, loading: employeesLoading } = UserHooks();
  const { dataJasa } = JasaHooks();

  const handleEmployeesChange = (
    selectedOptions: UserEntities[],
    index: number
  ) => {
    const updatedSelectedEmployees = [...selectedEmployees];
    updatedSelectedEmployees[index] = selectedOptions;
    setSelectedEmployees(updatedSelectedEmployees);
  };

  useEffect(() => {
    if (data) {
      setUnitId(data.unitId);
      setUnitName(data.unitName);
      setYear(data.year);

      if (data.ScheduleGeneral.length > 0) {
        setSelectedEmployees(
          data.ScheduleGeneral.map((schedule: ScheduleYearlyEntities) =>
            schedule.ScheduleGeneralAssignment.map((assignment: ScheduleYearlyAssignmentEntities) =>
              assignment.User
            )
          )
        );
      }
    }
  }, [data])

  useEffect(() => {
    if (data && data.ScheduleGeneral.length > 0) {
      reset({
        data: data.ScheduleGeneral.map((item: any) => ({
          jasaCode: item.jasaCode,
          month: item.month,
          note: item.note,
        })),
      });
    } else {
      reset({
        data: [
          {
            jasaCode: "",
            month: 0,
            note: "",
          },
        ],
      });
    }
  }, [data, reset]);

  return (
    <div className="w-full h-full">
      <form
        className="w-full flex flex-col items-start align-center h-full"
        onSubmit={handleSubmit(onFormSubmit)}
      >
        <div className="flex flex-col items-between justify-bewteen w-full h-full border p-5 gap-3">
          <ReadOnlyFieldComponent
            label="Unit Kerja"
            placeholder="Unit Kerja"
            value={unitName}
          />

          <div className="mb-2">
            {data ?
              <ReadOnlyFieldComponent
                label="Tahun"
                placeholder="Tahun"
                value={data.year}
              />
              :
              <SelectInput
                data={yearsList}
                detailData={year}
                setData={setYear}
                keyInput={"year"}
                column={"year"}
                title="Tahun"
              />
            }
          </div>

          <div className="flex flex-col items-between justify-bewteen w-full h-full border p-5 gap-5">
            {fields.map((_, index) => {
              return (
                <div className="flex flex-row flex-wrap gap-5" key={index}>
                  <ReactSelectDropdownInputFieldComponent
                    control={control}
                    label="Portofolio Jasa"
                    name={`data.${index}.jasaCode`}
                    data={dataJasa}
                    value="ATTRIBUTE3"
                    column="ATTRIBUTE3"
                    widthfull={false}
                  />

                  <ReactSelectDropdownInputFieldComponent
                    control={control}
                    label="Bulan"
                    name={`data.${index}.month`}
                    data={SupervisionMonthsList}
                    value="month"
                    column="name"
                    widthfull={false}
                  />

                  <AutoCompleteMultipleComponent
                    listData={employees}
                    title="Pelaksana"
                    keyInput={"id"}
                    label={"name"}
                    loading={employeesLoading}
                    onChange={(updatedRow) => {
                      handleEmployeesChange(updatedRow, index)
                    }}
                    selectedOptions={selectedEmployees[index] ?? []}
                    widthfull={false}
                    flexDirection="col"
                  />

                  <TextAreaFieldComponent
                    name={`data.${index}.note`}
                    control={control}
                    label="Keterangan"
                    placeholder="Keterangan"
                    rules={{
                      required: false,
                    }}
                    widthfull={false}
                  />

                  <div className="mt-[30px] w-50">
                    <ButtonComponent
                      onClick={() => {
                        if (fields.length > 1) {
                          remove(index);
                          setSelectedEmployees((prev) =>
                            prev.filter((_, idx) => idx !== index)
                          );
                        }
                      }}
                      loading={loading}
                      variant="danger"
                      onSubmit={false}
                    >
                      <MdDelete />
                    </ButtonComponent>
                  </div>
                  <div
                    className={`mt-[30px] w-50 ${
                      index == fields.length - 1 ? "" : "invisible"
                    }`}
                  >
                    <ButtonComponent
                      onClick={() => {
                        append({
                          jasaCode: "",
                          month: 0,
                          note: "",
                        });
                      }}
                      loading={loading}
                      onSubmit={false}
                    >
                      <div className="flex items-center justify-center gap-2">
                        <IoAddOutline />
                      </div>
                    </ButtonComponent>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <div className="w-full mt-3 flex flex-col justify-center items-center">
          <ButtonComponent onClick={() => {}} loading={loading}>
            Submit
          </ButtonComponent>
        </div>
      </form>
    </div>
  );
};

export default ScheduleYearlyForm;
