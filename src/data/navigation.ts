import { NavigationItem } from "@/types/navigation";

export const navigationItems: NavigationItem[] = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "Services",
    children: [
      {
        label: "All Services",
        href: "/services",
      },
      {
        label: "Individual Therapy",
        href: "/services/individual-therapy",
      },
      {
        label: "Couples Therapy",
        href: "/services/couples-therapy",
      },
    ],
  },
  {
    label: "Pages",
    children: [
      {
        label: "About Us",
        href: "/about",
      },
      {
        label: "Doctors",
        href: "/doctors",
      },
    ],
  },
  
 
  {
    label: "Contact",
    href: "/contact",
  },
];