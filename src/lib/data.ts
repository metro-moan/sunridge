
import type { LucideIcon } from "lucide-react";
import {
  DollarSign,
  Tractor,
  UsersRound,
  Package,
  Home,
  Briefcase,
  Store,
  MapPin,
  Users,
  LineChart,
  Sprout,
  Building,
  Fuel,
  FerrisWheel,
  Beef,
} from "lucide-react";

export type StatCard = {
  title: string;
  value: string;
  change: string;
  icon: LucideIcon;
};

export const statCards: StatCard[] = [
  {
    title: "Total Revenue",
    value: "$45,231.89",
    change: "+20.1% from last month",
    icon: DollarSign,
  },
  {
    title: "Total Livestock",
    value: "5,723",
    change: "+180 since last month",
    icon: UsersRound,
  },
  {
    title: "Recent Sales",
    value: "125",
    change: "+19% from last month",
    icon: Package,
  },
  {
    title: "Active Equipment",
    value: "32",
    change: "+2 since last month",
    icon: Tractor,
  },
];

export type Sale = {
  id: string;
  name: string;
  email: string;
  amount: string;
  product: string;
  date: string;
};

export const recentSales: Sale[] = [
  {
    id: "1",
    name: "Olivia Martin",
    email: "olivia.martin@email.com",
    amount: "$1,999.00",
    product: "Organic Wool",
    date: "2023-10-01",
  },
  {
    id: "2",
    name: "Jackson Lee",
    email: "jackson.lee@email.com",
    amount: "$39.00",
    product: "Free-range Eggs",
    date: "2023-10-02",
  },
  {
    id: "3",
    name: "Isabella Nguyen",
    email: "isabella.nguyen@email.com",
    amount: "$299.00",
    product: "Artisanal Cheese",
    date: "2023-10-03",
  },
  {
    id: "4",
    name: "William Kim",
    email: "will@email.com",
    amount: "$99.00",
    product: "Raw Honey",
    date: "2023-10-04",
  },
  {
    id: "5",
    name: "Sofia Davis",
    email: "sofia.davis@email.com",
    amount: "$39.00",
    product: "Fresh Milk",
    date: "2023-10-05",
  },
];

export type NavItem = {
  href: string;
  icon: LucideIcon;
  label: string;
  subItems?: NavItem[];
};

// This data is mocked. In a real application, it would be fetched from Firestore
// based on the categories defined in the Settings module.
export const navItems: NavItem[] = [
  { href: "/dashboard", icon: Home, label: "Dashboard" },
  {
    href: "/ventures",
    icon: Briefcase,
    label: "Ventures",
    subItems: [
      {
        href: "/ventures/poultry",
        icon: FerrisWheel, // Using as placeholder
        label: "Poultry Operations",
      },
      { href: "/ventures/crops", icon: Sprout, label: "Crop Production" },
    ],
  },
  { href: "/store", icon: Store, label: "Store" },
  {
    href: "/inventory",
    icon: Package,
    label: "Inventory",
    subItems: [
      { href: "/inventory/fuel", icon: Fuel, label: "Fuel Supplies" },
      { href: "/inventory/feed", icon: Beef, label: "Animal Feed" },
    ],
  },
  {
    href: "/assets",
    icon: Tractor,
    label: "Assets",
    subItems: [
      { href: "/assets/machinery", icon: Tractor, label: "Heavy Machinery" },
      { href: "/assets/buildings", icon: Building, label: "Farm Buildings" },
    ],
  },
  {
    href: "/locations",
    icon: MapPin,
    label: "Locations",
    subItems: [
      { href: "/locations/north-field", icon: MapPin, label: "North Field" },
      { href: "/locations/dairy-barn", icon: MapPin, label: "Dairy Barn" },
    ],
  },
  { href: "/people", icon: Users, label: "People" },
  { href: "/reports", icon: LineChart, label: "Reports" },
];
