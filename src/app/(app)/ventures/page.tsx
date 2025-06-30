
'use client';

import { useState, useEffect } from 'react';
import type { Category } from '@/lib/data';
import { mockCategories } from '@/lib/data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { cn, singularize } from '@/lib/utils';
import { Briefcase, ArrowLeft } from 'lucide-react';
import { useAppContext } from '@/contexts/app-context';

// This is the "dedicated page" view.
function VentureDetailView({ venture, onBack }: { venture: Category; onBack: () => void }) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="font-headline flex items-center gap-3">
            <venture.icon className="h-6 w-6" />
            {venture.name}
          </CardTitle>
          <Button variant="outline" size="sm" onClick={onBack}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Overview
          </Button>
        </div>
        <CardDescription>Full details and history for {venture.name}.</CardDescription>
      </CardHeader>
      <CardContent>
        <p>Dynamic content for the {venture.name} venture category will go here.</p>
      </CardContent>
    </Card>
  );
}

// This is the main page component.
export default function VenturesPage() {
  const { setAddNewButtonText, isDetailView, setIsDetailView, setIsOverviewPage } = useAppContext();
  const [selectedVenture, setSelectedVenture] = useState<Category | null>(null);
  const [notes, setNotes] = useState<Record<string, string[]>>({}); // A simple in-memory store for notes
  const [newNote, setNewNote] = useState('');

  // Update context based on selection and view state
  useEffect(() => {
    const baseName = 'Venture';
    const newText = `Add New ${selectedVenture ? singularize(selectedVenture.name) : baseName}`;
    setAddNewButtonText(newText);

    setIsOverviewPage(!isDetailView);

    return () => {
      setIsOverviewPage(false);
      setAddNewButtonText('Add New');
      setIsDetailView(false);
    };
  }, [selectedVenture, setAddNewButtonText, isDetailView, setIsDetailView, setIsOverviewPage]);

  const handleAddNote = () => {
    if (selectedVenture && newNote.trim()) {
      const ventureId = selectedVenture.id;
      const updatedNotes = {
        ...notes,
        [ventureId]: [...(notes[ventureId] || []), newNote.trim()],
      };
      setNotes(updatedNotes);
      setNewNote('');
    }
  };

  // This function handles switching between items
  const handleVentureSelection = (venture: Category) => {
    if (isDetailView && selectedVenture?.id !== venture.id) {
        setSelectedVenture(venture);
    } else {
        setSelectedVenture(venture);
        setIsDetailView(false);
    }
  }

  return (
    <div className={cn(
        "grid md:grid-cols-[280px_1fr] gap-8 transition-all duration-300 ease-in-out",
        isDetailView && "md:grid-cols-[100px_1fr]" // This class shrinks the sidebar column
      )}>
      <aside>
        <h2 className={cn("text-xl font-bold font-headline mb-4 px-3", isDetailView && "sr-only")}>All Venture Categories</h2>
        <div className="flex flex-col gap-1">
          {mockCategories.Ventures.map((venture) => (
            <Button
              key={venture.id}
              variant="ghost"
              className={cn(
                'justify-start gap-3 px-3',
                selectedVenture?.id === venture.id && 'bg-accent text-accent-foreground',
                isDetailView && 'justify-center' // Center icon when shrunk
              )}
              onClick={() => handleVentureSelection(venture)}
            >
              <venture.icon className="h-5 w-5 text-muted-foreground" />
              <span className={cn(isDetailView && "sr-only")}>{venture.name}</span>
            </Button>
          ))}
        </div>
      </aside>

      <main>
        {selectedVenture ? (
          isDetailView ? (
            // If in detail view, show the detail component
            <VentureDetailView venture={selectedVenture} onBack={() => setIsDetailView(false)} />
          ) : (
            // Otherwise, show the overview card with notes
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="font-headline flex items-center gap-3">
                    <selectedVenture.icon className="h-6 w-6" />
                    {selectedVenture.name}
                  </CardTitle>
                  <Button onClick={() => setIsDetailView(true)}>View Full Details</Button>
                </div>
                <CardDescription>
                  View details and notes for this venture category.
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
                          {(notes[selectedVenture.id] || []).length > 0 ? (
                            notes[selectedVenture.id].map((note, index) => (
                              <p key={index} className="text-sm border-b pb-2 mb-2">{note}</p>
                            ))
                          ) : (
                            <p className="text-sm text-muted-foreground">No notes yet for this venture category.</p>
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
              <Briefcase className="mx-auto h-12 w-12 mb-4" />
              <h2 className="text-xl font-semibold">Select a Venture Category</h2>
              <p>Choose a venture category from the list to view its details and notes.</p>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  );
}
