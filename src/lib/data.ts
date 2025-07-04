
import type { LucideIcon } from "lucide-react";
import {
  Tractor,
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
  slug: string; // URL-friendly identifier
};

export type CategoryType = 'Inventory' | 'Assets' | 'Locations' | 'Ventures';

export const categoryTypes: CategoryType[] = ['Inventory', 'Assets', 'Locations', 'Ventures'];

// This is the single source of truth for mock categories.
// In a real application, this data would be fetched from Firestore.
export const mockCategories: Record<CategoryType, Category[]> = {
  Inventory: [
    { id: 'inv1', name: 'Fuel Supplies', icon: Fuel, slug: 'fuel-supplies' },
    { id: 'inv2', name: 'Fertilizers', icon: Sprout, slug: 'fertilizers' },
    { id: 'inv3', name: 'Animal Feed', icon: Beef, slug: 'animal-feed' },
  ],
  Assets: [
    { id: 'ast1', name: 'Heavy Machinery', icon: Tractor, slug: 'heavy-machinery' },
    { id: 'ast2', name: 'Irrigation Equipment', icon: FerrisWheel, slug: 'irrigation-equipment' },
    { id: 'ast3', name: 'Farm Buildings', icon: Building, slug: 'farm-buildings' },
  ],
  Locations: [
    { id: 'loc1', name: 'North Field', icon: MapPin, slug: 'north-field' },
    { id: 'loc2', name: 'Dairy Barn', icon: MapPin, slug: 'dairy-barn' },
    { id: 'loc3', name: 'Cold Storage 1', icon: MapPin, slug: 'cold-storage-1' },
  ],
  Ventures: [
    { id: 'ven1', name: 'Poultry Operations', icon: Briefcase, slug: 'poultry-operations' },
    { id: 'ven2', name: 'Crop Production', icon: Sprout, slug: 'crop-production' },
    { id: 'ven3', name: 'Apiary', icon: Briefcase, slug: 'apiary' },
  ],
};

// --- Dynamically Generated Navigation Items ---
// This builds the navigation structure based on the mockCategories data.
export const navItems: NavItem[] = [
  { href: "/dashboard", icon: Home, label: "Dashboard" },
  { href: "/store", icon: Store, label: "Store" },
  {
    href: "/ventures",
    icon: Briefcase,
    label: "Ventures",
  },
  {
    href: "/inventory",
    icon: Package,
    label: "Inventory",
  },
  { href: "/assets", icon: Tractor, label: "Assets" },
  { href: "/locations", icon: MapPin, label: "Locations" },
  {
    href: "/people",
    icon: Users,
    label: "People",
  },
  { href: "/reports", icon: LineChart, label: "Reports" },
];
