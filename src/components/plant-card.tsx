import type { Plant } from '@/lib/types';
import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';

type PlantCardProps = {
  plant: Plant;
};

export function PlantCard({ plant }: PlantCardProps) {
  const placeholder = PlaceHolderImages.find((p) => p.id === plant.imageId);
  const imageUrl = placeholder?.imageUrl || "https://picsum.photos/seed/default/600/800";
  const imageHint = placeholder?.imageHint || "plant";

  return (
    <Link href={`/plants/${plant.id}`} className="group block">
      <Card className="overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
        <CardHeader className="p-0">
          <div className="aspect-[3/4] overflow-hidden">
            <Image
              src={imageUrl}
              alt={`Image of ${plant.name}`}
              width={600}
              height={800}
              className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
              data-ai-hint={imageHint}
            />
          </div>
        </CardHeader>
        <CardContent className="p-4">
          <CardTitle className="text-lg font-headline">{plant.name}</CardTitle>
          <CardDescription className="text-sm">{plant.species}</CardDescription>
        </CardContent>
      </Card>
    </Link>
  );
}
