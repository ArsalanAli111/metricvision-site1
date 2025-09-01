
import {
  Card,
  CardContent,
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
    DropdownMenuTrigger,
  } from '@/components/ui/dropdown-menu';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MoreHorizontal, PlusCircle, Search, Upload } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';

const users = [
  {
    name: 'Olivia Martin',
    email: 'olivia.martin@example.com',
    role: 'Student',
    status: 'Active',
    lastLogin: '2024-10-25 10:30 AM',
    avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704d',
  },
  {
    name: 'Maria Garcia',
    email: 'maria.garcia@example.com',
    role: 'Instructor',
    status: 'Active',
    lastLogin: '2024-10-25 09:15 AM',
    avatar: 'https://picsum.photos/id/1027/100/100',
  },
  {
    name: 'Klaus Mueller',
    email: 'klaus.mueller@example.com',
    role: 'Student',
    status: 'Inactive',
    lastLogin: '2024-09-12 03:45 PM',
    avatar: 'https://picsum.photos/id/1011/100/100',
  },
  {
    name: 'Jean Dupont',
    email: 'jean.dupont@example.com',
    role: 'Instructor',
    status: 'Active',
    lastLogin: '2024-10-24 08:00 AM',
    avatar: 'https://picsum.photos/id/1005/100/100',
  },
    {
    name: 'Yuki Tanaka',
    email: 'yuki.tanaka@example.com',
    role: 'Student',
    status: 'Active',
    lastLogin: '2024-10-25 11:00 AM',
    avatar: 'https://picsum.photos/id/1035/100/100',
  },
];

export default function AdminUsersPage() {
  return (
    <div className="flex-1 bg-muted/40">
      <main className="flex-1 p-4 sm:px-6 md:p-8">
        <div className="mx-auto w-full max-w-screen-xl">
            <div className="mb-8">
                <h1 className="text-3xl font-bold tracking-tight">Users</h1>
                <p className="text-lg text-muted-foreground">Manage all user accounts.</p>
            </div>
            <Card>
                <CardHeader>
                    <div className='flex flex-col gap-4 sm:flex-row sm:justify-between sm:items-center'>
                        <div className="relative">
                            <Input placeholder="Search users..." className="w-full sm:w-64 pl-10" />
                            <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                        </div>
                        <div className='flex gap-2 flex-wrap'>
                           <Button variant="outline">
                                <Upload className="mr-2 h-5 w-5" />
                                Export
                            </Button>
                            <Button>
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
                            {users.map((user) => (
                            <TableRow key={user.email}>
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
                                    <Badge variant={user.status === 'Active' ? 'default' : 'secondary'}>
                                        {user.status}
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
                                            <DropdownMenuItem>Edit</DropdownMenuItem>
                                            <DropdownMenuItem>View Logs</DropdownMenuItem>
                                            <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </TableCell>
                            </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
      </main>
    </div>
  );
}
