'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Upload } from 'lucide-react';

export function AddPlantDialog({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Add a new plant</DialogTitle>
          <DialogDescription>
            Give your new plant a name and tell us what species it is.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid items-center grid-cols-4 gap-4">
            <Label htmlFor="name" className="text-right">
              Name
            </Label>
            <Input id="name" placeholder="e.g., Monty" className="col-span-3" />
          </div>
          <div className="grid items-center grid-cols-4 gap-4">
            <Label htmlFor="species" className="text-right">
              Species
            </Label>
            <Input id="species" placeholder="e.g., Monstera Deliciosa" className="col-span-3" />
          </div>
          <div className="grid items-center grid-cols-4 gap-4">
            <Label htmlFor="picture" className="text-right">
              Picture
            </Label>
            <div className="col-span-3">
               <Button asChild variant="outline">
                <label htmlFor="file-upload" className="cursor-pointer">
                    <Upload className="mr-2 size-4" />
                    Upload Image
                </label>
               </Button>
              <Input id="file-upload" type="file" className="sr-only" />
            </div>
          </div>
        </div>
        <DialogFooter>
          <Button type="submit" onClick={() => setOpen(false)}>Add Plant</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
