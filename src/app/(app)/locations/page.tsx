
'use client';

import { useState, useEffect } from 'react';
import type { Category } from '@/lib/data';
import { mockCategories } from '@/lib/data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { cn, singularize } from '@/lib/utils';
import { MapPin, ArrowLeft } from 'lucide-react';
import { useAppContext } from '@/contexts/app-context';

// This is the "dedicated page" view.
function LocationDetailView({ location, onBack }: { location: Category; onBack: () => void }) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="font-headline flex items-center gap-3">
            <location.icon className="h-6 w-6" />
            {location.name}
          </CardTitle>
          <Button variant="outline" size="sm" onClick={onBack}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Overview
          </Button>
        </div>
        <CardDescription>Full details and history for {location.name}.</CardDescription>
      </CardHeader>
      <CardContent>
        <p>Dynamic content for the {location.name} location category will go here.</p>
      </CardContent>
    </Card>
  );
}

// This is the main page component.
export default function LocationsPage() {
  const { setAddNewButtonText, isDetailView, setIsDetailView, setIsOverviewPage } = useAppContext();
  const [selectedLocation, setSelectedLocation] = useState<Category | null>(null);
  const [notes, setNotes] = useState<Record<string, string[]>>({}); // A simple in-memory store for notes
  const [newNote, setNewNote] = useState('');

  // Update context based on selection and view state
  useEffect(() => {
    const baseName = 'Location';
    const newText = `Add New ${selectedLocation ? singularize(selectedLocation.name) : baseName}`;
    setAddNewButtonText(newText);

    setIsOverviewPage(!isDetailView);

    return () => {
      setIsOverviewPage(false);
      setAddNewButtonText('Add New');
      setIsDetailView(false);
    };
  }, [selectedLocation, setAddNewButtonText, isDetailView, setIsDetailView, setIsOverviewPage]);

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

  // This function handles switching between items
  const handleLocationSelection = (location: Category) => {
    if (isDetailView && selectedLocation?.id !== location.id) {
        setSelectedLocation(location);
    } else {
        setSelectedLocation(location);
        setIsDetailView(false);
    }
  }

  return (
    <div className={cn(
        "grid md:grid-cols-[280px_1fr] gap-8 transition-all duration-300 ease-in-out",
        isDetailView && "md:grid-cols-[100px_1fr]" // This class shrinks the sidebar column
      )}>
      <aside>
        <h2 className={cn("text-xl font-bold font-headline mb-4 px-3", isDetailView && "sr-only")}>All Locations</h2>
        <div className="flex flex-col gap-1">
          {mockCategories.Locations.map((location) => (
            <Button
              key={location.id}
              variant="ghost"
              className={cn(
                'justify-start gap-3 px-3',
                selectedLocation?.id === location.id && 'bg-accent text-accent-foreground',
                isDetailView && 'justify-center' // Center icon when shrunk
              )}
              onClick={() => handleLocationSelection(location)}
            >
              <location.icon className="h-5 w-5 text-muted-foreground" />
              <span className={cn(isDetailView && "sr-only")}>{location.name}</span>
            </Button>
          ))}
        </div>
      </aside>

      <main>
        {selectedLocation ? (
          isDetailView ? (
            // If in detail view, show the detail component
            <LocationDetailView location={selectedLocation} onBack={() => setIsDetailView(false)} />
          ) : (
            // Otherwise, show the overview card with notes
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="font-headline flex items-center gap-3">
                    <selectedLocation.icon className="h-6 w-6" />
                    {selectedLocation.name}
                  </CardTitle>
                  <Button onClick={() => setIsDetailView(true)}>View Full Details</Button>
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
          )
        ) : (
          // The placeholder to show when no item is selected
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
