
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

// This is the "dedicated page" view.
function AssetDetailView({ asset, onBack }: { asset: Category; onBack: () => void }) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="font-headline flex items-center gap-3">
            <asset.icon className="h-6 w-6" />
            {asset.name}
          </CardTitle>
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
  const { setAddNewButtonText, isDetailView, setIsDetailView, setIsOverviewPage } = useAppContext();
  const [selectedAsset, setSelectedAsset] = useState<Category | null>(null);
  const [notes, setNotes] = useState<Record<string, string[]>>({}); // A simple in-memory store for notes
  const [newNote, setNewNote] = useState('');

  // Update context based on selection and view state
  useEffect(() => {
    const baseName = 'Asset';
    const newText = `Add New ${selectedAsset ? singularize(selectedAsset.name) : baseName}`;
    setAddNewButtonText(newText);
    
    // Let the context know if we are on an overview page
    setIsOverviewPage(!isDetailView);

    // Cleanup function to reset context on unmount
    return () => {
      setIsOverviewPage(false);
      setAddNewButtonText('Add New');
      setIsDetailView(false); // Reset detail view on page change
    };
  }, [selectedAsset, setAddNewButtonText, isDetailView, setIsDetailView, setIsOverviewPage]);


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

  // This function handles switching between items
  const handleAssetSelection = (asset: Category) => {
    if (isDetailView && selectedAsset?.id !== asset.id) {
        // If we are already in the detail view, just switch the selected asset
        setSelectedAsset(asset);
    } else {
        // Otherwise, set the asset and ensure we're back in the overview mode
        setSelectedAsset(asset);
        setIsDetailView(false);
    }
  }

  return (
    <div className={cn(
        "grid md:grid-cols-[280px_1fr] gap-8 transition-all duration-300 ease-in-out",
        isDetailView && "md:grid-cols-[100px_1fr]" // This class shrinks the sidebar column
      )}>
      <aside>
        <h2 className={cn("text-xl font-bold font-headline mb-4 px-3", isDetailView && "sr-only")}>All Asset Categories</h2>
        <div className="flex flex-col gap-1">
          {mockCategories.Assets.map((asset) => (
            <Button
              key={asset.id}
              variant="ghost"
              className={cn(
                'justify-start gap-3 px-3',
                selectedAsset?.id === asset.id && 'bg-accent text-accent-foreground',
                isDetailView && 'justify-center' // Center icon when shrunk
              )}
              onClick={() => handleAssetSelection(asset)}
            >
              <asset.icon className="h-5 w-5 text-muted-foreground" />
              <span className={cn(isDetailView && "sr-only")}>{asset.name}</span>
            </Button>
          ))}
        </div>
      </aside>

      <main>
        {selectedAsset ? (
          isDetailView ? (
            // If in detail view, show the detail component
            <AssetDetailView asset={selectedAsset} onBack={() => setIsDetailView(false)} />
          ) : (
            // Otherwise, show the overview card with notes
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                    <CardTitle className="font-headline flex items-center gap-3">
                    <selectedAsset.icon className="h-6 w-6" />
                    {selectedAsset.name}
                    </CardTitle>
                    {/* The button to trigger the detail view */}
                    <Button onClick={() => setIsDetailView(true)}>View Full Details</Button>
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
          )
        ) : (
          // The placeholder to show when no item is selected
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
