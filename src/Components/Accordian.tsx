import React from "react";
import { IoIosArrowForward, IoIosArrowUp } from "react-icons/io";

interface accType {
  title: string;
  description: string;
  isOpen: null | number;
  index: number;
  setIndexSet: (d: number | null) => void;
}

const Accordian = ({
  title,
  description,
  isOpen,
  setIndexSet,
  index,
}: accType) => {

      const handleSelect = (index: number) => {
        if (index === isOpen) {
            setIndexSet(null)
        } else {
            setIndexSet(index)
        }
      }
  return (
    <div className="accordingItem" onClick={() => handleSelect(index)}>
      <button className="accordingHeader">
        {title}{" "}
        <span className="accordionIcon">
          {isOpen === index ? <IoIosArrowUp /> : <IoIosArrowForward />}
        </span>
      </button>

      {isOpen === index ? (
        <div
          className={`accordionContent ${isOpen === index ? "active" : ""}`}
          style={{ maxHeight: isOpen === index ? "124px" : "0px" }}
        >
          {description}
        </div>
      ) : (
        ""
      )}
    </div>
  );
};

export default Accordian;
