import { useForm } from "react-hook-form";
import {
  ECertificateSkemaDataEntities,
  ECertificateTemplateQueryEntities,
} from "../../../../domain/entities/order/EcertificateEntities";
import ButtonComponent from "../../Atom/Button/LoadingButton";
import TextInputFieldComponent from "../../Atom/InputField/TextInput";
import { useEffect } from "react";
import ReactSelectDropdownInputFieldComponent from "../../Atom/InputField/ReactSelectInput";
import { FieldEntities } from "../../../../domain/entities/worksheet/WorksheetFieldEntities";
import { CertificateSkemaCreateEntities } from "../../../../domain/entities/order/CertificateSkemaEntities";

/* eslint-disable @typescript-eslint/no-explicit-any */
interface EcertificateMappingProps {
  data: ECertificateSkemaDataEntities;
  onSubmit: any;
  loading: boolean;
  dataField: FieldEntities[];
  dataState?: ECertificateTemplateQueryEntities;
  menuId: number;
}

const EcertificateMappingForm: React.FC<EcertificateMappingProps> = ({
  data,
  onSubmit,
  loading,
  dataField,
  dataState,
  menuId,
}) => {
  const { handleSubmit, reset, control } =
    useForm<CertificateSkemaCreateEntities>({
      defaultValues: {
        name: dataState?.skema_data,
        en_pdf: dataState?.link_file_en,
        id_pdf: dataState?.link_file_id,
        lang: dataState?.lang,
        reviewerEmail: dataState?.reviewer_email,
        approverEmail: dataState?.approver_email,
        skemaDataId: dataState?.id_skema_data,
        kodeJasa: dataState?.kode_jasa,
        kodePortofolio: dataState?.kode_portofolio,
        kodeSubPortofolio: dataState?.kode_subportofolio,
        menuId: menuId,
        CertificateMappingValue: {
          create: data.data_key_value.map((item) => {
            return {
              keyValue: item.key_value,
              fieldId: undefined,
            };
          }),
        },
      },
    });

  useEffect(() => {
    if (data.data_key_value.length > 0) {
      reset({
        name: dataState?.skema_data,
        en_pdf: dataState?.link_file_en,
        id_pdf: dataState?.link_file_id,
        lang: dataState?.lang,
        reviewerEmail: dataState?.reviewer_email,
        approverEmail: dataState?.approver_email,
        skemaDataId: dataState?.id_skema_data,
        kodeJasa: dataState?.kode_jasa,
        kodePortofolio: dataState?.kode_portofolio,
        kodeSubPortofolio: dataState?.kode_subportofolio,
        menuId: menuId,
        CertificateMappingValue: {
          create: data.data_key_value.map((item) => {
            return {
              keyValue: item.key_value,
              fieldId: undefined,
            };
          }),
        },
      });
    } else {
      reset({
        name: dataState?.skema_data,
        en_pdf: dataState?.link_file_en,
        id_pdf: dataState?.link_file_id,
        lang: dataState?.lang,
        reviewerEmail: dataState?.reviewer_email,
        approverEmail: dataState?.approver_email,
        skemaDataId: dataState?.id_skema_data,
        kodeJasa: dataState?.kode_jasa,
        kodePortofolio: dataState?.kode_portofolio,
        kodeSubPortofolio: dataState?.kode_subportofolio,
        menuId: menuId,
        CertificateMappingValue: {
          create: [
            {
              keyValue: "",
              fieldId: undefined,
            },
          ],
        },
      });
    }
  }, [data]);

  const submitMapping = (finalData: any) => {
    onSubmit(finalData);
  };

  return (
    <div className="flex flex-col gap-5">
      <h5>Mapping Values E-Certificate </h5>
      <form
        onSubmit={handleSubmit(submitMapping)}
        className="flex flex-col gap-5"
      >
        <input
          type="text"
          name="kodeJasa"
          id=""
          value={dataState!.kode_jasa}
          hidden
        />
        <input
          type="text"
          name="name"
          id=""
          value={dataState!.kode_jasa}
          hidden
        />
        <input
          type="text"
          name="lang"
          id=""
          value={dataState!.kode_jasa}
          hidden
        />
        <input
          type="text"
          name="en_pdf"
          id=""
          value={dataState!.kode_jasa}
          hidden
        />
        <input
          type="text"
          name="id_pdf"
          id=""
          value={dataState!.kode_jasa}
          hidden
        />
        <input type="text" name="menuId" id="" value={menuId} hidden />
        <input
          type="text"
          name="approverEmail"
          id=""
          value={dataState!.approver_email}
          hidden
        />
        <input
          type="text"
          name="reviewerEmail"
          id=""
          value={dataState!.reviewer_email}
          hidden
        />

        <input
          type="text"
          name="kodeJasa"
          id=""
          value={dataState!.kode_jasa}
          hidden
        />
        <input
          type="text"
          name="kodePortofolio"
          id=""
          value={dataState!.kode_portofolio}
          hidden
        />
        <input
          type="text"
          name="kodeSubportofolio"
          id=""
          value={dataState!.kode_subportofolio}
          hidden
        />
        <input
          type="text"
          name="skemaDataId"
          id=""
          value={dataState!.id_skema_data}
          hidden
        />
        {data &&
          data.data_key_value.map((_result, index: number) => (
            <div
              className="flex flex-col lg:flex-row justify-center items-center gap-5"
              key={index}
            >
              <div className="w-full h-full">
                <TextInputFieldComponent
                  type="text"
                  name={`CertificateMappingValue.create.${index}.keyValue`}
                  control={control}
                  label="name"
                  isLabel={false}
                  placeholder="Masukkan Nama"
                  disabled={true}
                  rules={{ required: "Nama wajib" }} // Add validation rule
                />
              </div>
              <div className="w-full h-[50px]">
                <ReactSelectDropdownInputFieldComponent
                  control={control}
                  label="column"
                  name={`CertificateMappingValue.create.${index}.fieldId`}
                  data={dataField}
                  isLabel={false}
                  value="id"
                  column="column"
                />
              </div>
            </div>
          ))}

        <div className="w-full h-fit flex justify-end items-center">
          <div className="w-full max-w-[300px] mt-3 flex flex-col justify-center items-center">
            <ButtonComponent onClick={() => {}} loading={loading}>
              Submit
            </ButtonComponent>
          </div>
        </div>
      </form>
    </div>
  );
};
export default EcertificateMappingForm;
