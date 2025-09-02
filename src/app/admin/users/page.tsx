
'use client';

import * as React from 'react';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
  } from '@/components/ui/dropdown-menu';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MoreHorizontal, PlusCircle, Search, Upload, CheckCircle, XCircle } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { UserFormDialog, UserFormValues } from '@/components/admin/users/user-form-dialog';
import { DeleteUserDialog } from '@/components/admin/users/delete-user-dialog';
import { useToast } from '@/hooks/use-toast';
import * as XLSX from 'xlsx';
import { format } from 'date-fns';
import { Skeleton } from '@/components/ui/skeleton';
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from '@/components/ui/pagination';
import { ViewUserLogsDialog } from '@/components/admin/users/view-logs-dialog';


const generateDummyUsers = () => {
    const users = [];
    // 1 Admin
    users.push({
        id: 'user_admin_1',
        name: 'Admin User',
        email: 'admin@example.com',
        role: 'Admin',
        status: 'Active',
        lastLogin: '2024-10-26 09:00 AM',
        avatar: 'https://i.pravatar.cc/150?u=admin',
        password: 'adminpassword123',
    });

    // 5 Instructors
    for (let i = 1; i <= 5; i++) {
        users.push({
            id: `user_inst_${i}`,
            name: `Instructor ${i}`,
            email: `instructor${i}@example.com`,
            role: 'Instructor',
            status: i <= 3 ? 'Active' : 'Inactive', // Make some pending
            lastLogin: `2024-10-25 10:${i}0 AM`,
            avatar: `https://i.pravatar.cc/150?u=instructor${i}`,
            password: `instrpassword${i}`,
        });
    }

    // 14 Learners
    for (let i = 1; i <= 14; i++) {
        users.push({
            id: `user_learn_${i}`,
            name: `Learner ${i}`,
            email: `learner${i}@example.com`,
            role: 'Student',
            status: 'Active',
            lastLogin: `2024-10-24 08:${i}0 AM`,
            avatar: `https://i.pravatar.cc/150?u=learner${i}`,
            password: `learnerpassword${i}`,
        });
    }

    return users;
};

type User = ReturnType<typeof generateDummyUsers>[0];
const ITEMS_PER_PAGE = 10;


