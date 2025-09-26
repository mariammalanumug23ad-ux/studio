'use client';

import { useState, useRef } from 'react';
import Image from 'next/image';
import { identifyPlantFromImage, IdentifyPlantFromImageOutput } from '@/ai/flows/identify-plant-from-image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Loader2, Upload, X, CheckCircle, HelpCircle, Users } from 'lucide-react';
import { Progress } from './ui/progress';
import Link from 'next/link';

const CONFIDENCE_THRESHOLD = 0.7;

export function PlantIdentificationClient() {
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [result, setResult] = useState<IdentifyPlantFromImageOutput | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
        setResult(null);
        setError('');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleIdentify = async () => {
    if (!imagePreview) return;
    setLoading(true);
    setError('');
    setResult(null);

    try {
      const response = await identifyPlantFromImage({ photoDataUri: imagePreview });
      setResult(response);
    } catch (err) {
      setError('Failed to identify plant. Please try again with a clearer image.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const clearImage = () => {
    setImagePreview(null);
    setResult(null);
    setError('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const confidencePercentage = result ? Math.round(result.confidence * 100) : 0;
  const isConfident = result && result.confidence >= CONFIDENCE_THRESHOLD;

  return (
    <div className="max-w-2xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Plant Identification Tool</CardTitle>
          <CardDescription>Upload a photo of a plant, and our AI will try to identify it.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {!imagePreview ? (
            <div className="flex items-center justify-center w-full">
              <label htmlFor="file-upload" className="flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-lg cursor-pointer bg-background hover:bg-muted/80">
                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                  <Upload className="w-10 h-10 mb-3 text-muted-foreground" />
                  <p className="mb-2 text-sm text-muted-foreground"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                  <p className="text-xs text-muted-foreground">PNG, JPG, or WEBP</p>
                </div>
                <Input ref={fileInputRef} id="file-upload" type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
              </label>
            </div>
          ) : (
            <div className="relative w-full max-w-sm mx-auto">
              <Image src={imagePreview} alt="Plant preview" width={400} height={400} className="object-cover w-full rounded-lg aspect-square" />
              <Button variant="destructive" size="icon" className="absolute top-2 right-2" onClick={clearImage}>
                <X className="w-4 h-4" />
              </Button>
            </div>
          )}

          {imagePreview && !result && (
            <Button onClick={handleIdentify} disabled={loading} className="w-full">
              {loading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null}
              Identify Plant
            </Button>
          )}

          {error && (
            <Alert variant="destructive">
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {result && (
             <Card className={isConfident ? 'border-primary' : 'border-accent'}>
                <CardHeader className="flex flex-row items-center gap-4">
                    {isConfident ? <CheckCircle className="w-10 h-10 text-primary"/> : <HelpCircle className="w-10 h-10 text-accent"/>}
                    <div>
                        <CardTitle>{result.species}</CardTitle>
                        <CardDescription>AI Identification Result</CardDescription>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                            <span className="font-medium">Confidence</span>
                            <span>{confidencePercentage}%</span>
                        </div>
                        <Progress value={confidencePercentage} />
                    </div>
                    {!isConfident && (
                        <div className="p-4 mt-4 text-center border-dashed rounded-lg border-2 bg-background">
                            <p className="text-sm text-muted-foreground">Not quite sure about this one? Ask our community of plant experts for help!</p>
                            <Button asChild variant="outline" className="mt-2">
                                <Link href="/forum"><Users className="w-4 h-4 mr-2"/> Ask the Community</Link>
                            </Button>
                        </div>
                    )}
                </CardContent>
             </Card>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
