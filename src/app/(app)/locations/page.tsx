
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
import { MapPin } from 'lucide-react';

// A simple in-memory store for notes, keyed by location id.
// In a real app, this would come from a database.
const locationNotes: Record<string, string[]> = {
  loc1: ['First inspection completed.', 'Check for drainage issues after rain.'],
  loc2: ['New milking machines installed.'],
};


export default function LocationsPage() {
  const [selectedLocation, setSelectedLocation] = useState<Category | null>(mockCategories.Locations[0] || null);
  const [notes, setNotes] = useState<Record<string, string[]>>(locationNotes);
  const [newNote, setNewNote] = useState('');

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
  
  const slugify = (text: string) => text.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]+/g, '');


  return (
    <div className="grid md:grid-cols-[280px_1fr] gap-8">
      <aside>
        <h2 className="text-xl font-bold font-headline mb-4">All Locations</h2>
        <div className="flex flex-col gap-1">
          {mockCategories.Locations.map((location) => (
            <Button
              key={location.id}
              variant="ghost"
              className={cn(
                'justify-start gap-3 px-3',
                selectedLocation?.id === location.id && 'bg-accent text-accent-foreground'
              )}
              onClick={() => setSelectedLocation(location)}
            >
              <location.icon className="h-5 w-5 text-muted-foreground" />
              {location.name}
            </Button>
          ))}
        </div>
      </aside>

      <main>
        {selectedLocation ? (
          <Card>
            <CardHeader>
              <CardTitle className="font-headline flex items-center gap-3">
                 <selectedLocation.icon className="h-6 w-6" />
                 {selectedLocation.name}
              </CardTitle>
              <CardDescription>
                View details and notes for this location. For full details, <Link href={`/locations/${slugify(selectedLocation.name)}`} className="underline">go to the dedicated page</Link>.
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
