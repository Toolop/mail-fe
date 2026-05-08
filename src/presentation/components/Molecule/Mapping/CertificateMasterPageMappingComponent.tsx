import { MdDelete, MdEdit } from "react-icons/md";
import { CertificateSkemaEntities } from "../../../../domain/entities/order/CertificateSkemaEntities";
import PdfViewComponent from "../../Atom/View/PdfViewComponent";
import TextInputFieldComponent from "../../Atom/InputField/TextInput";
import Accordion from "../../Atom/Accordion/accordion";
import { useForm } from "react-hook-form";
import ModalDeleteComponent from "../../Atom/Modal/ModalDeleteComponent";
import { CertificateSkemaHooks } from "../../../hooks/CertificateSkemaHooks";
import { useState } from "react";
import NoDataCloudComponent from "../../Atom/NullData/NoDataCloud";
import LoadingTruckComponent from "../../Atom/NullData/LoadingTruckComponent";

interface props {
  menuId: number;
}

export const CertificateMasterPageMappingComponent: React.FC<props> = ({
  menuId,
}) => {
  const { control } = useForm();
  const {
    deleteModal,
    deleteModalOpenDataCertificateSkema,
    deleteData,
    setDeleteModal,
    dataCertificateSkema,
    loadingDataCertificateSkema,
  } = CertificateSkemaHooks(0, menuId);
  const [detailData, setDetailData] = useState<CertificateSkemaEntities>();
  const renderHeader = (
    data: CertificateSkemaEntities,
    _isOpen: boolean, // This should be a boolean indicating if the accordion is open
    onEdit: (item: CertificateSkemaEntities) => void, // Function to handle the edit action
    onDelete: (item: CertificateSkemaEntities) => void
  ) => (
    <div className=" w-full flex flex-col lg:flex-row justify-between ">
      <div className="flex flex-col lg:flex-row pt-5 pb-5">
        <div className="flex flex-col gap-2">
          <p className="">Nama Certificate : {data.name}</p>
          <div className="flex flex-col md:flex-row">
            <p className="bg-blue-100 text-blue-800 text-sm font-medium me-2 px-2.5 py-0.5 rounded dark:bg-blue-900 dark:text-blue-300">
              Approver: {data.approverEmail}
            </p>
            <p className="bg-red-100 text-red-800 text-sm font-medium me-2 px-2.5 py-0.5 rounded dark:bg-red-900 dark:text-red-300">
              Reviewer: {data.reviewerEmail}
            </p>
          </div>
        </div>
      </div>
      <div className="flex mr-5 justify-center items-center gap-2">
        <p className="bg-green-100 text-green-800 w-fit h-fit text-sm font-medium me-2 px-2.5 py-0.5 rounded dark:bg-green-900 dark:text-green-300">
          {data.kodeJasa}
        </p>
        <button
          className="text-sm hidden justify-center items-center bg-blue-400 hover:bg-blue-500 text-white px-2 py-1 rounded"
          onClick={(e) => {
            e.stopPropagation(); // Prevent the accordion from toggling
            onEdit(data);
          }}
        >
          <MdEdit className="w-full  mr-2" />
          Edit
        </button>

        <button
          className="text-sm flex justify-center items-center bg-red-400 hover:bg-red-500 text-white px-2 py-1 rounded"
          onClick={(e) => {
            e.stopPropagation(); // Prevent the accordion from toggling
            onDelete(data);
          }}
        >
          <MdDelete className="w-full mr-2" />
          Delete
        </button>
      </div>
    </div>
  );

  const renderContent = (data: CertificateSkemaEntities) => (
    <div className="w-full">
      <div className="flex flex-col lg:flex-row mb-5 justify-between gap-10 ">
        <div className="flex flex-col w-full">
          <div className="w-full">
            <p>Bahasa Indonesia</p>
          </div>
          <div className="w-full h-[400px]">
            <PdfViewComponent data={data.id_pdf} />
          </div>
        </div>

        <div className="flex flex-col w-full">
          <div className="w-full">
            <p>Bahasa Inggris</p>
          </div>
          <div className="w-full h-[400px]">
            <PdfViewComponent data={data.en_pdf} />
          </div>
        </div>
      </div>
      <div className="w-fit lg:w-full flex flex-col gap-3">
        {data.CertificateMappingValue &&
          data.CertificateMappingValue.map((result, index: number) => (
            <div
              className="flex flex-row justify-center items-center gap-5"
              key={index}
            >
              <div className="w-full h-full">
                {index === 0 && <h5 className="mb-2">Column E-Certificate</h5>}
                <TextInputFieldComponent
                  type="text"
                  name={`key_value.${index}`}
                  label="value"
                  control={control}
                  defaultValue={result.keyValue}
                  isLabel={false}
                  placeholder="Masukkan Value"
                  disabled={true}
                  rules={{ required: "Nama wajib" }}
                />
              </div>

              <div className="w-full h-full">
                {index === 0 && <h5 className="mb-2">Column farewell</h5>}
                <TextInputFieldComponent
                  type="text"
                  name={`value.${index}`}
                  label="value"
                  control={control}
                  defaultValue={result.Field && result.Field?.column}
                  isLabel={false}
                  placeholder="Masukkan Value"
                  disabled={true}
                  rules={{ required: "Nama wajib" }}
                />
              </div>
            </div>
          ))}
      </div>
    </div>
  );

  return (
    <div className="w-full h-full">
      {loadingDataCertificateSkema ? (
        <LoadingTruckComponent />
      ) : dataCertificateSkema.length == 0 ? (
        <NoDataCloudComponent title="No List Data Certificate" />
      ) : (
        <Accordion
          items={dataCertificateSkema}
          renderHeader={renderHeader}
          onEdit={(data: CertificateSkemaEntities) => {
            alert(data);
          }}
          onDelete={(data: CertificateSkemaEntities) => {
            setDetailData(data);
            setDeleteModal(true);
          }}
          renderContent={renderContent}
        />
      )}

      {detailData && (
        <ModalDeleteComponent
          isOpen={deleteModalOpenDataCertificateSkema}
          onClose={deleteModal}
          title={"Delete Data Certificate Master"}
          data={detailData}
          submit={deleteData}
        >
          test
        </ModalDeleteComponent>
      )}
    </div>
  );
};
