export const SupervisionYearRecordStart = 2018;
export const SupervisionYearRecordEnd = new Date().getFullYear() + 1;
export const SupervisionMonthsList = Array.from({ length: 12 }, (_, i) => ({
  month: i + 1,
  name: new Date(0, i).toLocaleString("id", { month: "long" }),
}));
