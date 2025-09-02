
'use client';

import * as React from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Skeleton } from '@/components/ui/skeleton';

interface UserLogsDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  user: { name: string, id: string } | null;
}

const generateDummyLogs = (userId: string) => {
    return Array.from({ length: 15 }, (_, i) => ({
      id: `log_${userId}_${i}`,
      action: `User action #${i + 1}`,
      timestamp: new Date(Date.now() - i * 3600000).toLocaleString(),
      type: ['Login', 'Course Action', 'Profile Update', 'Logout'][i % 4],
    }));
};

export function ViewUserLogsDialog({ isOpen, onOpenChange, user }: UserLogsDialogProps) {
    const [logs, setLogs] = React.useState<ReturnType<typeof generateDummyLogs>>([]);
    const [isLoading, setIsLoading] = React.useState(true);

    React.useEffect(() => {
        if (isOpen && user) {
            setIsLoading(true);
            setTimeout(() => {
                setLogs(generateDummyLogs(user.id));
                setIsLoading(false);
            }, 1000);
        }
    }, [isOpen, user]);

    return (
        <Dialog open={isOpen} onOpenChange={onOpenChange}>
        <DialogContent className="max-w-2xl">
            <DialogHeader>
            <DialogTitle>Activity Log: {user?.name}</DialogTitle>
            <DialogDescription>
                A record of recent activities for this user.
            </DialogDescription>
            </DialogHeader>
            <ScrollArea className="max-h-[60vh] pr-4">
                <Table>
                    <TableHeader>
                    <TableRow>
                        <TableHead>Action</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead>Timestamp</TableHead>
                    </TableRow>
                    </TableHeader>
                    <TableBody>
                    {isLoading ? (
                        Array.from({length: 5}).map((_, i) => (
                            <TableRow key={`log-skel-${i}`}>
                                <TableCell><Skeleton className="h-5 w-40" /></TableCell>
                                <TableCell><Skeleton className="h-6 w-24 rounded-full" /></TableCell>
                                <TableCell><Skeleton className="h-5 w-32" /></TableCell>
                            </TableRow>
                        ))
                    ) : (
                        logs.map((log) => (
                            <TableRow key={log.id}>
                                <TableCell className="font-medium">{log.action}</TableCell>
                                <TableCell><Badge variant="outline">{log.type}</Badge></TableCell>
                                <TableCell>{log.timestamp}</TableCell>
                            </TableRow>
                        ))
                    )}
                    </TableBody>
                </Table>
            </ScrollArea>
        </DialogContent>
        </Dialog>
    );
}
