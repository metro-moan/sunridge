'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { PlusCircle } from 'lucide-react';
import { RoleDialog, type RoleFormValues } from './role-dialog';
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

type Role = {
  id: string;
  roleName: string;
  description?: string;
  permissions: string[];
};

export const mockPermissions = [
  { value: 'users.manage', label: 'Manage Users' },
  { value: 'roles.manage', label: 'Manage Roles' },
  { value: 'dashboard.view', label: 'View Dashboard' },
  { value: 'store.manage', label: 'Manage Store' },
  { value: 'reports.view_financial', label: 'View Financial Reports' },
  { value: 'assets.manage', label: 'Manage Assets' },
];

const mockRoles: Role[] = [
  { id: 'admin', roleName: 'Admin', description: 'Full system access', permissions: ['users.manage', 'roles.manage', 'dashboard.view', 'store.manage', 'reports.view_financial', 'assets.manage'] },
  { id: 'manager', roleName: 'Manager', description: 'Can manage store and view reports', permissions: ['dashboard.view', 'store.manage', 'reports.view_financial', 'assets.manage'] },
  { id: 'viewer', roleName: 'Viewer', description: 'Read-only access to dashboard', permissions: ['dashboard.view'] },
];

// --- Roles Tab Component ---
export default function RolesTab() {
  const [roles, setRoles] = useState<Role[]>(mockRoles);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingRole, setEditingRole] = useState<Role | null>(null);

  const handleCreateRole = () => {
    setEditingRole(null);
    setIsDialogOpen(true);
  };

  const handleEditRole = (role: Role) => {
    setEditingRole(role);
    setIsDialogOpen(true);
  };

  const handleSaveRole = (data: RoleFormValues) => {
    if (editingRole) {
      // Update existing role
      const updatedRole = { ...editingRole, ...data };
      setRoles(roles.map(r => r.id === editingRole.id ? updatedRole : r));
      console.log("Updating role:", updatedRole);
    } else {
      // Create new role
      const newRole: Role = { ...data };
      setRoles([...roles, newRole]);
      console.log("Creating new role:", newRole);
    }
  };

  const handleDeleteRole = (roleId: string) => {
    // In a real app, check if role is in use first
    setRoles(roles.filter(r => r.id !== roleId));
  };
  
  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Button onClick={handleCreateRole}>
          <PlusCircle className="mr-2 h-4 w-4" />
          Create New Role
        </Button>
      </div>
      <div className="border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Role Name</TableHead>
              <TableHead>Description</TableHead>
              <TableHead>Permissions</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {roles.map((role) => (
              <TableRow key={role.id}>
                <TableCell className="font-medium">{role.roleName}</TableCell>
                <TableCell className="text-muted-foreground">{role.description}</TableCell>
                <TableCell>
                  <div className="flex flex-wrap gap-1">
                    {role.permissions.slice(0, 3).map(p => <Badge key={p} variant="secondary">{p}</Badge>)}
                    {role.permissions.length > 3 && <Badge variant="outline">+{role.permissions.length - 3} more</Badge>}
                  </div>
                </TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="sm" onClick={() => handleEditRole(role)}>Edit</Button>
                  <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button variant="ghost" size="sm" className="text-destructive">Delete</Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                          <AlertDialogDescription>
                            This will permanently delete the "{role.roleName}" role. This action cannot be undone.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction onClick={() => handleDeleteRole(role.id)}>Continue</AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      <RoleDialog
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        onSave={handleSaveRole}
        role={editingRole}
      />
    </div>
  );
}
