import Image from "next/image";
import Button from "./button";
import { Sheet, SheetTrigger } from "./ui/sheet";
import SideForm from "./sideForm";

const MainHeader = ({ length }: { length: number }) => {
  return (
    <div className="flex justify-between items-center w-full ">
      <div className="space-y-1.5">
        <h2 className="text-[#0C0E16] text-[36px] tracking-[-1.13px] font-bold">
          Invoices
        </h2>
        <p className="text-[#888EB0] text-sm font-medium ">
          {length === 0 ? "No Invoices" : `There are ${length} total invoices`}
        </p>
      </div>
      <div className="flex items-center justify-center gap-20">
        <div className="flex justify-center items-center gap-3.5">
          <p className="text-[#0C0E16] text-sm font-bold">Filter by status</p>
          <Image
            src="/downArrow.svg"
            alt="arrow-icon"
            width={10}
            height={10}
            className=""
          />
        </div>
        <Sheet key="left">
          <SheetTrigger>
            <Button title="New Invoice" />
            <SideForm />
          </SheetTrigger>
        </Sheet>
      </div>
    </div>
  );
};

export default MainHeader;
