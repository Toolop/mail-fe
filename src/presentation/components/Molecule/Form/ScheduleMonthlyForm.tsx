import { SubmitHandler, useForm } from "react-hook-form";
import ButtonComponent from "../../Atom/Button/LoadingButton";
import TextInputFieldComponent from "../../Atom/InputField/TextInput";
import { useEffect, useState } from "react";
import { SelectSearchInput } from "../../Atom/InputField/selectSearchInput";
import { UserHooks } from "../../../hooks/UserHooks";
import { OrderHooks } from "../../../hooks/OrderHooks";
import { ScheduleMonthlyCreateEntities, ScheduleMonthlyEntities } from "../../../../domain/entities/supervision/ScheduleMonthlyEntities";
import ReadOnlyFieldComponent from "../../Atom/View/ReadOnlyFieldComponent";
import MonthYearPickerComponent from "../../Atom/InputField/MonthYearPicker";
import AutoCompleteMultipleComponent from "../../Atom/InputField/AutocompleteMultiple";
import { UserEntities } from "../../../../domain/entities/user/UserEntities";
import { useSelector } from "react-redux";

interface RegisterFormProps {
  onSubmit: (data: ScheduleMonthlyCreateEntities) => void;
  loading: boolean;
  data?: ScheduleMonthlyEntities;
}

const ScheduleMonthlyForm: React.FC<RegisterFormProps> = ({ onSubmit, loading, data }) => {
  const auth = useSelector((state: any) => state.authReducer.auth);
  const [orderId, setOrderId] = useState(data?.OrderJasa?.Order?.id);
  const [customerName, setCustomerName] = useState(data?.OrderJasa?.Order?.customerName);
  const [location, setLocation] = useState(data?.OrderJasa?.Order?.location);
  const [portofolios, setPortofolios] = useState(data?.OrderJasa?.Order?.OrderJasa ?? []);
  const [disablePortofolioInput, setDisablePortofolioInput] = useState(data?.OrderJasa?.Order?.OrderJasa == null);
  const [orderJasaId, setOrderJasaId] = useState(data?.OrderJasa?.id);
  const [selectedEmployees, setSelectedEmployees] = useState<UserEntities[]>(data?.ScheduleDetailAssignment?.map((employee) => employee.User) ?? []);
  const unitId = data ? data.unitId : auth.unitId;
  const unitName = data ? data.unitName : auth.unitKerja;

  const { data: employees, loading: employeesLoading } = UserHooks();
  const { data: orders, loading: ordersLoading } = OrderHooks();
  const { handleSubmit, control, setValue } = useForm<ScheduleMonthlyCreateEntities>({
    defaultValues: {
      orderJasaId: data?.OrderJasa?.id,
      unitId: data?.unitId,
      unitName: data?.unitName,
      month: data?.month,
      year: data?.year,
    },
  });

  const onFormSubmit: SubmitHandler<ScheduleMonthlyCreateEntities> = (
    data: ScheduleMonthlyCreateEntities
  ) => {
    data.orderJasaId = orderJasaId ?? 0;
    data.userIds = selectedEmployees.map((employee) => employee.id);
    data.unitId = parseInt(unitId);
    data.unitName = unitName;
    onSubmit(data);
  };

  useEffect(() => {
    if (!orderId && !ordersLoading) {
      setDisablePortofolioInput(true)
      return
    }

    const order = orders?.find((order) => order.id === orderId);
    setCustomerName(order?.customerName);
    setLocation(order?.location);
    setPortofolios(order?.OrderJasa ?? []);
    if (order) setDisablePortofolioInput(false)
  }, [orderId, ordersLoading]);

  return (
    <form
      className="w-full flex flex-col gap-5"
      onSubmit={handleSubmit(onFormSubmit)}
    >
      <SelectSearchInput
        data={orders}
        detailData={orderId}
        setData={setOrderId}
        loading={ordersLoading}
        label={"noOrder"}
        value={"id"}
        name="No Order"
        title="No Order"
      />

      <ReadOnlyFieldComponent
        label="Nama Pelanggan"
        placeholder="Nama Pelanggan"
        value={customerName}
      />

      <ReadOnlyFieldComponent
        label="Lokasi"
        placeholder="Lokasi"
        value={location}
      />

      <SelectSearchInput
        data={portofolios}
        detailData={orderJasaId}
        setData={setOrderJasaId}
        loading={loading}
        label={"jasa"}
        value={"id"}
        name="Kode Portofolio"
        title="Kode Portofolio"
        disabled={disablePortofolioInput}
        disabledText="Pilih No Order terlebih dahulu"
      />

      <ReadOnlyFieldComponent
        label="Unit Kerja"
        placeholder="Unit Kerja"
        value={unitName}
      />

      <MonthYearPickerComponent
        control={control}
        setValue={setValue}
        monthName="month"
        yearName="year"
        label="Pilih Bulan dan Tahun"
        defaultDate={new Date()}
        placeholder="MM/YYYY"
        width="full"
      />

      <TextInputFieldComponent
        type="text"
        name="activity"
        control={control}
        label="Kegiatan"
        placeholder="Masukkan kegiatan"
        defaultValue={data?.activity}
        rules={{
          required: "Kegiatan wajib",
          // maxLength: {
          //     value: 50, // Set maximum length
          //     message: "Kegiatan tidak boleh lebih panjang dari 50 karakter", // Custom error message
          // },
        }} // Add validation rule
      />

      <AutoCompleteMultipleComponent
        listData={employees}
        title="Pelaksana"
        keyInput={"id"}
        label={"name"}
        loading={employeesLoading}
        setSelectedOptions={setSelectedEmployees}
        selectedOptions={selectedEmployees}
      />

      <TextInputFieldComponent
        type="text"
        name="note"
        control={control}
        label="Keterangan"
        placeholder="Masukkan keterangan"
        defaultValue={data?.note}
      // rules={{
      //     maxLength: {
      //         value: 1000, // Set maximum length
      //         message: "Keterangan tidak boleh lebih panjang dari 1000 karakter", // Custom error message
      //     },
      // }} // Add validation rule
      />

      <div className="w-full mt-3 flex flex-col justify-center items-center">
        <ButtonComponent onClick={() => { }} loading={loading}>
          Submit
        </ButtonComponent>
      </div>
    </form>
  );
};
export default ScheduleMonthlyForm;
