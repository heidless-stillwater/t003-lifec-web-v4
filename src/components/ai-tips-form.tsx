'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Card, CardContent } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { handleGenerateTips } from '@/app/actions';
import { Lightbulb, Loader2 } from 'lucide-react';

const formSchema = z.object({
  topic: z.string().min(3, {
    message: 'Topic must be at least 3 characters.',
  }),
});

type FormValues = z.infer<typeof formSchema>;

export default function AiTipsForm() {
  const [loading, setLoading] = useState(false);
  const [tips, setTips] = useState<string[]>([]);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      topic: '',
    },
  });

  async function onSubmit(values: FormValues) {
    setLoading(true);
    setTips([]);
    try {
      const result = await handleGenerateTips(values.topic);
      if (result.error) {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: result.error,
        });
      } else if (result.tips) {
        setTips(result.tips);
      }
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'An unexpected error occurred.',
        description: 'Please try again later.',
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <FormField
            control={form.control}
            name="topic"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-semibold">Coaching Topic</FormLabel>
                <FormControl>
                  <Input placeholder="e.g., 'time management', 'public speaking'" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" disabled={loading} className="w-full sm:w-auto">
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Generating...
              </>
            ) : (
              'Get Tips'
            )}
          </Button>
        </form>
      </Form>

      {tips.length > 0 && (
        <div className="space-y-4">
            <h3 className="font-headline text-2xl font-bold">Your Pro Tips</h3>
            <Card>
                <CardContent className="p-6 space-y-4">
                {tips.map((tip, index) => (
                    <div key={index} className="flex items-start gap-4">
                        <Lightbulb className="h-6 w-6 text-accent mt-1" />
                        <p className="flex-1">{tip}</p>
                    </div>
                ))}
                </CardContent>
            </Card>
        </div>
      )}
    </div>
  );
}
