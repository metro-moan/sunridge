'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { MoreHorizontal, UserPlus } from 'lucide-react';
import { UserDialog, type UserFormValues } from './user-dialog';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

// --- Mock Data (in a real app, this would come from Firestore) ---

type User = {
  id: string;
  personnelId: string;
  email: string;
  username: string;
  roleIds: string[];
  isActive: boolean;
};

type Personnel = {
  id: string;
  fullName: string;
};

type Role = {
  id: string;
  roleName: string;
};

const mockPersonnel: Personnel[] = [
  { id: 'per1', fullName: 'John Doe' },
  { id: 'per2', fullName: 'Jane Smith' },
  { id: 'per3', fullName: 'Mike Ross' },
];

const mockRoles: Role[] = [
  { id: 'admin', roleName: 'Admin' },
  { id: 'manager', roleName: 'Manager' },
  { id: 'viewer', roleName: 'Viewer' },
];

const mockUsers: User[] = [
  { id: 'user1', personnelId: 'per1', email: 'john.d@sunridge.pro', username: 'johndoe', roleIds: ['admin'], isActive: true },
  { id: 'user2', personnelId: 'per2', email: 'jane.s@sunridge.pro', username: 'janesmith', roleIds: ['manager'], isActive: true },
  { id: 'user3', personnelId: 'per3', email: 'mike.r@sunridge.pro', username: 'mikeross', roleIds: ['viewer'], isActive: false },
];

// --- Users Tab Component ---
export default function UsersTab() {
  const [users, setUsers] = useState<User[]>(mockUsers);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);

  const handleInviteUser = () => {
    setEditingUser(null);
    setIsDialogOpen(true);
  };

  const handleEditUser = (user: User) => {
    setEditingUser(user);
    setIsDialogOpen(true);
  };

  const handleSaveUser = (data: UserFormValues) => {
    if (editingUser) {
      // Update existing user
      const updatedUser = { ...editingUser, ...data };
      setUsers(users.map(u => u.id === editingUser.id ? updatedUser : u));
      console.log("Updating user:", updatedUser);
    } else {
      // Invite new user (simulated)
      const newUser: User = {
        id: `user-${Date.now()}`,
        ...data,
      };
      setUsers([...users, newUser]);
      console.log("Inviting new user:", newUser);
    }
  };
  
  const handleToggleActivation = (user: User) => {
      setUsers(users.map(u => u.id === user.id ? { ...u, isActive: !u.isActive } : u));
  };

  const getPersonnelName = (personnelId: string) => {
    return mockPersonnel.find(p => p.id === personnelId)?.fullName || 'N/A';
  };

  const getRoleNames = (roleIds: string[]) => {
    return roleIds.map(id => mockRoles.find(r => r.id === id)?.roleName).filter(Boolean).join(', ');
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <div className="w-1/3">
            <Input placeholder="Search users by name or email..." />
        </div>
        <Button onClick={handleInviteUser}>
          <UserPlus className="mr-2 h-4 w-4" />
          Invite New User
        </Button>
      </div>
      <div className="border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>User</TableHead>
              <TableHead>Personnel</TableHead>
              <TableHead>Roles</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.map((user) => (
              <TableRow key={user.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarImage src={`https://placehold.co/100x100.png`} alt={user.username} data-ai-hint="person" />
                      <AvatarFallback>{user.username.charAt(0).toUpperCase()}</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-medium">{user.username}</div>
                      <div className="text-sm text-muted-foreground">{user.email}</div>
                    </div>
                  </div>
                </TableCell>
                <TableCell>{getPersonnelName(user.personnelId)}</TableCell>
                <TableCell>{getRoleNames(user.roleIds)}</TableCell>
                <TableCell>
                  <Badge variant={user.isActive ? 'secondary' : 'outline'} className={user.isActive ? 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300' : ''}>
                    {user.isActive ? 'Active' : 'Inactive'}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="sm" onClick={() => handleEditUser(user)}>Edit</Button>
                   <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button variant="ghost" size="sm" className={user.isActive ? "text-destructive" : ""}>{user.isActive ? 'Deactivate' : 'Activate'}</Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                          <AlertDialogDescription>
                            This will {user.isActive ? 'deactivate' : 'reactivate'} the user account for {user.username}. They will {user.isActive ? 'lose' : 'regain'} access to the system.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction onClick={() => handleToggleActivation(user)}>Continue</AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <UserDialog
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        onSave={handleSaveUser}
        user={editingUser}
        personnelList={mockPersonnel}
        rolesList={mockRoles}
      />
    </div>
  );
}
