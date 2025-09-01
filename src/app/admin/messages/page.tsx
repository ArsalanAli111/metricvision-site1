
'use client';

import * as React from 'react';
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
    DropdownMenuSeparator,
    DropdownMenuTrigger,
  } from '@/components/ui/dropdown-menu';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MoreHorizontal, Search, Upload, MessageSquare } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { useToast } from '@/hooks/use-toast';
import * as XLSX from 'xlsx';
import { format } from 'date-fns';
import { TicketDialog, TicketValues } from '@/components/admin/support/ticket-dialog';
import { DeleteTicketDialog } from '@/components/admin/support/delete-ticket-dialog';

const generateDummyTickets = () => {
    return Array.from({ length: 20 }, (_, i) => ({
        id: `ticket_${i + 1}`,
        user: {
            name: `User ${i + 1}`,
            email: `user${i+1}@example.com`,
            avatar: `https://i.pravatar.cc/150?u=user${i+1}`
        },
        subject: `Issue with course enrollment ${i + 1}`,
        message: `I'm having trouble enrolling in the 'Advanced Spanish' course. The button seems to be disabled for me. Can you please assist? My user ID is learner${i+1}.`,
        status: ['New', 'Read', 'Replied'][i % 3],
        createdAt: format(new Date(2024, 5, 20 - i), 'yyyy-MM-dd HH:mm'),
    }));
};

type Ticket = ReturnType<typeof generateDummyTickets>[0];

export default function AdminMessagesPage() {
  const [tickets, setTickets] = React.useState<Ticket[]>([]);
  const [selectedTicket, setSelectedTicket] = React.useState<Ticket | null>(null);
  const [isFormOpen, setIsFormOpen] = React.useState(false);
  const [isDeleteAlertOpen, setIsDeleteAlertOpen] = React.useState(false);
  const { toast } = useToast();

  React.useEffect(() => {
    setTickets(generateDummyTickets());
  }, []);

  const handleViewTicket = (ticket: Ticket) => {
    setSelectedTicket(ticket);
    setIsFormOpen(true);
  };
  
  const handleDeleteTicket = (ticket: Ticket) => {
    setSelectedTicket(ticket);
    setIsDeleteAlertOpen(true);
  };

  const onTicketFormSave = (data: TicketValues) => {
    if (selectedTicket) {
        setTickets(tickets.map(t => t.id === selectedTicket.id ? { ...t, status: 'Replied' } : t));
        toast({ title: "Reply Sent!", description: "The user has been notified." });
    }
    setIsFormOpen(false);
    setSelectedTicket(null);
  }

  const onTicketDelete = () => {
    if (selectedTicket) {
        setTickets(tickets.filter(u => u.id !== selectedTicket.id));
        toast({ title: "Ticket deleted successfully!", variant: 'destructive'});
    }
    setIsDeleteAlertOpen(false);
    setSelectedTicket(null);
  }

  const handleExport = () => {
    if (tickets.length === 0) {
      toast({
        title: "No tickets to export",
        description: "There are no support tickets available to export.",
        variant: "destructive"
      });
      return;
    }

    const dataToExport = tickets.map(ticket => ({
      ID: ticket.id,
      'User Name': ticket.user.name,
      'User Email': ticket.user.email,
      Subject: ticket.subject,
      Message: ticket.message,
      Status: ticket.status,
      'Created Date': ticket.createdAt,
    }));

    const worksheet = XLSX.utils.json_to_sheet(dataToExport);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Support Tickets');

    const fileName = `support_tickets_export_${format(new Date(), 'yyyy-MM-dd')}.xlsx`;
    XLSX.writeFile(workbook, fileName);

    toast({
      title: "Export successful",
      description: "The ticket data is being downloaded."
    });
  }
  
  const getBadgeVariant = (status: string) => {
    switch (status) {
      case 'New':
        return 'default';
      case 'Replied':
        return 'secondary';
      case 'Read':
        return 'outline';
      default:
        return 'secondary';
    }
  };


  return (
    <>
      <TicketDialog 
        isOpen={isFormOpen} 
        onOpenChange={setIsFormOpen}
        onSave={onTicketFormSave}
        ticket={selectedTicket}
      />
      <DeleteTicketDialog
        isOpen={isDeleteAlertOpen}
        onOpenChange={setIsDeleteAlertOpen}
        onDelete={onTicketDelete}
        ticket={selectedTicket}
      />
      <div className="flex-1 bg-muted/40">
        <main className="flex-1 p-4 sm:px-6 md:p-8">
          <div className="mx-auto w-full max-w-screen-xl">
            <div className="mb-8">
              <h1 className="text-3xl font-bold tracking-tight">Messages & Support</h1>
              <p className="text-lg text-muted-foreground">Respond to user queries and messages.</p>
            </div>
            <Card>
              <CardHeader>
                <div className="flex flex-col gap-4 sm:flex-row sm:justify-between sm:items-center">
                  <div className="relative">
                    <Input placeholder="Search tickets..." className="w-full sm:w-64 pl-10" />
                    <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                  </div>
                  <div className='flex gap-2 flex-wrap'>
                    <Button variant="outline" onClick={handleExport}>
                      <Upload className="mr-2 h-5 w-5" />
                      Export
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
                      <TableHead>Subject</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>
                        <span className="sr-only">Actions</span>
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {tickets.map((ticket) => (
                      <TableRow key={ticket.id}>
                        <TableCell>
                          <Checkbox />
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <Avatar>
                              <AvatarImage src={ticket.user.avatar} alt={ticket.user.name} />
                              <AvatarFallback>{ticket.user.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-medium">{ticket.user.name}</p>
                              <p className="text-sm text-muted-foreground">{ticket.user.email}</p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className="max-w-sm truncate">
                          <p className="font-medium">{ticket.subject}</p>
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant={getBadgeVariant(ticket.status)}
                          >
                            {ticket.status}
                          </Badge>
                        </TableCell>
                        <TableCell>{ticket.createdAt}</TableCell>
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
                              <DropdownMenuItem onSelect={() => handleViewTicket(ticket)}>
                                <MessageSquare className="mr-2 h-4 w-4" />
                                View & Reply
                              </DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem className="text-destructive" onSelect={() => handleDeleteTicket(ticket)}>
                                Delete
                              </DropdownMenuItem>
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
    </>
  );
}
