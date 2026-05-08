import { useState } from "react";

export const ModalHooks = () => {
  const [isModalHooksOpen, setModalHooksOpen] = useState(false);
  const ModalHooksOpen = () => setModalHooksOpen(!isModalHooksOpen);

  return {
    isModalHooksOpen,
    setModalHooksOpen,
    ModalHooksOpen,
  };
};
