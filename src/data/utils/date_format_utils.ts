import moment from "moment";

export const dateFormatUtils = (dateString: string) => {
  return moment(dateString).startOf("hour").fromNow();
};

export const getMonthNameUtils = (monthValue: number) =>
  new Date(0, monthValue-1).toLocaleString("id-ID", { month: "long" });
