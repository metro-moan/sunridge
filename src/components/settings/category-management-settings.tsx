
'use client';

import { useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { MoreHorizontal, PlusCircle } from 'lucide-react';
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

type Category = {
  id: string;
  name: string;
};

type CategoryType = 'Inventory' | 'Assets' | 'Locations' | 'Ventures';

const mockData: Record<CategoryType, Category[]> = {
  Inventory: [
    { id: '1', name: 'Fuel Supplies' },
    { id: '2', name: 'Fertilizers' },
    { id: '3', name: 'Animal Feed' },
  ],
  Assets: [
    { id: '1', name: 'Heavy Machinery' },
    { id: '2', name: 'Irrigation Equipment' },
    { id: '3', name: 'Farm Buildings' },
  ],
  Locations: [
    { id: '1', name: 'North Field' },
    { id: '2', name: 'Dairy Barn' },
    { id: '3', name: 'Cold Storage 1' },
  ],
  Ventures: [
    { id: '1', name: 'Poultry Operations' },
    { id: '2', name: 'Crop Production' },
    { id: '3', name: 'Apiary' },
  ],
};

const CategorySection = ({ type }: { type: CategoryType }) => {
  // In a real app, this state would be managed with React Context or a state management library,
  // and the functions would interact with a Firestore backend.
  const [categories, setCategories] = useState<Category[]>(mockData[type]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [currentCategory, setCurrentCategory] = useState<Category | null>(null);
  const [categoryName, setCategoryName] = useState('');

  const handleAdd = () => {
    setCurrentCategory(null);
    setCategoryName('');
    setIsDialogOpen(true);
  };

  const handleEdit = (category: Category) => {
    setCurrentCategory(category);
    setCategoryName(category.name);
    setIsDialogOpen(true);
  };

  const handleDelete = (id: string) => {
    // This is a mock delete.
    setCategories(categories.filter((c) => c.id !== id));
    console.log(`Deleted category with id: ${id} from ${type}`);
  };

  const handleSave = () => {
    if (currentCategory) {
      // This is a mock edit.
      setCategories(
        categories.map((c) =>
          c.id === currentCategory.id ? { ...c, name: categoryName } : c
        )
      );
      console.log(`Edited category ${currentCategory.id} in ${type} to "${categoryName}"`);
    } else {
      // This is a mock add.
      const newCategory = { id: Date.now().toString(), name: categoryName };
      setCategories([...categories, newCategory]);
      console.log(`Added new category "${categoryName}" to ${type}`);
    }
    setIsDialogOpen(false);
  };

  return (
    <>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-medium">{type} Categories</h3>
        <Button variant="outline" size="sm" onClick={handleAdd}>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add Category
        </Button>
      </div>
      <div className="rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Category Name</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {categories.map((category) => (
              <TableRow key={category.id}>
                <TableCell>{category.name}</TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="icon" onClick={() => handleEdit(category)}>
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{currentCategory ? 'Edit' : 'Add'} {type} Category</DialogTitle>
            <DialogDescription>
              {currentCategory ? 'Update the name for this category.' : `Enter the name for the new ${type} category.`}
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
              />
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
};


export default function CategoryManagementSettings() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Category Management</CardTitle>
        <CardDescription>
          Define the structure of your farm by creating and managing categories for different modules.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Accordion type="single" collapsible className="w-full" defaultValue="item-1">
          <AccordionItem value="item-1">
            <AccordionTrigger>Inventory</AccordionTrigger>
            <AccordionContent>
                <CategorySection type="Inventory" />
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2">
            <AccordionTrigger>Assets</AccordionTrigger>
            <AccordionContent>
                <CategorySection type="Assets" />
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-3">
            <AccordionTrigger>Locations</AccordionTrigger>
            <AccordionContent>
                <CategorySection type="Locations" />
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-4">
            <AccordionTrigger>Ventures</AccordionTrigger>
            <AccordionContent>
                <CategorySection type="Ventures" />
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </CardContent>
    </Card>
  );
}
