
'use client';

import { useState, useEffect } from 'react';
import type { Category } from '@/lib/data';
import { mockCategories } from '@/lib/data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { cn, singularize } from '@/lib/utils';
import { Package, ArrowLeft } from 'lucide-react';
import { useAppDispatch } from '@/contexts/app-context'; // Updated hook
import { ScrollArea } from '@/components/ui/scroll-area';

// This is the "dedicated page" view.
function InventoryDetailView({ item, onBack }: { item: Category; onBack: () => void }) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="font-headline flex items-center gap-3">
            <item.icon className="h-6 w-6" />
            {item.name}
          </CardTitle>
          <Button variant="outline" size="sm" onClick={onBack}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Overview
          </Button>
        </div>
        <CardDescription>Full details and history for {item.name}.</CardDescription>
      </CardHeader>
      <CardContent>
        <p>Dynamic content for the {item.name} inventory category will go here.</p>
      </CardContent>
    </Card>
  );
}

// This is the main page component.
export default function InventoryPage() {
  const { setAddNewButtonText, setIsOverviewPage } = useAppDispatch();
  const [isDetailView, setIsDetailView] = useState(false);
  const [selectedInventory, setSelectedInventory] = useState<Category | null>(null);
  const [notes, setNotes] = useState<Record<string, string[]>>({});
  const [newNote, setNewNote] = useState('');

  // Update context based on selection and view state
  useEffect(() => {
    const baseName = 'Inventory Item';
    const newText = `Add New ${selectedInventory ? singularize(selectedInventory.name) : baseName}`;
    setAddNewButtonText(newText);
    
    // Keep the "Add New" button expanded in both overview and detail views
    setIsOverviewPage(true);

    return () => {
      setIsOverviewPage(false);
      setAddNewButtonText('Add New');
    };
  }, [selectedInventory, setAddNewButtonText, isDetailView, setIsOverviewPage]);

  const handleAddNote = () => {
    if (selectedInventory && newNote.trim()) {
      const inventoryId = selectedInventory.id;
      const updatedNotes = {
        ...notes,
        [inventoryId]: [...(notes[inventoryId] || []), newNote.trim()],
      };
      setNotes(updatedNotes);
      setNewNote('');
    }
  };
  
  // This function handles switching between items
  const handleInventorySelection = (item: Category) => {
    if (isDetailView && selectedInventory?.id !== item.id) {
        setSelectedInventory(item);
    } else {
        setSelectedInventory(item);
        setIsDetailView(false);
    }
  }

  return (
    <div className={cn(
        "grid md:grid-cols-[280px_1fr] gap-8 transition-all duration-300 ease-in-out md:h-[calc(100vh-104px)]",
        isDetailView && "md:grid-cols-[100px_1fr]"
      )}>
      <aside className="flex flex-col overflow-hidden">
        <div className="flex-shrink-0">
          <h2 className={cn("text-xl font-bold font-headline mb-4 px-3", isDetailView && "sr-only")}>All Inventory Categories</h2>
        </div>
        <ScrollArea className="flex-1">
          <div className="flex flex-col gap-1 pr-4">
            {mockCategories.Inventory.map((item) => (
              <Button
                key={item.id}
                variant="ghost"
                className={cn(
                  'justify-start gap-3 px-3 w-full',
                  selectedInventory?.id === item.id && !isDetailView && 'bg-accent text-accent-foreground',
                  isDetailView && 'justify-center'
                )}
                onClick={() => handleInventorySelection(item)}
              >
                <item.icon className="h-5 w-5 text-muted-foreground" />
                <span className={cn("truncate", isDetailView && "sr-only")}>{item.name}</span>
              </Button>
            ))}
          </div>
        </ScrollArea>
      </aside>

      <main className="overflow-y-auto">
        {selectedInventory ? (
          <>
            {isDetailView ? (
              <InventoryDetailView item={selectedInventory} onBack={() => setIsDetailView(false)} />
            ) : (
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="font-headline flex items-center gap-3">
                      <selectedInventory.icon className="h-6 w-6" />
                      {selectedInventory.name}
                    </CardTitle>
                    <Button onClick={() => setIsDetailView(true)}>View Full Details</Button>
                  </div>
                  <CardDescription>
                    View details and notes for this inventory category.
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
                            {(notes[selectedInventory.id] || []).length > 0 ? (
                              notes[selectedInventory.id].map((note, index) => (
                                <p key={index} className="text-sm border-b pb-2 mb-2">{note}</p>
                              ))
                            ) : (
                              <p className="text-sm text-muted-foreground">No notes yet for this inventory category.</p>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </>
        ) : (
          <Card className="flex h-full items-center justify-center min-h-[400px]">
            <CardContent className="text-center text-muted-foreground">
              <Package className="mx-auto h-12 w-12 mb-4" />
              <h2 className="text-xl font-semibold">Select an Inventory Category</h2>
              <p>Choose an inventory category from the list to view its details and notes.</p>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  );
}
