import React, { useEffect, useState } from "react";
import { FaTimes } from "react-icons/fa";
import "./Modal.css";
import useSound from "use-sound";
import soundPaper from "../../../../assets/soundPaper.mp3";

interface ModalComponentProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  size?: string;
  canClose?: boolean;
}

const ModalComponent: React.FC<ModalComponentProps> = ({
  isOpen,
  onClose,
  title,
  children,
  size = "max-w-xl",
  canClose = false,
}) => {
  const [playbackRate] = useState(1);
  const [play] = useSound(soundPaper, {
    playbackRate,
    interrupt: true,
  });
  // Close on ESC key (optional)
  useEffect(() => {
    play();
    // const handleEsc = (event: KeyboardEvent) => {
    //   if (event.key === "Escape") onClose(false);
    // };
    // document.addEventListener("keydown", handleEsc);
    // return () => document.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-gray-500 bg-opacity-70 overflow-y-auto flex items-start justify-center p-4">
      <div
        className={`rounded-lg shadow-lg w-full ${size} mt-5`}
        onClick={(e) => e.stopPropagation()}
        style={{
          background: "#f8f8f8",
          fontFamily: "'Comic Sans MS', 'Patrick Hand', cursive", // Optional handwriting style
          lineHeight: "24px",
          minHeight: "300px",
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-gray-300">
          <h5 className="text-lg font-semibold">{title}</h5>
          {canClose ? (
            ""
          ) : (
            <button onClick={onClose} className="text-black">
              <FaTimes />
            </button>
          )}
        </div>

        {/* Body - Looks like lined paper */}
        <div
          className="p-6 overflow-y-auto"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg, #f8f8f8 0px, #f8f8f8 23px, #d3d3d3 24px)",
            fontFamily: "'Comic Sans MS', 'Patrick Hand', cursive", // Optional handwriting style
            lineHeight: "24px",
            minHeight: "300px",
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
};

export default ModalComponent;
