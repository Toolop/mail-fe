import { useState } from "react";

export const GuideHooks = () => {
  const [modalState, setModal] = useState<boolean>(false);
  const setModalAction = () => setModal(!modalState);

  // const [data, setData] = useState();

  return {
    setModalAction,
    modalState,
  };
};
