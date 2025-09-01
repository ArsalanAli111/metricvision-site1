
'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useEffect } from 'react';

const userSchema = z.object({
  name: z.string().min(1, { message: 'Name is required' }),
  email: z.string().email({ message: 'Invalid email address' }),
  role: z.enum(['Student', 'Instructor', 'Admin']),
  password: z.string().min(1, 'Password is required for new users').optional(),
})
.refine(data => {
    // In a real scenario, you'd have a different schema for creation vs. update.
    // For this prototype, we'll just make password optional.
    return true;
});


export type UserFormValues = z.infer<typeof userSchema>;

interface UserFormDialogProps {
    isOpen: boolean;
    onOpenChange: (isOpen: boolean) => void;
    onSave: (data: UserFormValues) => void;
    user: {
        id: string;
        name: string;
        email: string;
        role: string;
        password?: string;
    } | null;
}

export function UserFormDialog({ isOpen, onOpenChange, onSave, user }: UserFormDialogProps) {
    const { register, handleSubmit, control, reset, formState: { errors } } = useForm<UserFormValues>({
        resolver: zodResolver(userSchema),
    });
    
    useEffect(() => {
        if (isOpen) {
            if(user) {
                reset({
                    name: user.name,
                    email: user.email,
                    role: user.role as 'Student' | 'Instructor' | 'Admin',
                    password: '', // Password field is for resetting, so it starts empty
                });
            } else {
                reset({
                    name: '',
                    email: '',
                    role: 'Student',
                    password: ''
                })
            }
        }
    }, [user, reset, isOpen]);

    const dialogTitle = user ? 'Edit User' : 'Add New User';
    const dialogDescription = user ? 'Update the details for this user.' : 'Enter the details for the new user.';
    const isEditing = !!user;

    return (
        <Dialog open={isOpen} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[425px]">
                <form onSubmit={handleSubmit(onSave)}>
                    <DialogHeader>
                        <DialogTitle>{dialogTitle}</DialogTitle>
                        <DialogDescription>{dialogDescription}</DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="name" className="text-right">
                                Name
                            </Label>
                            <div className='col-span-3'>
                                <Input id="name" {...register('name')} className="w-full" />
                                {errors.name && <p className="text-destructive text-sm mt-1">{errors.name.message}</p>}
                            </div>
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="email" className="text-right">
                                Email
                            </Label>
                             <div className='col-span-3'>
                                <Input id="email" {...register('email')} className="w-full" />
                                {errors.email && <p className="text-destructive text-sm mt-1">{errors.email.message}</p>}
                            </div>
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="role" className="text-right">
                                Role
                            </Label>
                            <Controller
                                name="role"
                                control={control}
                                render={({ field }) => (
                                    <Select onValueChange={field.onChange} value={field.value} defaultValue={field.value}>
                                        <SelectTrigger className="col-span-3">
                                            <SelectValue placeholder="Select a role" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="Student">Student</SelectItem>
                                            <SelectItem value="Instructor">Instructor</SelectItem>
                                            <SelectItem value="Admin">Admin</SelectItem>
                                        </SelectContent>
                                    </Select>
                                )}
                            />
                        </div>
                         <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="password" className="text-right">
                                {isEditing ? 'New Password' : 'Password'}
                            </Label>
                             <div className='col-span-3'>
                                <Input id="password" type="password" {...register('password')} className="w-full" placeholder={isEditing ? 'Leave blank to keep current' : 'Required'}/>
                                {errors.password && <p className="text-destructive text-sm mt-1">{errors.password.message}</p>}
                            </div>
                        </div>
                    </div>
                    <DialogFooter>
                        <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
                        <Button type="submit">Save changes</Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
