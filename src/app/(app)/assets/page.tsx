
'use client';

import { useState, useEffect } from 'react';
import type { Category } from '@/lib/data';
import { mockCategories } from '@/lib/data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { cn, singularize } from '@/lib/utils';
import { Tractor, ArrowLeft } from 'lucide-react';
import { useAppContext } from '@/contexts/app-context';
import { ScrollArea } from '@/components/ui/scroll-area';

// This is the "dedicated page" view, displayed when isDetailView is true.
function AssetDetailView({ asset, onBack }: { asset: Category; onBack: () => void }) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="font-headline flex items-center gap-3">
            <asset.icon className="h-6 w-6" />
            {asset.name}
          </CardTitle>
          {/* This is the "Back to Overview" button. */}
          {/* Its onClick handler resets the isDetailView state in the parent component. */}
          <Button variant="outline" size="sm" onClick={onBack}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Overview
          </Button>
        </div>
        <CardDescription>Full details and history for {asset.name}.</CardDescription>
      </CardHeader>
      <CardContent>
        <p>Dynamic content for the {asset.name} asset category will go here.</p>
      </CardContent>
    </Card>
  );
}

// This is the main page component.
export default function AssetsPage() {
  const { setAddNewButtonText, setIsOverviewPage } = useAppContext();

  // --- State Variables ---
  // This state now controls the view locally, making it more reliable.
  const [isDetailView, setIsDetailView] = useState(false);
  const [selectedAsset, setSelectedAsset] = useState<Category | null>(null);
  const [notes, setNotes] = useState<Record<string, string[]>>({});
  const [newNote, setNewNote] = useState('');

  // Update context based on selection and view state
  useEffect(() => {
    const baseName = 'Asset';
    const newText = `Add New ${selectedAsset ? singularize(selectedAsset.name) : baseName}`;
    setAddNewButtonText(newText);
    
    // This correctly updates the global context based on the local isDetailView state.
    setIsOverviewPage(!isDetailView);

    console.log('--- useEffect triggered ---');
    console.log('isDetailView:', isDetailView);
    console.log('selectedAsset:', selectedAsset ? `${selectedAsset.name} (ID: ${selectedAsset.id})` : 'null');
    console.log('Context > addNewButtonText set to:', newText);
    console.log('Context > isOverviewPage set to:', !isDetailView);
    console.log('-------------------------');

    // Cleanup function to reset context on unmount
    return () => {
      console.log('--- useEffect cleanup running ---');
      setIsOverviewPage(false);
      setAddNewButtonText('Add New');
      console.log('--- Context reset on unmount ---');
    };
  }, [selectedAsset, setAddNewButtonText, isDetailView, setIsOverviewPage]);

  useEffect(() => {
    console.log(`isDetailView state changed to: ${isDetailView}`);
  }, [isDetailView]);

  useEffect(() => {
      console.log(`selectedAsset state changed to: ${selectedAsset ? selectedAsset.name : 'null'}`);
  }, [selectedAsset]);

  const handleAddNote = () => {
    if (selectedAsset && newNote.trim()) {
      const assetId = selectedAsset.id;
      const updatedNotes = {
        ...notes,
        [assetId]: [...(notes[assetId] || []), newNote.trim()],
      };
      setNotes(updatedNotes);
      setNewNote('');
    }
  };

  // This function handles switching between items.
  const handleAssetSelection = (asset: Category) => {
    console.log(`--- handleAssetSelection called for: ${asset.name} (ID: ${asset.id})`);
    if (isDetailView && selectedAsset?.id !== asset.id) {
        setSelectedAsset(asset);
        console.log('--- State Change: selectedAsset updated while in detail view.');
    } else {
        setSelectedAsset(asset);
        // Always reset to overview when a new item is selected from the sidebar.
        setIsDetailView(false);
        console.log('--- State Change: selectedAsset updated, setting isDetailView to false.');
    }
  }

  return (
    <div className={cn(
        "grid md:grid-cols-[280px_1fr] gap-8 transition-all duration-300 ease-in-out h-[calc(100vh-104px)]",
        isDetailView && "md:grid-cols-[100px_1fr]"
      )}>
      <aside className="flex flex-col">
        <div className="flex-shrink-0">
          <h2 className={cn("text-xl font-bold font-headline mb-4 px-3", isDetailView && "sr-only")}>All Asset Categories</h2>
        </div>
        <ScrollArea className="flex-1">
          <div className="flex flex-col gap-1 pr-4">
            {mockCategories.Assets.map((asset) => (
              <Button
                key={asset.id}
                variant="ghost"
                className={cn(
                  'justify-start gap-3 px-3 w-full',
                  selectedAsset?.id === asset.id && !isDetailView && 'bg-accent text-accent-foreground',
                  isDetailView && 'justify-center'
                )}
                onClick={() => handleAssetSelection(asset)}
              >
                <asset.icon className="h-5 w-5 text-muted-foreground" />
                <span className={cn("truncate", isDetailView && "sr-only")}>{asset.name}</span>
              </Button>
            ))}
          </div>
        </ScrollArea>
      </aside>

      <main className="overflow-y-auto">
        {selectedAsset ? (
          (() => {
            console.log(`--- Rendering main content. isDetailView is currently: ${isDetailView}`);
            if (isDetailView) {
              console.log('--- Rendering: AssetDetailView');
              return (
                <AssetDetailView
                  asset={selectedAsset}
                  onBack={() => {
                    console.log('--- "Back to Overview" button clicked. Current isDetailView:', true);
                    setIsDetailView(false);
                  }}
                />
              );
            } else {
              console.log('--- Rendering: Overview Card');
              return (
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="font-headline flex items-center gap-3">
                        <selectedAsset.icon className="h-6 w-6" />
                        {selectedAsset.name}
                      </CardTitle>
                      <Button onClick={() => {
                        console.log('--- "View Full Details" clicked. Current isDetailView:', isDetailView);
                        setIsDetailView(true);
                      }}>View Full Details</Button>
                    </div>
                    <CardDescription>
                      View details and notes for this asset category.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      <div>
                        <h3 className="font-semibold mb-2">Notes</h3>
                        <div className="space-y-4">
                          <div className="space-y-2">
                            <Label htmlFor="new-note">Add a new note</Label>
                            <Textarea
                              id="new-note"
                              placeholder="Type your note here..."
                              value={newNote}
                              onChange={(e) => setNewNote(e.target.value)}
                            />
                            <Button onClick={handleAddNote} disabled={!newNote.trim()}>Add Note</Button>
                          </div>
                          <div className="space-y-3">
                            <h4 className="font-medium text-sm">History</h4>
                            <div className="border rounded-lg p-3 min-h-[100px] space-y-2 bg-muted/50">
                              {(notes[selectedAsset.id] || []).length > 0 ? (
                                notes[selectedAsset.id].map((note, index) => (
                                  <p key={index} className="text-sm border-b pb-2 mb-2">{note}</p>
                                ))
                              ) : (
                                <p className="text-sm text-muted-foreground">No notes yet for this asset category.</p>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            }
          })()
        ) : (
          <Card className="flex h-full items-center justify-center min-h-[400px]">
            <CardContent className="text-center text-muted-foreground">
              <Tractor className="mx-auto h-12 w-12 mb-4" />
              <h2 className="text-xl font-semibold">Select an Asset Category</h2>
              <p>Choose an asset category from the list to view its details and notes.</p>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  );
}
