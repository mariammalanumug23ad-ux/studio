import { plants } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Calendar, Droplets, Sun, Flower } from 'lucide-react';
import { CareAdviceClient } from '@/components/care-advice-client';
import { format, parseISO } from 'date-fns';

export default function PlantProfilePage({ params }: { params: { id: string } }) {
  const plant = plants.find((p) => p.id === params.id);

  if (!plant) {
    notFound();
  }

  const placeholder = PlaceHolderImages.find((p) => p.id === plant.imageId);
  const imageUrl = placeholder?.imageUrl || 'https://picsum.photos/seed/default/600/800';
  const imageHint = placeholder?.imageHint || 'plant';

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-8 md:flex-row">
        <div className="w-full md:w-1/3">
          <Card className="overflow-hidden">
             <div className="aspect-[3/4] overflow-hidden">
              <Image
                src={imageUrl}
                alt={`Image of ${plant.name}`}
                width={600}
                height={800}
                className="object-cover w-full h-full"
                data-ai-hint={imageHint}
              />
            </div>
            <CardHeader>
              <CardTitle className="text-3xl font-headline">{plant.name}</CardTitle>
              <CardDescription>{plant.species}</CardDescription>
            </CardHeader>
          </Card>
        </div>
        <div className="w-full md:w-2/3">
            <Tabs defaultValue="growth">
                <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="growth">Growth Log</TabsTrigger>
                    <TabsTrigger value="schedule">Care Schedule</TabsTrigger>
                    <TabsTrigger value="advice">AI Advice</TabsTrigger>
                </TabsList>
                <TabsContent value="growth" className="mt-4">
                    <Card>
                        <CardHeader>
                            <CardTitle>Growth Log</CardTitle>
                            <CardDescription>A visual timeline of your plant's growth.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            {plant.growthLog.length > 0 ? (
                                plant.growthLog.slice().reverse().map(log => {
                                const logImage = PlaceHolderImages.find(p => p.id === log.imageId);
                                return (
                                    <div key={log.date} className="flex items-start gap-4">
                                        <Image src={logImage?.imageUrl || ''} alt={log.notes} width={80} height={80} className="rounded-lg object-cover" data-ai-hint={logImage?.imageHint} />
                                        <div>
                                            <p className="font-semibold">{format(parseISO(log.date), 'MMMM d, yyyy')}</p>
                                            <p className="text-muted-foreground">{log.notes}</p>
                                        </div>
                                    </div>
                                )
                            })
                            ) : (
                                <p className="text-muted-foreground">No growth log entries yet. Add a photo to start tracking!</p>
                            )}
                        </CardContent>
                    </Card>
                </TabsContent>
                <TabsContent value="schedule" className="mt-4">
                    <Card>
                        <CardHeader>
                            <CardTitle>Care Schedule</CardTitle>
                             <CardDescription>Your personalized care routine for {plant.name}.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center gap-4 p-4 rounded-lg bg-background">
                                <Droplets className="size-8 text-primary" />
                                <div>
                                    <p className="font-semibold">Watering</p>
                                    <p className="text-muted-foreground">Every {plant.careSchedule.watering} days</p>
                                </div>
                            </div>
                             <div className="flex items-center gap-4 p-4 rounded-lg bg-background">
                                <Flower className="size-8 text-accent" />
                                <div>
                                    <p className="font-semibold">Fertilizing</p>
                                    <p className="text-muted-foreground">Every {plant.careSchedule.fertilizing} days</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>
                <TabsContent value="advice" className="mt-4">
                    <CareAdviceClient plant={plant} />
                </TabsContent>
            </Tabs>
        </div>
      </div>
    </div>
  );
}
