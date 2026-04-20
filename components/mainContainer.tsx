import MainContent from "./mainContent";
import MainHeader from "./mainHeader";

const Invoice = [
  {
    id: "RT3080",
    due_date: "19 Aug 2021",
    client: "Jensen Huang",
    amount: 1800.9,
    currency: "GBP",
    status: "Paid",
  },
  {
    id: "XM9141",
    due_date: "20 Sep 2021",
    client: "Alex Grim",
    amount: 556.0,
    currency: "GBP",
    status: "Pending",
  },
  {
    id: "RG0314",
    due_date: "01 Oct 2021",
    client: "John Morrison",
    amount: 14002.33,
    currency: "GBP",
    status: "Paid",
  },
  {
    id: "RT2080",
    due_date: "12 Oct 2021",
    client: "Alysa Werner",
    amount: 102.04,
    currency: "GBP",
    status: "Pending",
  },
  {
    id: "AA1449",
    due_date: "14 Oct 2021",
    client: "Mellisa Clarke",
    amount: 4032.33,
    currency: "GBP",
    status: "Pending",
  },
  {
    id: "TY9141",
    due_date: "31 Oct 2021",
    client: "Thomas Wayne",
    amount: 6155.91,
    currency: "GBP",
    status: "Pending",
  },
  {
    id: "FV2353",
    due_date: "12 Nov 2021",
    client: "Anita Wainwright",
    amount: 3102.04,
    currency: "GBP",
    status: "Draft",
  },
  {
    id: "FV2353",
    due_date: "12 Nov 2021",
    client: "Anita Wainwright",
    amount: 3102.04,
    currency: "GBP",
    status: "Draft",
  },
  {
    id: "FV2353",
    due_date: "12 Nov 2021",
    client: "Anita Wainwright",
    amount: 3102.04,
    currency: "GBP",
    status: "Draft",
  },
];

const invoiceLen = Invoice.length;

const MainContainer = () => {
  return (
    <main className="w-full h-full min-h-dvh flex flex-col items-center py-19.25">
      <div className="w-full max-w-183">
        <MainHeader length={invoiceLen} />
        <MainContent data={Invoice} length={invoiceLen} />
      </div>
    </main>
  );
};

export default MainContainer;
