import TopBar from "./TopBar";
import MainHeader from "./MainHeader";
import MobileHeader from "./MobileHeader";

export default function Header() {
  return (
    <>
      <TopBar />

      <div className="hidden lg:block">
        <MainHeader />
      </div>

      <MobileHeader />
    </>
  );
}