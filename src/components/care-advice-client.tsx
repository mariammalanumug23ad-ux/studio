'use client';

import { useState } from 'react';
import type { Plant } from '@/lib/types';
import { getCustomCareAdvice } from '@/ai/flows/get-custom-care-advice';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Loader2 } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';

export function CareAdviceClient({ plant }: { plant: Plant }) {
  const [location, setLocation] = useState('indoor');
  const [details, setDetails] = useState('');
  const [advice, setAdvice] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setAdvice('');

    try {
      const result = await getCustomCareAdvice({
        plantType: plant.species,
        location: location,
        additionalDetails: details,
        // photoDataUri is optional, not implemented here for simplicity
      });
      setAdvice(result.careAdvice);
    } catch (err) {
      setError('Failed to get care advice. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>AI Care Advice</CardTitle>
        <CardDescription>
          Get personalized care tips for your {plant.name} from our AI expert.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="location">Location</Label>
            <Input
              id="location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="e.g., Indoor, near a sunny window"
            />
          </div>
          <div>
            <Label htmlFor="details">Additional Details (Optional)</Label>
            <Textarea
              id="details"
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="e.g., leaves are browning, soil feels dry..."
            />
          </div>
          <Button type="submit" disabled={loading}>
            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Get Advice
          </Button>
        </form>

        {error && (
            <Alert variant="destructive" className="mt-4">
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
            </Alert>
        )}

        {advice && (
          <div className="mt-6 space-y-4 whitespace-pre-wrap rounded-lg border bg-background p-4 font-sans text-sm">
            <h3 className="font-semibold text-lg">Your Personalised Advice</h3>
            <p>{advice}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
