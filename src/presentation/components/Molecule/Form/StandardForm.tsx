import { useEffect, useState } from "react";

import { SelectInput } from "../../Atom/InputField/SelectInput";

const dataIsValid = [
  {
    data: "Accepted",
    value: true,
  },
  {
    data: "Not Accepted",
    value: false,
  },
];

interface StandardProps {
  id?: number;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  generateReport: any;
  loading: boolean;
}

const StandardForm: React.FC<StandardProps> = ({
  id,
  generateReport,
  loading,
}) => {
  const [statusAcceptanceOrder, setStatusAcceptanceOrder] = useState<boolean>();

  useEffect(() => {});

  return (
    <SelectInput
      data={dataIsValid}
      detailData={statusAcceptanceOrder}
      setData={setStatusAcceptanceOrder}
      keyInput={"value"}
      column={"data"}
      defaultValue={"Acceptence"}
      loading={loading}
      onChange={(dataReport) => {
        generateReport(id, { value: dataReport });
      }}
    />
  );
};

export default StandardForm;
