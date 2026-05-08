import { Controller, SubmitHandler, useForm } from "react-hook-form";
import ButtonComponent from "../../Atom/Button/LoadingButton";
import { CertificateSkemaEntities } from "../../../../domain/entities/order/CertificateSkemaEntities";
import { ECertificateCreateAllEntities } from "../../../../domain/entities/order/EcertificateEntities";
import TextInputFieldComponent from "../../Atom/InputField/TextInput";
import { OnSubmitEntities } from "../../../../domain/entities/worksheet/OnSubmitEntities";
import TextAreaFieldComponent from "../../Atom/InputField/TextAreaInput";
import { SelectSearchInput } from "../../Atom/InputField/selectSearchInput";
import { WorkflowHooks } from "../../../hooks/Ecertificate/WorkflowHooks";
interface CertificateFormProps {
  onSubmit: (data: ECertificateCreateAllEntities, onSubmitId: number) => void;
  loading: boolean;
  data: CertificateSkemaEntities;
  dataState: OnSubmitEntities;
  drafter?: string;
  workflowType?: number;
}

const CertificateForm: React.FC<CertificateFormProps> = ({
  onSubmit,
  loading,
  data,
  dataState,
  drafter,
  workflowType,
}) => {
  const { data: dataWofklow, loading: loadingWorkflow } = WorkflowHooks();

  const { handleSubmit, control } = useForm<ECertificateCreateAllEntities>({
    defaultValues: {
      lang: data.lang,
      no_order: dataState.noOrder,
      approver_email: data.approverEmail,
      drafter_email: drafter,
      reviewer_email: data.reviewerEmail,
      customer: dataState.Order?.customerName,
      customer_email: "",
      customer_alamat: dataState.Order?.location,
      metode: "0",
      status_sub_template: 0,
      id_sub_template: "",
      id_skema_data: data.skemaDataId,
      kode_pendukung: dataState.documentName,
      value: [],
      key_value: [],
      status_integrasi: 2,
      id_integrasi: dataState.id,
      aplikasi_integrasi: "einspection",
    },
  });

  const onSubmitCertificate: SubmitHandler<ECertificateCreateAllEntities> = (
    data: ECertificateCreateAllEntities
  ) => {
    console.log(data);
    onSubmit(data, dataState.id);
  };

  const dataMetodeList = [
    {
      value: "0",
      label: "Digital",
    },
    {
      value: "1",
      label: "Fisik",
    },
  ];
  const dataLang = [
    {
      value: "id",
      label: "Indonesia",
    },
    {
      value: "en",
      label: "English",
    },
  ];

  return (
    <div className="w-full flex items-center justify-center">
      <form
        className="flex flex-col items-center justify-center gap-5 w-full"
        onSubmit={handleSubmit(onSubmitCertificate)}
      >
        {workflowType === 2 && (
          <Controller
            name="id_workflow"
            control={control}
            defaultValue={0}
            render={({ field }) => (
              <SelectSearchInput
                data={dataWofklow}
                detailData={field.value}
                setData={field.onChange}
                value="id_workflow"
                label="nama_workflow"
                loading={loadingWorkflow}
                title="Workflow"
              />
            )}
          />
        )}
        <p className="text-left">Pengisian Data Certificate</p>

        <Controller
          name="lang"
          control={control}
          // defaultValue={dataMetodeList[1].value}
          render={({ field }) => (
            <SelectSearchInput
              data={dataLang}
              detailData={field.value}
              setData={field.onChange}
              value="value"
              label="label"
              title="Bahasa"
            />
          )}
        />
        <Controller
          name="metode"
          control={control}
          defaultValue={dataMetodeList[1].value}
          render={({ field }) => (
            <SelectSearchInput
              data={dataMetodeList}
              detailData={field.value}
              setData={field.onChange}
              value="value"
              label="label"
              title="Metode"
            />
          )}
        />
        <TextInputFieldComponent
          type="text"
          name="no_order"
          control={control}
          label="No Order"
          isHidden={true}
          placeholder="Nomor Order"
          rules={{ required: "Nomor Order wWajib" }}
        />
        <TextInputFieldComponent
          type="text"
          name="customer"
          control={control}
          label="Customer"
          placeholder="Masukkan Customer"
          rules={{ required: "Customer wajib" }}
        />
        <TextAreaFieldComponent
          type="text"
          name="customer_alamat"
          control={control}
          label="Customer Alamat"
          placeholder="Masukkan Customer Alamat"
          rules={{ required: "Custmer Alamat wajib" }}
        />
        <TextAreaFieldComponent
          name={`customer_email`}
          control={control}
          label="Email Penerima Sertifikat"
          placeholder="Masukkan Email Penerima Sertifikat"
          rules={{ required: "Email Customer Wajib" }}
          guide={`Beri tanda " ; " sebagai penghubung apabila email lebih dari 1 ,
            \n Contoh : a@email.com;b@email.com Pastikan tidak memberi tanda '-', '.', spasi, atau spesial karakter lainnya pada awal email seperti "-a@email.co.id", hal ini dapat menyebabkan email tidak terkirim`}
        />
        <div className="w-full mt-3 flex flex-col justify-center items-center">
          <ButtonComponent onClick={() => {}} loading={loading}>
            Submit
          </ButtonComponent>
        </div>
        <div className="w-full overflow-x-auto ">
          <h5 className="mt-5 mb-5">Mapping E-Certificate</h5>
          <div className="w-full flex flex-col gap-5 ">
            {data.CertificateMappingValue &&
              data.CertificateMappingValue.map((result, index: number) => {
                {
                  return dataState.FieldValues.map((dataValue) =>
                    result.fieldId == dataValue.fieldId ? (
                      <div
                        className="min-w-[500px] w-full flex flex-row justify-center items-center gap-5 "
                        key={index}
                      >
                        <div className="flex-1 h-full">
                          {/* {index == 0 ? <h5>Column E-Certificate</h5> : ""} */}
                          <TextInputFieldComponent
                            type="text"
                            name={`key_value.${index}`}
                            control={control}
                            label="value"
                            defaultValue={result.keyValue}
                            isLabel={false}
                            placeholder="Masukkan Value"
                            disabled={true}
                            rules={{ required: "Nama wajib" }}
                          />
                        </div>
                        {/* <div className="w-full h-full">
                          {index == 0 ? <h5>Column farewell</h5> : ""}
                          <TextInputFieldComponent
                            type="text"
                            name={`column.${index}`}
                            control={control}
                            label="value"
                            defaultValue={dataValue.Field.column}
                            isLabel={false}
                            placeholder="Masukkan Value"
                            disabled={true}
                            isHidden={true}
                            rules={{ required: "Nama wajib" }}
                          />
                        </div> */}
                        <div className="flex-1 h-full">
                          {/* {index == 0 ? <h5>Value</h5> : ""} */}
                          {dataValue.Field.TypeField.name.toLocaleLowerCase() ==
                          "dropdown" ? (
                            <TextInputFieldComponent
                              type="text"
                              name={`value.${index}`}
                              control={control}
                              label="value"
                              defaultValue={dataValue.FieldDropdown.name}
                              isLabel={false}
                              placeholder="Masukkan Value"
                              disabled={true}
                              rules={{ required: "Value wajib" }}
                            />
                          ) : (
                            <TextInputFieldComponent
                              type="text"
                              name={`value.${index}`}
                              control={control}
                              label="value"
                              defaultValue={dataValue.value}
                              isLabel={false}
                              placeholder="Masukkan Value"
                              disabled={true}
                              rules={{ required: "Data Value wajib" }}
                            />
                          )}
                        </div>
                      </div>
                    ) : (
                      ""
                    )
                  );
                }
              })}
          </div>
        </div>
        <TextInputFieldComponent
          type="text"
          name="status_sub_template"
          control={control}
          label="Status Sub Template"
          placeholder="Status Sub Template "
          isHidden={true}
          rules={{ required: "Status sub template Wajib" }}
        />
        <TextInputFieldComponent
          type="text"
          name="kode_pendukung"
          control={control}
          label="Kode Pendukung"
          placeholder="Masukkan Kode Pendukung"
          isHidden={true}
          rules={{ required: "kode pendukung wajib" }}
        />
        <TextInputFieldComponent
          type="text"
          name="drafter_email"
          control={control}
          label="Drafter Email"
          placeholder="Masukkan Drafter Email"
          isHidden={true}
          rules={{ required: "Drafter wajib" }}
        />
        <TextInputFieldComponent
          type="text"
          name="reviewer_email"
          control={control}
          label="Reviwer Email"
          placeholder="Masukkan Reviewer Email"
          isHidden={true}
          rules={{ required: "Reviwer Email wajib" }}
        />
        <TextInputFieldComponent
          type="text"
          name="approver_email"
          control={control}
          label="Approver Email"
          placeholder="Masukkan Approver Email"
          isHidden={true}
          rules={{ required: "Approver Email Wajib" }}
        />
        <TextInputFieldComponent
          type="text"
          name="kode_pendukung"
          control={control}
          label="Kode Pendukung"
          placeholder="Masukkan kode pendukung"
          isHidden={true}
          rules={{ required: "Kode Pendukung wajib" }}
        />
        <TextInputFieldComponent
          type="text"
          name="id_skema_data"
          control={control}
          label="Id Skema Data"
          isHidden={true}
          placeholder="Masukkan Id Skema Data"
          rules={{ required: "Skema data wajib" }}
        />
        <TextInputFieldComponent
          type="text"
          name="id_skema_data"
          control={control}
          label="Id Skema Data"
          isHidden={true}
          placeholder="Masukkan Id Skema Data"
          rules={{ required: "Skema data wajib" }}
        />
        <TextInputFieldComponent
          type="text"
          name="status_integrasi"
          control={control}
          label="Status Integrasi"
          isHidden={true}
          placeholder="Masukkan Status Integrasi"
          rules={{ required: "metode wajib" }}
        />
        <TextInputFieldComponent
          type="text"
          name="id_integrasi"
          control={control}
          label="Status Integrasi"
          isHidden={true}
          placeholder="Masukkan Status Integrasi"
          rules={{ required: "metode wajib" }}
        />
        <TextInputFieldComponent
          type="text"
          name="aplikasi_integrasi"
          control={control}
          label="Status Integrasi"
          isHidden={true}
          placeholder="Masukkan Status Integrasi"
          rules={{ required: "metode wajib" }}
        />
      </form>
    </div>
  );
};
export default CertificateForm;
