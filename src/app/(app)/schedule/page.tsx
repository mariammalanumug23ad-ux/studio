import { careTasks } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Droplets, Flower } from 'lucide-react';
import { format, parseISO } from 'date-fns';

export default function SchedulePage() {
  const sortedTasks = careTasks.sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime());

  return (
    <div className="max-w-4xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Upcoming Care Tasks</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-4">
            {sortedTasks.map((task) => {
              const placeholder = PlaceHolderImages.find((p) => p.id === task.plantImageId);
              const imageUrl = placeholder?.imageUrl || 'https://picsum.photos/seed/default/100/100';
              const imageHint = placeholder?.imageHint || "plant";
              const isWatering = task.type === 'watering';
              
              return (
                <li key={task.id} className="flex items-center gap-4 p-4 rounded-lg bg-background hover:bg-muted/80">
                  <Image
                    src={imageUrl}
                    alt={`Image of ${task.plantName}`}
                    width={60}
                    height={60}
                    className="object-cover rounded-full aspect-square"
                    data-ai-hint={imageHint}
                  />
                  <div className="flex-1">
                    <p className="font-semibold">{task.plantName}</p>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      {isWatering ? <Droplets className="w-4 h-4 text-primary" /> : <Flower className="w-4 h-4 text-accent" />}
                      <span>{isWatering ? 'Watering' : 'Fertilizing'}</span>
                    </div>
                  </div>
                  <div>
                    <p className="font-semibold text-right">{format(parseISO(task.dueDate), 'EEE, MMM d')}</p>
                     <p className="text-sm text-right text-muted-foreground">{format(parseISO(task.dueDate), 'yyyy')}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
