import Image from "next/image";
import React from "react";

const Button = ({ title }: { title: string }) => {
  return (
    <button className="p-2 bg-[#7C5DFA] hover:bg-[#9277FF] flex items-center justify-center gap-4 rounded-full cursor-pointer">
      <span className="w-8 h-8 bg-white rounded-full inline-flex justify-center items-center">
        <Image
          src="/plusIcon.svg"
          alt="plus-icon"
          width={10}
          height={10}
          className=""
        />
      </span>
      <p className="text-white font-bold text-[15px] mr-2.5">{title}</p>
    </button>
  );
};

export default Button;
