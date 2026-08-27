import { z } from "zod";

const optionalUrl = z.union([z.url(), z.literal("")]);
const optionalText = z.string().trim().optional().or(z.literal(""));

export const contactSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.email().max(120),
  subject: optionalText,
  message: z.string().trim().min(12).max(4000),
  company: z.string().max(0).optional().or(z.literal("")),
});

export const projectSchema = z.object({
  title: z.string().trim().min(2).max(120),
  slug: z.string().trim().min(2).max(80).optional().or(z.literal("")),
  subtitle: z.string().trim().min(2).max(180),
  year: z.string().trim().min(4).max(20),
  role: z.string().trim().min(2).max(80),
  client: z.string().trim().max(80).optional().or(z.literal("")),
  category: z.string().trim().min(2).max(60),
  summary: z.string().trim().min(12).max(400),
  description: z.string().trim().min(12).max(8000),
  challenge: z.string().trim().max(4000).optional().or(z.literal("")),
  solution: z.string().trim().max(4000).optional().or(z.literal("")),
  outcome: z.string().trim().max(4000).optional().or(z.literal("")),
  liveUrl: optionalUrl,
  repoUrl: optionalUrl,
  coverImage: z.string().trim().optional().or(z.literal("")),
  coverAccent: z.string().trim().regex(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/),
  gallery: z.array(z.string()).optional(),
  tags: z.array(z.string()).optional(),
  featured: z.boolean().optional(),
  published: z.boolean().optional(),
  sortOrder: z.number().int().optional(),
});

export const profileSchema = z.object({
  name: z.string().trim().min(2).max(80),
  firstName: z.string().trim().min(1).max(40),
  lastName: z.string().trim().min(1).max(40),
  role: z.string().trim().min(2).max(80),
  tagline: z.string().trim().min(8).max(200),
  bio: z.string().trim().min(12).max(600),
  longBio: z.string().trim().min(12).max(8000),
  email: z.email(),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  location: z.string().trim().min(2).max(80),
  availability: z.string().trim().min(2).max(80),
  github: optionalUrl,
  linkedin: optionalUrl,
  twitter: optionalUrl,
  website: optionalUrl,
  resumeUrl: z.string().trim().optional().or(z.literal("")),
  photoUrl: z.string().trim().optional().or(z.literal("")),
  yearsExperience: z.number().int().min(0).max(50),
});

export const skillSchema = z.object({
  name: z.string().trim().min(1).max(40),
  group: z.string().trim().min(1).max(40),
  sortOrder: z.number().int().optional(),
});

export const experienceSchema = z.object({
  company: z.string().trim().min(1).max(80),
  role: z.string().trim().min(1).max(80),
  period: z.string().trim().min(2).max(40),
  location: z.string().trim().max(80).optional().or(z.literal("")),
  description: z.string().trim().min(8).max(800),
  sortOrder: z.number().int().optional(),
});

export const serviceSchema = z.object({
  indexLabel: z.string().trim().min(2).max(8),
  title: z.string().trim().min(2).max(80),
  description: z.string().trim().min(8).max(400),
  sortOrder: z.number().int().optional(),
});

export const testimonialSchema = z.object({
  quote: z.string().trim().min(12).max(600),
  author: z.string().trim().min(2).max(80),
  role: z.string().trim().min(2).max(80),
  company: z.string().trim().max(80).optional().or(z.literal("")),
  sortOrder: z.number().int().optional(),
});
