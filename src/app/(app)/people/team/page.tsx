
'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

const mockTeamMembers = [
  { id: '1', name: 'Farmer John Doe', role: 'Manager' },
  { id: '2', name: 'Ms. Tari', role: 'Operations' },
];

type TeamMember = typeof mockTeamMembers[0];

export default function TeamPage() {
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);
  const [notes, setNotes] = useState<Record<string, string[]>>({});
  const [newNote, setNewNote] = useState('');

  const handleSelectMember = (member: TeamMember) => {
    setSelectedMember(member);
    setNewNote('');
  };

  const handleAddNote = () => {
    if (selectedMember && newNote.trim()) {
      const memberId = selectedMember.id;
      setNotes(prev => ({
        ...prev,
        [memberId]: [...(prev[memberId] || []), newNote.trim()],
      }));
      setNewNote('');
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="font-headline">Team Members</CardTitle>
            <CardDescription>Manage your internal team members and their access.</CardDescription>
          </div>
          <Button>
            <PlusCircle className="mr-2 h-4 w-4" />
            Add New Team Member
          </Button>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Role</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockTeamMembers.map((member) => (
                <TableRow 
                  key={member.id} 
                  onClick={() => handleSelectMember(member)}
                  className="cursor-pointer"
                >
                  <TableCell className="font-medium">{member.name}</TableCell>
                  <TableCell>{member.role}</TableCell>
                  <TableCell className="text-right">
                    <Button variant="link" size="sm" onClick={(e) => { e.stopPropagation(); handleSelectMember(member); }}>View Details</Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {selectedMember && (
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Notes for {selectedMember.name}</CardTitle>
            <CardDescription>Details and notes for the selected team member.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="team-member-note-input">Add a new note</Label>
                <Textarea
                  id="team-member-note-input"
                  placeholder="Add a new note about this team member..."
                  rows={3}
                  value={newNote}
                  onChange={(e) => setNewNote(e.target.value)}
                />
                <Button onClick={handleAddNote} disabled={!newNote.trim()}>
                  Add Note
                </Button>
              </div>
              <div className="border rounded-lg p-3 min-h-[100px] space-y-2 bg-muted/50">
                <h4 className="font-medium text-sm">History</h4>
                {(notes[selectedMember.id] || []).length > 0 ? (
                  notes[selectedMember.id].map((note, index) => (
                    <p key={index} className="text-sm border-b pb-2 mb-2">{note}</p>
                  ))
                ) : (
                  <p className="text-sm text-muted-foreground">No notes yet for this team member.</p>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
