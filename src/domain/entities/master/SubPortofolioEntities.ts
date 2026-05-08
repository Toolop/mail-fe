export class SubPortofolioEntities {
  constructor(public SUBPORTOFOLIO: string, public KODE_SUBPORTOFOLIO: string) { }
}

export const SubPortofoliocolumn = [
  { header: "Kode", accessor: "KODE_SUBPORTOFOLIO" },
  { header: "SubPortofolio", accessor: "SUBPORTOFOLIO" },
];