import { SubmitHandler, useForm } from "react-hook-form";
import ButtonComponent from "../../Atom/Button/LoadingButton";
import {
  OrderCreateEntities,
  OrderEntities,
  OrderERPEntities,
} from "../../../../domain/entities/order/OrderEntities";
import { useEffect, useState } from "react";
import TextInputFieldComponent from "../../Atom/InputField/TextInput";
import { JasaHooks } from "../../../hooks/MasterData/JasaHooks";
import AutoCompleteMultipleComponent from "../../Atom/InputField/AutocompleteMultiple";
import { JasaEntitiesDetail } from "../../../../domain/entities/master/JasaEntities";
import { OrderJasaCreateEntities } from "../../../../domain/entities/order/OrderJasaEntities";
import { OrderHooks } from "../../../hooks/OrderHooks";

interface RegisterFormProps {
  onSubmit: (data: OrderCreateEntities) => void;
  loading: boolean;
  data?: OrderEntities | null;
}

const OrderForm: React.FC<RegisterFormProps> = ({
  onSubmit,
  loading,
  data,
}) => {
  const { dataJasa, loadingJasa } = JasaHooks();
  const [jasa, setSelectedJasa] = useState<JasaEntitiesDetail[]>([]);
  const [noOrder, setNoOrder] = useState(""); // State for noOrder

  const { getDataERPOrderDetail, loadingOrderERP } = OrderHooks();

  const { handleSubmit, control, setValue } = useForm<OrderCreateEntities>();
  const [dataErp, setDataERP] = useState<OrderERPEntities[]>();

  const onLogin: SubmitHandler<OrderCreateEntities> = async (
    data: OrderCreateEntities
  ) => {
    const final: OrderJasaCreateEntities[] = jasa.map(
      (item: JasaEntitiesDetail) => {
        return {
          jasa: item.ATTRIBUTE3,
        };
      }
    );
    data.noOrder = noOrder;
    data.OrderJasa = { create: final };
    onSubmit(data);
  };

  useEffect(() => {
    if (data) {
      setValue("noOrder", data?.noOrder);
      setValue("customerNumber", data?.customerNumber);
      setValue("customerName", data?.customerName);
      setValue("cabang", data?.cabang);
      setValue("location", data?.location);
    } else {
      setValue("customerNumber", "");
      setValue("customerName", "");
      setValue("cabang", "");
      setValue("location", "");
      setSelectedJasa([]);
    }
    if (dataErp) {
      setValue("customerNumber", dataErp[0]?.CUSTOMER_NUMBER);
      setValue("customerName", dataErp[0]?.CUSTOMER);
      setValue("cabang", dataErp[0]?.OPERATING_UNIT);
      setValue("location", dataErp[0]?.ALAMAT);
      dataErp.map((item: OrderERPEntities) => {
        setSelectedJasa((prev) => [...prev, { ATTRIBUTE3: item.KODE_JASA }]);
      });
    }
  }, [dataErp]);

  return (
    <form
      className="w-full flex flex-col gap-5"
      onSubmit={handleSubmit(onLogin)}
    >
      <div className="w-full flex flex-col gap-5 ">
        {/* <input type="text" name="noOrder" id="" /> */}
        <TextInputFieldComponent
          type="noOrder"
          name="noOrder"
          control={control}
          label="Nomor Order"
          placeholder="Masukkan Nomor Order"
          loading={loadingOrderERP}
          onChange={(e) => {
            if (e && e.target.value.length >= 14) {
              getDataERPOrderDetail(e.target.value).then((result) => {
                setDataERP(result);
                setNoOrder(e.target.value);
              });
            } else {
              setDataERP(undefined);
            }
          }}
        />

        <TextInputFieldComponent
          type="customerNumber"
          name="customerNumber"
          control={control}
          label="Customer Number"
          placeholder="Masukkan Customer Number"
          disabled={true}
          rules={{ required: "Nomor Order wajib" }} // Add validation rule
        />

        <TextInputFieldComponent
          type="customerName"
          name="customerName"
          control={control}
          label="Nama Customer"
          placeholder="Masukkan Nama customer"
          disabled={true}
          rules={{ required: "Nama Customer wajib" }} // Add validation rule
        />

        <TextInputFieldComponent
          type="location"
          name="location"
          control={control}
          label="Location"
          placeholder="Masukkan location"
          disabled={true}
          rules={{ required: "Location wajib" }} // Add validation rule
        />
        <TextInputFieldComponent
          type="cabang"
          name="cabang"
          control={control}
          label="Cabang"
          disabled={true}
          placeholder="Masukkan cabang"
          rules={{ required: "Cabang wajib" }} // Add validation rule
        />
        <AutoCompleteMultipleComponent
          listData={dataJasa}
          title="Jasa"
          keyInput={"ATTRIBUTE3"}
          label={"ATTRIBUTE3"}
          label2={"DESCRIPTION"}
          loading={loadingJasa}
          setSelectedOptions={setSelectedJasa}
          selectedOptions={jasa}
        />
      </div>

      <div className="w-full mt-3 flex flex-col justify-center items-center">
        <ButtonComponent onClick={() => {}} loading={loading}>
          Submit
        </ButtonComponent>
      </div>
    </form>
  );
};
export default OrderForm;
