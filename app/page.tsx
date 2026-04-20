import MainContainer from "@/components/mainContainer";
import SideBar from "@/components/sideBar";

export default function Home() {
  return (
    <div className="flex w-full flex-col lg:flex-row items-start justify-start bg-[#F8F8FB] dark:bg-black">
      <SideBar />
      <MainContainer />
    </div>
  );
}
