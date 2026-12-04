import { navigationItems } from "@/data/navigation";
import NavDropdown from "./NavDropdown";

export default function Navigation() {
  return (
    <nav
      className="hidden items-center gap-7 lg:flex xl:gap-8"
      aria-label="Main navigation"
    >
      {navigationItems.map((item) => (
        <NavDropdown key={item.label} item={item} />
      ))}
    </nav>
  );
}