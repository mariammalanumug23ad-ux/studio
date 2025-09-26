import { encyclopediaEntries } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Sun, Droplets, Wind, Flower } from 'lucide-react';

export default function EncyclopediaPage() {
  return (
    <div className="max-w-4xl mx-auto">
        <Card>
            <CardHeader>
                <CardTitle className="font-headline text-2xl">Plant Encyclopedia</CardTitle>
                <CardDescription>Your guide to common houseplants and their care.</CardDescription>
            </CardHeader>
            <CardContent>
                <Accordion type="single" collapsible className="w-full">
                    {encyclopediaEntries.map((entry) => {
                        const entryImage = PlaceHolderImages.find((p) => p.id === entry.imageId);
                        return (
                            <AccordionItem value={entry.id} key={entry.id}>
                                <AccordionTrigger className="text-left hover:no-underline">
                                    <div className="flex items-center w-full gap-4">
                                        <Image src={entryImage?.imageUrl || ''} alt={entry.commonName} width={60} height={60} className="object-cover rounded-lg" data-ai-hint={entryImage?.imageHint} />
                                        <div className="flex-1">
                                            <h3 className="text-lg font-semibold">{entry.commonName}</h3>
                                            <p className="text-sm text-muted-foreground italic">{entry.species}</p>
                                        </div>
                                    </div>
                                </AccordionTrigger>
                                <AccordionContent className="pt-2 pb-4 space-y-4">
                                    <p className="text-foreground/90">{entry.description}</p>
                                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                        <div className="flex items-start gap-3 p-3 rounded-lg bg-background">
                                            <Sun className="flex-shrink-0 w-5 h-5 mt-1 text-primary" />
                                            <div>
                                                <h4 className="font-semibold">Light</h4>
                                                <p className="text-sm text-muted-foreground">{entry.careInstructions.light}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-start gap-3 p-3 rounded-lg bg-background">
                                            <Droplets className="flex-shrink-0 w-5 h-5 mt-1 text-primary" />
                                            <div>
                                                <h4 className="font-semibold">Water</h4>
                                                <p className="text-sm text-muted-foreground">{entry.careInstructions.water}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-start gap-3 p-3 rounded-lg bg-background">
                                            <Wind className="flex-shrink-0 w-5 h-5 mt-1 text-primary" />
                                            <div>
                                                <h4 className="font-semibold">Soil</h4>
                                                <p className="text-sm text-muted-foreground">{entry.careInstructions.soil}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-start gap-3 p-3 rounded-lg bg-background">
                                            <Flower className="flex-shrink-0 w-5 h-5 mt-1 text-primary" />
                                            <div>
                                                <h4 className="font-semibold">Fertilizer</h4>
                                                <p className="text-sm text-muted-foreground">{entry.careInstructions.fertilizer}</p>
                                            </div>
                                        </div>
                                    </div>
                                </AccordionContent>
                            </AccordionItem>
                        );
                    })}
                </Accordion>
            </CardContent>
        </Card>
    </div>
  );
}
