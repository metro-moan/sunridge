import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Users, ShieldCheck } from 'lucide-react';
import UsersTab from './users-tab';
import RolesTab from './roles-tab';

export default function UserManagementSettings() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>User & Access Management</CardTitle>
        <CardDescription>
          Invite and manage system users, and define roles and permissions for the application.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="users" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="users">
              <Users className="mr-2 h-4 w-4" />
              Users
            </TabsTrigger>
            <TabsTrigger value="roles">
              <ShieldCheck className="mr-2 h-4 w-4" />
              Roles & Permissions
            </TabsTrigger>
          </TabsList>
          <TabsContent value="users" className="mt-6">
            <UsersTab />
          </TabsContent>
          <TabsContent value="roles" className="mt-6">
            <RolesTab />
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
