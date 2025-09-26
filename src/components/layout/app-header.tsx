'use client';

import { SidebarTrigger } from '@/components/ui/sidebar';
import { usePathname } from 'next/navigation';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { AddPlantDialog } from '@/components/add-plant-dialog';

const pathToTitle: { [key: string]: string } = {
  '/dashboard': 'My Greenhouse',
  '/schedule': 'Care Schedule',
  '/identify': 'Plant Identification',
  '/forum': 'Community Forum',
  '/encyclopedia': 'Plant Encyclopedia',
  '/profile': 'My Profile',
  '/settings': 'Settings',
};

function getTitle(pathname: string): string {
    if (pathname.startsWith('/plants/')) {
        return 'Plant Profile';
    }
    return pathToTitle[pathname] || 'LeafLink';
}

export default function AppHeader() {
  const pathname = usePathname();
  const title = getTitle(pathname);

  return (
    <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm sm:px-6">
      <div className="md:hidden">
        <SidebarTrigger />
      </div>
      <h1 className="text-xl font-semibold font-headline">{title}</h1>
      <div className="ml-auto flex items-center gap-4">
        <AddPlantDialog>
          <Button>
            <Plus className="-ml-1 mr-2 size-4" />
            Add Plant
          </Button>
        </AddPlantDialog>
        <Avatar>
          <AvatarImage src="https://picsum.photos/seed/user-main/40/40" data-ai-hint="person face" />
          <AvatarFallback>U</AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
}
