import Container from "@/components/common/Container";
import Logo from "./Logo";
import Navigation from "./Navigation";
import HeaderActions from "./HeaderActions";

export default function MainHeader() {
  return (
    <header className="border-b border-[var(--color-border)] bg-white">
      <Container>
        <div className="flex min-h-[100px] items-center justify-between gap-8">
          <Logo />

          <Navigation />

          <HeaderActions />
        </div>
      </Container>
    </header>
  );
}