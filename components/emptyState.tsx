import Image from "next/image";
import React from "react";

const EmptyState = () => {
  return (
    <div className="flex flex-col items-center justify-center mt-[140px]">
      <Image
        src="/emptyState.svg"
        alt="empty Icon"
        width={241}
        height={200}
        className="w-fit h-fit mb-16.5"
      />
      <h2 className="mb-6 text-[#0C0E16] font-bold text-[24px]">
        There is nothing here
      </h2>
      <p className="text-sm text-[#888EB0] text-center font-medium leading-4 tracking-[-0.1px]">
        Create an invoice by clicking the <br />{" "}
        <span className="font-bold">New Invoice </span>button and get started
      </p>
    </div>
  );
};

export default EmptyState;
