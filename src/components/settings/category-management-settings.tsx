
'use client';

import { useState } from 'react';
import type { LucideIcon } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import {
  MoreHorizontal,
  PlusCircle,
  Trash2,
  Fuel,
  Sprout,
  Beef,
  Tractor,
  Building,
  MapPin,
  Briefcase,
  Package, // Default icon for new categories
  FerrisWheel, // Placeholder icon
} from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';

type Category = {
  id: string;
  name: string;
  icon: LucideIcon;
};

type CategoryType = 'Inventory' | 'Assets' | 'Locations' | 'Ventures';

// This is mock data to simulate dynamic category management.
// In a real application, this data would be fetched from and managed in a Firestore database.
// The `icon` property uses lucide-react icons, which are used throughout the app.
const initialCategories: Record<CategoryType, Category[]> = {
  Inventory: [
    { id: 'inv1', name: 'Fuel Supplies', icon: Fuel },
    { id: 'inv2', name: 'Fertilizers', icon: Sprout },
    { id: 'inv3', name: 'Animal Feed', icon: Beef },
  ],
  Assets: [
    { id: 'ast1', name: 'Heavy Machinery', icon: Tractor },
    { id: 'ast2', name: 'Irrigation Equipment', icon: FerrisWheel },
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

const categoryTypes: CategoryType[] = ['Inventory', 'Assets', 'Locations', 'Ventures'];

export default function CategoryManagementSettings() {
  // State to hold all categories, mimicking a database.
  const [categories, setCategories] = useState(initialCategories);
  
  // State for controlling the Add/Edit dialog.
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<{ type: CategoryType; category: Category } | null>(null);
  
  // State for the form fields within the dialog.
  const [categoryName, setCategoryName] = useState('');
  const [categoryType, setCategoryType] = useState<CategoryType>('Inventory');

  const handleAddClick = () => {
    setEditingCategory(null);
    setCategoryName('');
    setCategoryType('Inventory'); // Default to 'Inventory' for new categories.
    setIsDialogOpen(true);
  };

  const handleEditClick = (type: CategoryType, category: Category) => {
    setEditingCategory({ type, category });
    setCategoryName(category.name);
    setCategoryType(type);
    setIsDialogOpen(true);
  };

  const handleDeleteClick = (type: CategoryType, categoryId: string) => {
    // This is a simulated delete operation that only affects local state.
    setCategories((prev) => ({
      ...prev,
      [type]: prev[type].filter((c) => c.id !== categoryId),
    }));
    // In a real app, this would trigger a Firestore delete operation.
    console.log(`Simulated delete for category ${categoryId} from ${type}. Actual Firestore integration for real-time dynamic navigation will be implemented in a later phase.`);
  };

  const handleSave = () => {
    if (!categoryName.trim()) return; // Prevent saving empty names.

    // This is a simulated save operation.
    if (editingCategory) {
      // Logic for editing an existing category.
      const { type, category } = editingCategory;
      setCategories((prev) => ({
        ...prev,
        [type]: prev[type].map((c) =>
          c.id === category.id ? { ...c, name: categoryName } : c
        ),
      }));
      console.log(`Simulated edit for category ${category.id} in ${type}. New name: "${categoryName}". Actual Firestore integration will be implemented later.`);
    } else {
      // Logic for adding a new category.
      const newCategory: Category = {
        id: `${categoryType.toLowerCase()}-${Date.now()}`,
        name: categoryName,
        icon: Package, // Using a default 'Package' icon for all new categories.
      };
      setCategories((prev) => ({
        ...prev,
        [categoryType]: [...prev[categoryType], newCategory],
      }));
      console.log(`Simulated add for new category "${categoryName}" to ${categoryType}. Actual Firestore integration will be implemented later.`);
    }
    
    // Close the dialog after saving.
    setIsDialogOpen(false);
  };

  const renderCategoryTable = (type: CategoryType) => (
    <div className="rounded-lg border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Category Name</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {categories[type].map((category) => (
            <TableRow key={category.id}>
              <TableCell className="flex items-center gap-3">
                <category.icon className="h-5 w-5 text-muted-foreground" />
                {category.name}
              </TableCell>
              <TableCell className="text-right">
                <Button variant="ghost" size="icon" onClick={() => handleEditClick(type, category)}>
                  <MoreHorizontal className="h-4 w-4" />
                  <span className="sr-only">Edit</span>
                </Button>
                <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive" onClick={() => handleDeleteClick(type, category.id)}>
                  <Trash2 className="h-4 w-4" />
                  <span className="sr-only">Delete</span>
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );

  return (
    <>
      <Card>
        <CardHeader className="flex flex-row items-start justify-between">
            <div>
                <CardTitle>Category Management</CardTitle>
                <CardDescription>
                Define the structure of your farm. These categories will dynamically update the main navigation.
                </CardDescription>
            </div>
            <Button onClick={handleAddClick}>
                <PlusCircle className="mr-2 h-4 w-4" />
                Add New Category
            </Button>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="Inventory" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              {categoryTypes.map((type) => (
                <TabsTrigger key={type} value={type}>{type}</TabsTrigger>
              ))}
            </TabsList>
            {categoryTypes.map((type) => (
              <TabsContent key={type} value={type} className="mt-4">
                {renderCategoryTable(type)}
              </TabsContent>
            ))}
          </Tabs>
        </CardContent>
      </Card>
      
      {/* This Dialog is used for both adding a new category and editing an existing one. */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>{editingCategory ? 'Edit' : 'Add'} Category</DialogTitle>
            <DialogDescription>
                {editingCategory ? `Update the name for this category in ${editingCategory.type}.` : 'Enter the details for the new category.'}
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="name" className="text-right">
                Name
              </Label>
              <Input
                id="name"
                value={categoryName}
                onChange={(e) => setCategoryName(e.target.value)}
                className="col-span-3"
                placeholder="e.g., Dairy Products"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="type" className="text-right">
                    Type
                </Label>
                {/* The category type can only be set when creating a new category. It cannot be changed when editing. */}
                <Select
                    value={categoryType}
                    onValueChange={(value) => setCategoryType(value as CategoryType)}
                    disabled={!!editingCategory}
                >
                    <SelectTrigger id="type" className="col-span-3">
                        <SelectValue placeholder="Select a category type" />
                    </SelectTrigger>
                    <SelectContent>
                        {categoryTypes.map((type) => (
                            <SelectItem key={type} value={type}>{type}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleSave}>Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
