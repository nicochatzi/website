import type React from "react";
import { type ReactNode, useState } from "react";

interface ExpandingSectionProps {
  title: string;
  children: ReactNode;
}

const ExpandingSection: React.FC<ExpandingSectionProps> = ({
  title,
  children,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="text-left w-full text-action hover:text-signal"
      >
        {title}
      </button>
      <div
        className={`absolute right-0 top-0 w-72 transition-all overflow-hidden ${isOpen ? "max-h-screen" : "max-h-0"}`}
      >
        <div className="border-l border-line bg-panel p-4">
          {isOpen && children}
        </div>
      </div>
    </div>
  );
};

export default ExpandingSection;
