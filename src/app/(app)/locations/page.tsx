'use client';

import { useState, useEffect } from 'react';
import type { Category } from '@/lib/data';
import { mockCategories } from '@/lib/data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { cn, singularize } from '@/lib/utils';
import { MapPin } from 'lucide-react';
import { useAppDispatch } from '@/contexts/app-context';
import { ScrollArea } from '@/components/ui/scroll-area';
import Link from 'next/link';

export default function LocationsPage() {
  const { setAddNewButtonText, setIsOverviewPage } = useAppDispatch();
  const [selectedLocation, setSelectedLocation] = useState<Category | null>(null);
  const [notes, setNotes] = useState<Record<string, string[]>>({});
  const [newNote, setNewNote] = useState('');

  // Update context based on selection
  useEffect(() => {
    const baseName = 'Location';
    const newText = `Add New ${selectedLocation ? singularize(selectedLocation.name) : baseName}`;
    setAddNewButtonText(newText);
    
    setIsOverviewPage(true);

    return () => {
      setIsOverviewPage(false);
      setAddNewButtonText('Add New');
    };
  }, [selectedLocation, setAddNewButtonText, setIsOverviewPage]);

  const handleAddNote = () => {
    if (selectedLocation && newNote.trim()) {
      const locationId = selectedLocation.id;
      const updatedNotes = {
        ...notes,
        [locationId]: [...(notes[locationId] || []), newNote.trim()],
      };
      setNotes(updatedNotes);
      setNewNote('');
    }
  };

  const handleLocationSelection = (location: Category) => {
    setSelectedLocation(location);
  }

  return (
    <div className={cn(
        "grid md:grid-cols-[280px_1fr] gap-8 transition-all duration-300 ease-in-out md:h-[calc(100vh-104px)]"
      )}>
      <aside className="flex flex-col overflow-hidden">
        <h2 className="text-xl font-bold font-headline mb-4 px-3">All Locations</h2>
        <ScrollArea className="flex-1">
          <div className="flex flex-col gap-1 pr-4">
            {mockCategories.Locations.map((location) => (
              <Button
                key={location.id}
                variant="ghost"
                className={cn(
                  'justify-start gap-3 px-3 w-full',
                  selectedLocation?.id === location.id && 'bg-accent text-accent-foreground'
                )}
                onClick={() => handleLocationSelection(location)}
              >
                <location.icon className="h-5 w-5 text-muted-foreground" />
                <span className="truncate">{location.name}</span>
              </Button>
            ))}
          </div>
        </ScrollArea>
      </aside>

      <main className="overflow-y-auto">
        {selectedLocation ? (
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="font-headline flex items-center gap-3">
                  <selectedLocation.icon className="h-6 w-6" />
                  {selectedLocation.name}
                </CardTitle>
                <Button asChild>
                  <Link href={`/locations/${selectedLocation.slug}`}>View Full Details</Link>
                </Button>
              </div>
              <CardDescription>
                View details and notes for this location.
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
                        {(notes[selectedLocation.id] || []).length > 0 ? (
                          notes[selectedLocation.id].map((note, index) => (
                            <p key={index} className="text-sm border-b pb-2 mb-2">{note}</p>
                          ))
                        ) : (
                          <p className="text-sm text-muted-foreground">No notes yet for this location.</p>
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
              <MapPin className="mx-auto h-12 w-12 mb-4" />
              <h2 className="text-xl font-semibold">Select a Location</h2>
              <p>Choose a location from the list to view its details and notes.</p>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  );
}