export default function AdminUsersPage() {
  const [users, setUsers] = React.useState<User[]>([]);
  const [filteredUsers, setFilteredUsers] = React.useState<User[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);
  const [selectedUser, setSelectedUser] = React.useState<User | null>(null);
  const [isFormOpen, setIsFormOpen] = React.useState(false);
  const [isDeleteAlertOpen, setIsDeleteAlertOpen] = React.useState(false);
  const [isLogsOpen, setIsLogsOpen] = React.useState(false);
  const { toast } = useToast();
  const [currentPage, setCurrentPage] = React.useState(1);
  const [searchQuery, setSearchQuery] = React.useState('');

  React.useEffect(() => {
    // Simulate fetching users
    const timer = setTimeout(() => {
        const dummyUsers = generateDummyUsers();
        setUsers(dummyUsers);
        setFilteredUsers(dummyUsers);
        setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  React.useEffect(() => {
    const lowercasedQuery = searchQuery.toLowerCase();
    const filtered = users.filter(user =>
      user.name.toLowerCase().includes(lowercasedQuery) ||
      user.email.toLowerCase().includes(lowercasedQuery)
    );
    setFilteredUsers(filtered);
    setCurrentPage(1); // Reset to first page on new search
  }, [searchQuery, users]);


  const totalPages = Math.ceil(filteredUsers.length / ITEMS_PER_PAGE);
  const paginatedUsers = filteredUsers.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const handleAddUser = () => {
    setSelectedUser(null);
    setIsFormOpen(true);
  };

  const handleEditUser = (user: User) => {
    setSelectedUser(user);
    setIsFormOpen(true);
  };
  
  const handleDeleteUser = (user: User) => {
    setSelectedUser(user);
    setIsDeleteAlertOpen(true);
  };

  const handleViewLogs = (user: User) => {
    setSelectedUser(user);
    setIsLogsOpen(true);
  };
  
  const handleApproveInstructor = (user: User) => {
    setUsers(users.map(u => u.id === user.id ? { ...u, status: 'Active' } : u));
    toast({ title: "Instructor Approved", description: `${user.name} is now an active instructor.` });
  };
  
  const handleRejectInstructor = (user: User) => {
    setUsers(users.map(u => u.id === user.id ? { ...u, status: 'Rejected' } : u));
    toast({ title: "Instructor Rejected", description: `${user.name}'s request has been rejected.`, variant: 'destructive' });
  };

  const onUserFormSave = (data: UserFormValues) => {
    // NOTE: In a real app, password hashing would happen on the server.
    // For this dev environment, we are saving plain text.
    if (selectedUser) {
        // Update user
        setUsers(users.map(u => u.id === selectedUser.id ? { ...u, ...data, role: data.role as string, password: data.password ? data.password : u.password } : u));
        toast({ title: "User updated successfully!"});
    } else {
        // Add new user
        const newUser: User = {
            id: `user_new_${Date.now()}`,
            ...data,
            password: data.password || 'password123', // Default password if not provided
            role: data.role as string,
            status: 'Active',
            lastLogin: new Date().toLocaleDateString(),
            avatar: `https://i.pravatar.cc/150?u=${Date.now()}`
        };
        setUsers([newUser, ...users]);
        toast({ title: "User created successfully!"});
    }
    setIsFormOpen(false);
    setSelectedUser(null);
  }

  const onUserDelete = () => {
    if (selectedUser) {
        setUsers(users.filter(u => u.id !== selectedUser.id));
        toast({ title: "User deleted successfully!", variant: 'destructive'});
    }
    setIsDeleteAlertOpen(false);
    setSelectedUser(null);
  }

  const handleExport = () => {
    if (filteredUsers.length === 0) {
      toast({
        title: "No users to export",
        description: "There are no users available to export.",
        variant: "destructive"
      });
      return;
    }

    const dataToExport = filteredUsers.map(user => ({
      ID: user.id,
      Name: user.name,
      Email: user.email,
      Role: user.role,
      Password: user.password || 'N/A',
      'Created Date': user.lastLogin,
    }));

    const worksheet = XLSX.utils.json_to_sheet(dataToExport);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Users');

    const fileName = `users_export_${format(new Date(), 'yyyy-MM-dd')}.xlsx`;
    XLSX.writeFile(workbook, fileName);

    toast({
      title: "Export successful",
      description: "The user data is being downloaded."
    });
  }

  const renderSkeletons = () => {
    return Array.from({ length: 5 }).map((_, i) => (
        <TableRow key={`skeleton-${i}`}>
            <TableCell><Checkbox disabled /></TableCell>
            <TableCell>
                <div className="flex items-center gap-3">
                    <Skeleton className="h-10 w-10 rounded-full" />
                    <div className="space-y-1">
                        <Skeleton className="h-4 w-24" />
                        <Skeleton className="h-3 w-32" />
                    </div>
                </div>
            </TableCell>
            <TableCell><Skeleton className="h-5 w-16" /></TableCell>
            <TableCell><Skeleton className="h-6 w-20" /></TableCell>
            <TableCell><Skeleton className="h-5 w-24" /></TableCell>
            <TableCell><Skeleton className="h-8 w-8" /></TableCell>
        </TableRow>
    ));
  }


  return (
    <>
    <UserFormDialog 
        isOpen={isFormOpen} 
        onOpenChange={setIsFormOpen}
        onSave={onUserFormSave}
        user={selectedUser}
    />
    <DeleteUserDialog
        isOpen={isDeleteAlertOpen}
        onOpenChange={setIsDeleteAlertOpen}
        onDelete={onUserDelete}
        user={selectedUser}
    />
    <ViewUserLogsDialog
        isOpen={isLogsOpen}
        onOpenChange={setIsLogsOpen}
        user={selectedUser}
    />
    <div className="flex-1 bg-muted/40">
      <main className="flex-1 p-4 sm:px-6 md:p-8">
        <div className="mx-auto w-full max-w-screen-xl">
            <div className="mb-8">
                <h1 className="text-3xl font-bold tracking-tight">Users</h1>
                <p className="text-lg text-muted-foreground">Manage all user accounts and instructor approvals.</p>
            </div>
            <Card>
                <CardHeader>
                    <div className='flex flex-col gap-4 sm:flex-row sm:justify-between sm:items-center'>
                        <div className="relative">
                            <Input
                                placeholder="Search users by name or email..."
                                className="w-full sm:w-64 pl-10"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                            <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                        </div>
                        <div className='flex gap-2 flex-wrap'>
                           <Button variant="outline" onClick={handleExport}>
                                <Upload className="mr-2 h-5 w-5" />
                                Export
                            </Button>
                            <Button onClick={handleAddUser}>
                                <PlusCircle className="mr-2 h-5 w-5" />
                                Add User
                            </Button>
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                            <TableHead className="w-[40px]">
                                <Checkbox />
                            </TableHead>
                            <TableHead>User</TableHead>
                            <TableHead>Role</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Last Login</TableHead>
                            <TableHead><span className="sr-only">Actions</span></TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {isLoading ? renderSkeletons() : paginatedUsers.map((user) => (
                            <TableRow key={user.id}>
                                <TableCell>
                                    <Checkbox />
                                </TableCell>
                                <TableCell>
                                <div className="flex items-center gap-3">
                                    <Avatar>
                                    <AvatarImage src={user.avatar} alt={user.name} />
                                    <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                                    </Avatar>
                                    <div>
                                    <p className="font-medium">{user.name}</p>
                                    <p className="text-sm text-muted-foreground">{user.email}</p>
                                    </div>
                                </div>
                                </TableCell>
                                <TableCell>{user.role}</TableCell>
                                <TableCell>
                                    <Badge
                                        variant={user.status === 'Active' ? 'default' : user.status === 'Rejected' ? 'destructive' : 'secondary'}
                                    >
                                        {user.status === 'Inactive' && user.role === 'Instructor' ? 'Pending' : user.status}
                                    </Badge>
                                </TableCell>
                                <TableCell>{user.lastLogin}</TableCell>
                                <TableCell>
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button aria-haspopup="true" size="icon" variant="ghost">
                                            <MoreHorizontal className="h-4 w-4" />
                                            <span className="sr-only">Toggle menu</span>
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end">
                                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                            {user.role === 'Instructor' && user.status === 'Inactive' ? (
                                                <>
                                                    <DropdownMenuItem onSelect={() => handleApproveInstructor(user)} className="text-green-600 focus:text-green-600">
                                                        <CheckCircle className="mr-2 h-4 w-4"/> Approve
                                                    </DropdownMenuItem>
                                                    <DropdownMenuItem onSelect={() => handleRejectInstructor(user)} className="text-destructive focus:text-destructive">
                                                        <XCircle className="mr-2 h-4 w-4" /> Reject
                                                    </DropdownMenuItem>
                                                </>
                                            ) : (
                                                <>
                                                    <DropdownMenuItem onSelect={() => handleEditUser(user)}>Edit</DropdownMenuItem>
                                                    <DropdownMenuItem onSelect={() => handleViewLogs(user)}>View Logs</DropdownMenuItem>
                                                    <DropdownMenuSeparator />
                                                    <DropdownMenuItem className="text-destructive" onSelect={() => handleDeleteUser(user)}>Delete</DropdownMenuItem>
                                                </>
                                            )}
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </TableCell>
                            </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
                {totalPages > 1 && (
                    <CardFooter>
                        <Pagination>
                            <PaginationContent>
                                <PaginationItem>
                                    <PaginationPrevious
                                    href="#"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        setCurrentPage((prev) => Math.max(prev - 1, 1));
                                    }}
                                    aria-disabled={currentPage === 1}
                                    />
                                </PaginationItem>
                                {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                                    <PaginationItem key={page}>
                                        <PaginationLink 
                                        href="#"
                                        isActive={currentPage === page}
                                        onClick={(e) => {
                                            e.preventDefault();
                                            setCurrentPage(page)
                                        }}
                                        >
                                        {page}
                                        </PaginationLink>
                                    </PaginationItem>
                                ))}
                                <PaginationItem>
                                    <PaginationNext
                                    href="#"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        setCurrentPage((prev) => Math.min(prev + 1, totalPages));
                                    }}
                                    aria-disabled={currentPage === totalPages}
                                    />
                                </PaginationItem>
                            </PaginationContent>
                        </Pagination>
                    </CardFooter>
                )}
            </Card>
        </div>
      </main>
    </div>
    </>
  );
}
