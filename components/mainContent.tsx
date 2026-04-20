import React from "react";
import EmptyState from "./emptyState";
import Link from "next/link";
import Image from "next/image";

interface MainContentProps {
  data: {
    id: string;
    due_date: string;
    client: string;
    amount: number;
    currency: string;
    status: string;
  }[];
  length: number;
}

interface ItemCardProps {
  item: {
    id: string;
    due_date: string;
    client: string;
    amount: number;
    currency: string;
    status: string;
  };
}

const MainContent = ({ data, length }: MainContentProps) => {
  return (
    <div>
      {length > 0 ? (
        <div className="mt-16 flex flex-col items-start justify-center gap-4 w-full">
          {data.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      ) : (
        <EmptyState />
      )}
    </div>
  );
};

export default MainContent;

const ItemCard = ({ item }: ItemCardProps) => {
  const statusStyles = {
    Paid: "bg-green-100 text-green-600",
    Pending: "bg-orange-100 text-orange-500",
    Draft: "bg-gray-100 text-gray-500",
  };

  return (
    <Link
      href="/"
      className="w-full flex items-center justify-between bg-white rounded-lg px-8 py-5 shadow-sm hover:shadow-md transition"
    >
      {/* Left section */}
      <div className="flex items-center gap-10 text-sm">
        <p className="font-semibold text-indigo-700">#{item.id}</p>
        <p className="text-gray-400">
          <span className="mr-1">Due</span>
          <span className="text-gray-600">{item.due_date}</span>
        </p>
        <p className="text-gray-400">{item.client}</p>
      </div>

      {/* Right section */}
      <div className="flex items-center gap-10">
        <p className="font-bold text-gray-800">
          £ {item.amount.toLocaleString()}
        </p>

        <div
          className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-semibold ${statusStyles[item.status]}`}
        >
          <span className="w-2 h-2 rounded-full bg-current"></span>
          {item.status}
        </div>

        <Image
          src="/rightArrow.svg"
          alt="arrow-icon"
          width={8}
          height={12}
          className=""
        />
      </div>
    </Link>
  );
};
