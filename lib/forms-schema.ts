import { z } from "zod";

export const evaluationTargetOptions = [
  "Our own speech recognition model",
  "A vendor we're considering",
  "Translation or a language model",
  "Something else",
] as const;

export const contactFormSchema = z.object({
  type: z.literal("contact"),
  name: z.string().trim().min(1, "Name is required").max(200),
  email: z.string().trim().min(1, "Work email is required").email("Enter a valid email"),
  company: z.string().trim().min(1, "Company or organization is required").max(200),
  evaluationTarget: z.enum(evaluationTargetOptions),
  notes: z.string().trim().max(2000).optional().or(z.literal("")),
});

export const speakerInterestOptions = [
  "Recording speech",
  "Reviewing or transcribing",
  "Both",
] as const;

export const speakerFormSchema = z.object({
  type: z.literal("speaker"),
  name: z.string().trim().min(1, "Name is required").max(200),
  email: z.string().trim().min(1, "Email is required").email("Enter a valid email"),
  location: z.string().trim().min(1, "City or region is required").max(200),
  interest: z.enum(speakerInterestOptions),
  notes: z.string().trim().max(2000).optional().or(z.literal("")),
});

export const formSubmissionSchema = z.discriminatedUnion("type", [
  contactFormSchema,
  speakerFormSchema,
]);

export type ContactFormValues = z.infer<typeof contactFormSchema>;
export type SpeakerFormValues = z.infer<typeof speakerFormSchema>;
export type FormSubmission = z.infer<typeof formSubmissionSchema>;
