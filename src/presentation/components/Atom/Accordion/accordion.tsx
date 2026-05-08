import React, { useState, ReactNode } from "react";
import { motion } from "framer-motion";

// Define types for the accordion item and the render functions
interface AccordionItemProps {
  isOpen: boolean;
  title: (isOpen: boolean) => ReactNode;
  content: ReactNode;
  onToggle: () => void;
}

interface AccordionProps<T> {
  items: T[];
  renderHeader: (
    item: T,
    isOpen: boolean,
    onEdit: () => void,
    onDelete: () => void
  ) => ReactNode;
  renderContent: (item: T) => ReactNode;
  onEdit: (item: T) => void;
  onDelete: (item: T) => void;
}

// AccordionItem Component
const AccordionItem: React.FC<AccordionItemProps> = ({
  isOpen,
  title,
  content,
  onToggle,
}) => {
  return (
    <div className="accordion-item border-b">
      <button
        className="accordion-header w-full text-left px-4 py-2 focus:outline-none"
        onClick={onToggle}
      >
        <div className="flex justify-between items-center">
          {title(isOpen)}
          <span className="text-text-light dark:text-text-dark">{isOpen ? "-" : "+"}</span>
        </div>
      </button>
      <motion.div
        className="overflow-hidden"
        initial={false}
        animate={{ height: isOpen ? "auto" : 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="accordion-content px-4 py-2 text-gray-700">
          {content}
        </div>
      </motion.div>
    </div>
  );
};

// Accordion Component
const Accordion = <T,>({
  items,
  renderHeader,
  renderContent,
  onEdit,
  onDelete,
}: AccordionProps<T>) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const handleToggle = (index: number) => {
    setOpenIndex(index === openIndex ? null : index);
  };

  return (
    <div className="accordion border rounded-lg shadow-md">
      {items.map((item, index) => (
        <AccordionItem
          key={index}
          isOpen={openIndex === index}
          onToggle={() => handleToggle(index)}
          title={() =>
            renderHeader(
              item,
              openIndex === index,
              () => onEdit(item),
              () => onDelete(item)
            )
          }
          content={renderContent(item)}
        />
      ))}
    </div>
  );
};

export default Accordion;
