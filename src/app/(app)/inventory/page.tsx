'use client';

import { useState, useEffect } from 'react';
import type { Category } from '@/lib/data';
import { mockCategories } from '@/lib/data';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { cn, singularize } from '@/lib/utils';
import { Package } from 'lucide-react';
import { useAppDispatch } from '@/contexts/app-context';
import { ScrollArea } from '@/components/ui/scroll-area';
import { InventoryOverviewCard, InventoryListView, InventoryDetailView, InventoryFormView } from '@/components/inventory/inventory-views';

type View = 'overview' | 'list' | 'detail' | 'form';

export default function InventoryPage() {
  const { setAddNewButtonText, setIsOverviewPage } = useAppDispatch();
  const [selectedInventory, setSelectedInventory] = useState<Category | null>(null);
  
  const [view, setView] = useState<View>('overview');
  const [currentItemId, setCurrentItemId] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState(false);


  // Update context based on selection
  useEffect(() => {
    const baseName = 'Inventory Item';
    const newText = `Add New ${selectedInventory ? singularize(selectedInventory.name) : baseName}`;
    setAddNewButtonText(newText);
    
    setIsOverviewPage(true);

    return () => {
      setIsOverviewPage(false);
      setAddNewButtonText('Add New');
    };
  }, [selectedInventory, setAddNewButtonText, setIsOverviewPage]);

  const handleInventorySelection = (item: Category) => {
    setSelectedInventory(item);
    setView('overview'); // Reset to overview when category changes
    setCurrentItemId(null);
  }

  const handleViewList = () => setView('list');
  const handleViewDetail = (itemId: string) => {
    setCurrentItemId(itemId);
    setView('detail');
  };
  const handleAddItem = () => {
    setIsEditing(false);
    setCurrentItemId(null);
    setView('form');
  };
  const handleEditItem = (itemId: string) => {
    setIsEditing(true);
    setCurrentItemId(itemId);
    setView('form');
  };
  const handleBack = () => {
    if (view === 'detail') setView('list');
    else if (view === 'list' || view === 'overview') {
        setSelectedInventory(null);
        setView('overview');
    }
    else if (view === 'form' && currentItemId) setView('detail');
    else if (view === 'form' && !currentItemId) setView('list');
    else setView('overview');
  };
  const handleSave = () => {
      setView(isEditing ? 'detail' : 'list');
  }

  const renderRightColumn = () => {
    if (!selectedInventory) {
      return (
        <Card className="flex h-full items-center justify-center min-h-[400px]">
            <CardContent className="text-center text-muted-foreground">
              <Package className="mx-auto h-12 w-12 mb-4" />
              <h2 className="text-xl font-semibold">Select an Inventory Category</h2>
              <p>Choose an inventory category from the list to view its details.</p>
            </CardContent>
          </Card>
      );
    }
    
    switch (view) {
        case 'list':
            return <InventoryListView category={selectedInventory} onSelectItem={handleViewDetail} onAddItem={handleAddItem} onBack={() => setView('overview')} />;
        case 'detail':
            return <InventoryDetailView category={selectedInventory} itemId={currentItemId!} onEdit={handleEditItem} onBack={() => setView('list')} />;
        case 'form':
            return <InventoryFormView category={selectedInventory} itemId={currentItemId} onSave={handleSave} onCancel={handleBack} isEditing={isEditing} />;
        case 'overview':
        default:
            return <InventoryOverviewCard inventory={selectedInventory} onViewDetails={handleViewList} />;
    }
  }

  const isShrunk = view !== 'overview';

  return (
    <div className={cn(
        "grid md:grid-cols-[280px_1fr] gap-8 transition-all duration-300 ease-in-out md:h-[calc(100vh-104px)]",
        isShrunk && "md:grid-cols-[100px_1fr]"
      )}>
      <aside className="flex flex-col overflow-hidden">
        <h2 className={cn("text-xl font-bold font-headline mb-4 px-3", isShrunk && "sr-only")}>All Inventory Categories</h2>
        <ScrollArea className="flex-1">
          <div className="flex flex-col gap-1 pr-4">
            {mockCategories.Inventory.map((item) => (
              <Button
                key={item.id}
                variant="ghost"
                className={cn(
                  'justify-start gap-3 px-3 w-full',
                  selectedInventory?.id === item.id && 'bg-accent text-accent-foreground',
                  isShrunk && 'justify-center'
                )}
                onClick={() => handleInventorySelection(item)}
              >
                <item.icon className="h-5 w-5 text-muted-foreground" />
                <span className={cn("truncate", isShrunk && "sr-only")}>{item.name}</span>
              </Button>
            ))}
          </div>
        </ScrollArea>
      </aside>

      <main className="overflow-y-auto">
        {renderRightColumn()}
      </main>
    </div>
  );
}
