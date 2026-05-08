import React, { useState } from "react";
import { FaTimes } from "react-icons/fa";

interface GuideBoxProps {
  guide: string;
}

const GuideBox: React.FC<GuideBoxProps> = ({ guide }) => {
  const [visible, setVisible] = useState<boolean>(true);

  if (!visible) return null;

  return (
    <div className="flex bg-background p-5 relative mt-2">
      <button
        className="text-gray-400 absolute right-5"
        onClick={() => setVisible(false)}
        type="button"
      >
        <FaTimes />
      </button>
      <p className="text-gray-400 text-wrap text-sm whitespace-pre-line">
        {guide}
      </p>
    </div>
  );
};

export default GuideBox;
