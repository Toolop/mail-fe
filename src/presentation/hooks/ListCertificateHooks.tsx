import { useEffect, useState } from "react";
import { CertificateDataViewRepositoryImpl } from "../../data/repositories/order/CertificateDataViewRepositoryImpl";
import { CertificateDataViewUseCase } from "../../domain/usecases/order/CertificateDataViewUseCase";
import { CertificateDataViewEntities } from "../../domain/entities/order/CertificateDataViewEntities";
import { ECertificateUseCase } from "../../domain/usecases/order/EcertificateUseCase";
import { EcertificateRepositoryImpl } from "../../data/repositories/order/EcertificateRepositoryImpl";
import { CertificateDetailSertifikatEntities } from "../../domain/entities/order/EcertificateEntities";

export const ListCertificateHooks = (onSubmitId: number) => {
  const certificateDataViewRepository = new CertificateDataViewRepositoryImpl();
  const certificateDataViewUseCase = new CertificateDataViewUseCase(
    certificateDataViewRepository
  );
  const eCertificateRepository = new EcertificateRepositoryImpl();
  const eCertificateUseCase = new ECertificateUseCase(eCertificateRepository);

  const [data, setData] = useState<CertificateDetailSertifikatEntities[]>([]);
  const [search, setSearch] = useState("");
  const [change, setChange] = useState(false);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(undefined);
  const [loadingData, setLoadingData] = useState<boolean>(true);

  useEffect(() => {
    if (onSubmitId) fetchData();
  }, [change, search, page, limit]);

  const fetchData = async () => {
    try {
      const response =
        await certificateDataViewUseCase.GetDataCertificateDataView({
          search: search,
          page: page,
          limit: limit,
          onSubmitId: onSubmitId,
        });

      const dataArray = response.data || [];

      // Fetch details for each element concurrently
      const detailedData = await Promise.all(
        dataArray.map(async (item: CertificateDataViewEntities) => {
          const detailResponse = await eCertificateUseCase.GetDetailCertificate(
            item.certificateId
          );
          detailResponse.data.detail_sertifikat.id = item.certificateId;
          return detailResponse.data.detail_sertifikat;
        })
      );

      setData(detailedData);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoadingData(false);
    }
  };

  return {
    data,
    loadingData,
    search,
    setSearch,
    page,
    setPage,
    limit,
    setLimit,
    setChange,
  };
};
