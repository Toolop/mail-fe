export class PortofolioEntities {
  constructor(public PORTOFOLIO: string, public KODE_PORTOFOLIO: string) { }
}

export const Portofoliocolumn = [
  { header: "Kode", accessor: "KODE_PORTOFOLIO" },
  { header: "Portofolio", accessor: "PORTOFOLIO" },
];
