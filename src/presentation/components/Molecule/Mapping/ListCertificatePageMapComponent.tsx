import { CertificateDetailSertifikatEntities } from "../../../../domain/entities/order/EcertificateEntities";
import PdfViewComponent from "../../Atom/View/PdfViewComponent";
import Accordion from "../../Atom/Accordion/accordion";
import { ListCertificateHooks } from "../../../hooks/ListCertificateHooks";
import LoadingTruckComponent from "../../Atom/NullData/LoadingTruckComponent";
import NoDataCloudComponent from "../../Atom/NullData/NoDataCloud";
import { MdAttachment } from "react-icons/md";
import ModalComponent from "../../Atom/Modal/ModalComponent";
import EcertificateAttachmentForm from "../Form/EcertificateAttachmentForm";
import { ModalHooks } from "../../../hooks/global/ModalHooks";
import { EcertificateHooks } from "../../../hooks/Ecertificate/EcertificateHooks";
import { useState } from "react";

interface props {
  onSubmitId: number;
}

export const ListCertificatePageMapComponent: React.FC<props> = ({
  onSubmitId,
}) => {
  const { postAttachment, loadingEcertificate } = EcertificateHooks();
  const { isModalHooksOpen, ModalHooksOpen } = ModalHooks();
  const [id, setId] = useState<number>();

  const { data, loadingData } = ListCertificateHooks(onSubmitId);
  const renderHeader = (data: CertificateDetailSertifikatEntities) => (
    <div className=" w-full flex flex-col lg:flex-row justify-between">
      <div className="flex flex-col lg:flex-row pt-5 pb-5">
        <div className="flex flex-col">
          <p className="">No. Registrasi : {data.no_registrasi}</p>
          <p className="">
            Customer : {data.customer} <small>({data.customer_email})</small>
          </p>
        </div>
      </div>
      <div className="flex mr-5 justify-center items-center gap-2">
        <p
          className={`text-sm font-medium me-2 px-2.5 py-0.5 rounded ${
            data.status === "REJECTED" || data.status === "CANCELLED"
              ? "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300"
              : "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300"
          }`}
        >
          {data.status}
        </p>
        {!data.status.includes("APPROVED") && (
          <button
            className="text-sm justify-center items-center bg-blue-400 text-white hover:bg-blue-800 px-2 py-1 rounded flex"
            onClick={(e) => {
              e.stopPropagation(); // Prevent the accordion from toggling
              ModalHooksOpen();
              setId(data.id);
            }}
          >
            <MdAttachment className="w-full  mr-2" />
            <p className="text-white text-nowrap"> tambah attachment</p>
          </button>
        )}

        {/* <button
                    className="text-sm flex justify-center items-center bg-blue-400 hover:bg-blue-500 text-white px-2 py-1 rounded"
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
                </button> */}
      </div>
    </div>
  );

  const renderContent = (data: CertificateDetailSertifikatEntities) => (
    <div className="w-full">
      <div className="flex flex-col lg:flex-row mb-5 justify-between gap-10 ">
        {data.file_pdf_draft && (
          <div className="flex flex-col w-full">
            <div className="w-full">
              <p>Draft</p>
            </div>
            <div className="w-full h-[400px]">
              <PdfViewComponent data={data.file_pdf_draft} />
            </div>
          </div>
        )}
        {data.file_pdf_digital &&
          (data.status === "APPROVED DRAFT" ||
            data.status === "APPROVED APPROVER 1" ||
            data.status === "CETAK") && (
            <div className="flex flex-col w-full">
              <div className="w-full">
                <p>Digital</p>
              </div>
              <div className="w-full h-[400px]">
                <PdfViewComponent data={data.file_pdf_digital} />
              </div>
            </div>
          )}
        {data.file_pdf_cetak && data.status === "CETAK" && (
          <div className="flex flex-col w-full">
            <div className="w-full">
              <p>Cetak</p>
            </div>
            <div className="w-full h-[400px]">
              <PdfViewComponent data={data.file_pdf_cetak} />
            </div>
          </div>
        )}
        {data.file_pdf_attachment && !data.status.includes("APPROVED") && (
          <div className="flex flex-col w-full">
            <div className="w-full">
              <p>Attachment</p>
            </div>
            <div className="w-full h-[400px]">
              <PdfViewComponent data={data.file_pdf_attachment} />
            </div>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="w-full h-full">
      {loadingData ? (
        <div className="w-full h-full flex justify-center items-center">
          <LoadingTruckComponent size="quarter" />
        </div>
      ) : data.length == 0 ? (
        <NoDataCloudComponent title="No Certificate Data" />
      ) : (
        <Accordion
          items={data}
          renderHeader={renderHeader}
          onEdit={() => {
            // alert(data);
          }}
          onDelete={() => {
            // setDetailData(data);
            // setDeleteModalOpen(true);
          }}
          renderContent={renderContent}
        />
      )}

      <ModalComponent
        isOpen={isModalHooksOpen}
        onClose={ModalHooksOpen}
        title={"Masukkan attachment"}
      >
        {id && (
          <EcertificateAttachmentForm
            onSubmit={postAttachment}
            loading={loadingEcertificate}
            fileType={["docx"]}
            id_sertifikat={id}
          ></EcertificateAttachmentForm>
        )}
      </ModalComponent>
    </div>
  );
};
