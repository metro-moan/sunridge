'use client';

import { useState, useEffect } from 'react';
import type { Category } from '@/lib/data';
import { mockCategories } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { cn, singularize } from '@/lib/utils';
import { Tractor } from 'lucide-react';
import { useAppDispatch } from '@/contexts/app-context';
import { ScrollArea } from '@/components/ui/scroll-area';
import { AssetOverviewCard, AssetListView, AssetDetailView, AssetFormView } from '@/components/assets/asset-views';

type View = 'overview' | 'list' | 'detail' | 'form';

export default function AssetsPage() {
  const { setAddNewButtonText, setIsOverviewPage } = useAppDispatch();

  const [selectedAsset, setSelectedAsset] = useState<Category | null>(null);
  const [view, setView] = useState<View>('overview');
  const [currentItemId, setCurrentItemId] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState(false);

  // Update context based on selection
  useEffect(() => {
    const baseName = 'Asset';
    const newText = `Add New ${selectedAsset ? singularize(selectedAsset.name) : baseName}`;
    setAddNewButtonText(newText);
    
    // Keep the "Add New" button expanded
    setIsOverviewPage(true);

    return () => {
      setIsOverviewPage(false);
      setAddNewButtonText('Add New');
    };
  }, [selectedAsset, setAddNewButtonText, setIsOverviewPage]);

  const handleAssetSelection = (asset: Category) => {
    setSelectedAsset(asset);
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
        setSelectedAsset(null); // Deselect asset to go back to initial state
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
    if (!selectedAsset) {
      return (
        <div className="flex h-full items-center justify-center min-h-[400px] text-center text-muted-foreground bg-card rounded-lg">
            <div>
                <Tractor className="mx-auto h-12 w-12 mb-4" />
                <h2 className="text-xl font-semibold">Select an Asset Category</h2>
                <p>Choose an asset category from the list to view its details.</p>
            </div>
        </div>
      );
    }
    
    switch (view) {
        case 'list':
            return <AssetListView category={selectedAsset} onSelectItem={handleViewDetail} onAddItem={handleAddItem} onBack={() => setView('overview')} />;
        case 'detail':
            return <AssetDetailView category={selectedAsset} itemId={currentItemId!} onEdit={handleEditItem} onBack={() => setView('list')} />;
        case 'form':
            return <AssetFormView category={selectedAsset} itemId={currentItemId} onSave={handleSave} onCancel={handleBack} isEditing={isEditing} />;
        case 'overview':
        default:
            return <AssetOverviewCard asset={selectedAsset} onViewDetails={handleViewList} />;
    }
  }

  const isShrunk = view !== 'overview';

  return (
    <div className={cn(
        "grid md:grid-cols-[280px_1fr] gap-8 transition-all duration-300 ease-in-out md:h-[calc(100vh-104px)]",
        isShrunk && 'md:grid-cols-[100px_1fr]'
      )}>
      <aside className="flex flex-col overflow-hidden">
        <h2 className={cn("text-xl font-bold font-headline mb-4 px-3", isShrunk && "sr-only")}>All Asset Categories</h2>
        <ScrollArea className="flex-1">
          <div className="flex flex-col gap-1 pr-4">
            {mockCategories.Assets.map((asset) => (
              <Button
                key={asset.id}
                variant="ghost"
                className={cn(
                  'justify-start gap-3 px-3 w-full',
                  selectedAsset?.id === asset.id && 'bg-accent text-accent-foreground',
                  isShrunk && 'justify-center'
                )}
                onClick={() => handleAssetSelection(asset)}
              >
                <asset.icon className="h-5 w-5 text-muted-foreground" />
                <span className={cn("truncate", isShrunk && "sr-only")}>{asset.name}</span>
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
