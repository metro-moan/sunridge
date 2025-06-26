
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

// --- Centralized Mock Data for Categories ---
export type Category = {
  id: string;
  name: string;
  icon: LucideIcon;
};

export type CategoryType = 'Inventory' | 'Assets' | 'Locations' | 'Ventures';

export const categoryTypes: CategoryType[] = ['Inventory', 'Assets', 'Locations', 'Ventures'];

// This is the single source of truth for mock categories.
// In a real application, this data would be fetched from Firestore.
export const mockCategories: Record<CategoryType, Category[]> = {
  Inventory: [
    { id: 'inv1', name: 'Fuel Supplies', icon: Fuel },
    { id: 'inv2', name: 'Fertilizers', icon: Sprout },
    { id: 'inv3', name: 'Animal Feed', icon: Beef },
  ],
  Assets: [
    { id: 'ast1', name: 'Heavy Machinery', icon: Tractor },
    { id: 'ast2', name: 'Irrigation Equipment', icon: FerrisWheel }, // Using a placeholder
    { id: 'ast3', name: 'Farm Buildings', icon: Building },
  ],
  Locations: [
    { id: 'loc1', name: 'North Field', icon: MapPin },
    { id: 'loc2', name: 'Dairy Barn', icon: MapPin },
    { id: 'loc3', name: 'Cold Storage 1', icon: MapPin },
  ],
  Ventures: [
    { id: 'ven1', name: 'Poultry Operations', icon: Briefcase },
    { id: 'ven2', name: 'Crop Production', icon: Sprout },
    { id: 'ven3', name: 'Apiary', icon: Briefcase },
  ],
};

// Helper to generate slugs for URLs
const slugify = (text: string) => text.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]+/g, '');

// --- Dynamically Generated Navigation Items ---
// This builds the navigation structure based on the mockCategories data.
export const navItems: NavItem[] = [
  { href: "/dashboard", icon: Home, label: "Dashboard" },
  {
    href: "/ventures",
    icon: Briefcase,
    label: "Ventures",
    subItems: mockCategories.Ventures.map(category => ({
      href: `/ventures/${slugify(category.name)}`,
      icon: category.icon,
      label: category.name,
    })),
  },
  { href: "/store", icon: Store, label: "Store" },
  {
    href: "/inventory",
    icon: Package,
    label: "Inventory",
    subItems: mockCategories.Inventory.map(category => ({
      href: `/inventory/${slugify(category.name)}`,
      icon: category.icon,
      label: category.name,
    })),
  },
  {
    href: "/assets",
    icon: Tractor,
    label: "Assets",
    subItems: mockCategories.Assets.map(category => ({
      href: `/assets/${slugify(category.name)}`,
      icon: category.icon,
      label: category.name,
    })),
  },
  {
    href: "/locations",
    icon: MapPin,
    label: "Locations",
    subItems: mockCategories.Locations.map(category => ({
      href: `/locations/${slugify(category.name)}`,
      icon: category.icon,
      label: category.name,
    })),
  },
  { href: "/people", icon: Users, label: "People" },
  { href: "/reports", icon: LineChart, label: "Reports" },
];
