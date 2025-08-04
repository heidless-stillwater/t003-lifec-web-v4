'use server';

import { z } from 'zod';
import { generateCoachingTips } from '@/ai/flows/generate-coaching-tips';

export async function handleGenerateTips(topic: string) {
  try {
    const result = await generateCoachingTips({ topic });
    return { tips: result.tips };
  } catch (error) {
    console.error(error);
    return { error: 'Failed to generate tips. Please try again.' };
  }
}

const ContactFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Invalid email address."),
  message: z.string().min(10, "Message must be at least 10 characters."),
});

export async function handleContactSubmit(formData: {name: string, email: string, message: string}) {
  const validatedFields = ContactFormSchema.safeParse(formData);

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Validation failed.',
    };
  }

  // In a real application, you would send an email, save to a database, etc.
  console.log('Contact form submitted:', validatedFields.data);

  return {
    message: 'Thank you for your message! We will get back to you soon.',
    data: validatedFields.data,
  };
}
