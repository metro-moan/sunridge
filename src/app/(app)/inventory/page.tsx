'use client';

import { useState } from 'react';
import Link from 'next/link';
import { mockCategories } from '@/lib/data';
import type { Category } from '@/lib/data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import { Package } from 'lucide-react';

// A simple in-memory store for notes, keyed by inventory id.
// In a real app, this would come from a database.
const inventoryNotes: Record<string, string[]> = {
  inv1: ['Restocked on 10th July.', 'Check stock levels by end of week.'],
  inv2: ['New supplier quote received.'],
};


export default function InventoryPage() {
  const [selectedInventory, setSelectedInventory] = useState<Category | null>(mockCategories.Inventory[0] || null);
  const [notes, setNotes] = useState<Record<string, string[]>>(inventoryNotes);
  const [newNote, setNewNote] = useState('');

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
  
  const slugify = (text: string) => text.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]+/g, '');


  return (
    <div className="grid md:grid-cols-[280px_1fr] gap-8">
      <aside>
        <h2 className="text-xl font-bold font-headline mb-4">All Inventory Categories</h2>
        <div className="flex flex-col gap-1">
          {mockCategories.Inventory.map((item) => (
            <Button
              key={item.id}
              variant="ghost"
              className={cn(
                'justify-start gap-3 px-3',
                selectedInventory?.id === item.id && 'bg-accent text-accent-foreground'
              )}
              onClick={() => setSelectedInventory(item)}
            >
              <item.icon className="h-5 w-5 text-muted-foreground" />
              {item.name}
            </Button>
          ))}
        </div>
      </aside>

      <main>
        {selectedInventory ? (
          <Card>
            <CardHeader>
              <CardTitle className="font-headline flex items-center gap-3">
                 <selectedInventory.icon className="h-6 w-6" />
                 {selectedInventory.name}
              </CardTitle>
              <CardDescription>
                View details and notes for this inventory category. For full details, <Link href={`/inventory/${slugify(selectedInventory.name)}`} className="underline">go to the dedicated page</Link>.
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
