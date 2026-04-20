import Image from "next/image";
import React from "react";

const SideBar = () => {
  return (
    <aside className="z-100 fixed flex flex-row lg:flex-col w-full lg:w-fit justify-between items-center bg-[#373b53] lg:min-h-dvh lg:pb-6 lg:rounded-br-[20px]">
      <Image
        src="/logo.svg"
        alt="logo"
        width={103}
        height={103}
        className="w-[72px] h-[72px] md:w-20 md:h-20 lg:w-fit lg:w-fit"
      />
      <div className="flex flex-row lg:flex-col justify-center lg:w-full items-center gap-7">
        <Image
          src="/darkIcon.svg"
          alt="dark-icon"
          width={20}
          height={20}
          className=""
        />
        <div className="lg:h-px w-px bg-[#494e6e]  lg:w-full h-full" />
        <Image
          src="/avatar.svg"
          alt="avatar"
          width={40}
          height={40}
          className=""
        />
      </div>
    </aside>
  );
};

export default SideBar;
