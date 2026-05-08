import React, { useState, useRef, useEffect } from "react";
import { FiEdit2, FiTrash2 } from "react-icons/fi";
import BasicButtonComponent from "../Button/BasicButton";
import { RxHamburgerMenu } from "react-icons/rx";

type ActionDropdownComponentProps = {
  onEdit: () => void;
  onDelete: () => void;
};

const ActionDropdownComponent: React.FC<ActionDropdownComponentProps> = ({
  onEdit,
  onDelete,
}) => {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="relative inline-block" ref={menuRef}>
      <BasicButtonComponent
        color="#E68403"
        textColor="#FFFFFF"
        onClick={() => {
          setOpen(!open);
        }}
      >
        <RxHamburgerMenu className="" />
      </BasicButtonComponent>
      {open && (
        <div className="absolute right-0 mt-2 w-40 bg-white shadow-md rounded-md z-10">
          <button
            onClick={() => {
              onEdit();
              setOpen(false);
            }}
            className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
          >
            <FiEdit2 className="mr-2" /> Edit
          </button>
          <button
            onClick={() => {
              onDelete();
              setOpen(false);
            }}
            className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50"
          >
            <FiTrash2 className="mr-2" /> Delete
          </button>
        </div>
      )}
    </div>
  );
};

export default ActionDropdownComponent;
