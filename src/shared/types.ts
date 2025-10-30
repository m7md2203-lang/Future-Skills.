import z from "zod";

export const SkillCategorySchema = z.object({
  id: z.number(),
  name: z.string(),
  description: z.string().nullable(),
  icon: z.string().nullable(),
  color: z.string().nullable(),
  created_at: z.string(),
  updated_at: z.string(),
});

export const SkillSchema = z.object({
  id: z.number(),
  category_id: z.number(),
  name: z.string(),
  description: z.string().nullable(),
  difficulty_level: z.enum(['beginner', 'intermediate', 'advanced']).nullable(),
  estimated_time_minutes: z.number().nullable(),
  is_active: z.number(),
  created_at: z.string(),
  updated_at: z.string(),
});

export const ChallengeSchema = z.object({
  id: z.number(),
  skill_id: z.number(),
  title: z.string(),
  description: z.string().nullable(),
  challenge_type: z.enum(['quiz', 'coding', 'project', 'simulation']).nullable(),
  difficulty_level: z.enum(['beginner', 'intermediate', 'advanced']).nullable(),
  content: z.string().nullable(),
  solution: z.string().nullable(),
  points: z.number(),
  time_limit_minutes: z.number().nullable(),
  is_published: z.number(),
  created_at: z.string(),
  updated_at: z.string(),
});

export const UserProgressSchema = z.object({
  id: z.number(),
  user_id: z.string(),
  skill_id: z.number(),
  completion_percentage: z.number(),
  total_points: z.number(),
  started_at: z.string().nullable(),
  completed_at: z.string().nullable(),
  created_at: z.string(),
  updated_at: z.string(),
});

export const ChallengeAttemptSchema = z.object({
  id: z.number(),
  user_id: z.string(),
  challenge_id: z.number(),
  attempt_number: z.number(),
  is_completed: z.number(),
  score: z.number(),
  time_taken_minutes: z.number().nullable(),
  submitted_answer: z.string().nullable(),
  feedback: z.string().nullable(),
  started_at: z.string().nullable(),
  completed_at: z.string().nullable(),
  created_at: z.string(),
  updated_at: z.string(),
});

// New schemas for university platform
export const UniversitySchema = z.object({
  id: z.number(),
  name: z.string(),
  name_ar: z.string().nullable(),
  region: z.enum(['arab', 'us', 'asian', 'european', 'other']),
  country: z.string(),
  domain: z.string(),
  website_url: z.string().nullable(),
  logo_url: z.string().nullable(),
  description: z.string().nullable(),
  description_ar: z.string().nullable(),
  is_active: z.number(),
  created_at: z.string(),
  updated_at: z.string(),
});

export const UniversityMembershipSchema = z.object({
  id: z.number(),
  user_id: z.string(),
  university_id: z.number(),
  verification_status: z.enum(['pending', 'verified', 'rejected']),
  verification_method: z.enum(['email', 'student_id', 'manual']).nullable(),
  verification_data: z.string().nullable(),
  verified_at: z.string().nullable(),
  created_at: z.string(),
  updated_at: z.string(),
});

export const SubscriptionPlanSchema = z.object({
  id: z.number(),
  name: z.string(),
  name_ar: z.string().nullable(),
  price_usd: z.number(),
  billing_period: z.enum(['monthly', 'yearly']),
  max_courses_per_month: z.number().nullable(),
  features: z.string().nullable(),
  is_active: z.number(),
  created_at: z.string(),
  updated_at: z.string(),
});

export const UserSubscriptionSchema = z.object({
  id: z.number(),
  user_id: z.string(),
  plan_id: z.number(),
  status: z.enum(['active', 'cancelled', 'expired', 'pending']),
  current_period_start: z.string(),
  current_period_end: z.string(),
  courses_used_this_month: z.number(),
  created_at: z.string(),
  updated_at: z.string(),
});

export const BadgeSchema = z.object({
  id: z.number(),
  name: z.string(),
  name_ar: z.string().nullable(),
  description: z.string().nullable(),
  description_ar: z.string().nullable(),
  icon: z.string().nullable(),
  color: z.string().nullable(),
  criteria: z.string().nullable(),
  points_required: z.number(),
  is_active: z.number(),
  created_at: z.string(),
  updated_at: z.string(),
});

export const UserBadgeSchema = z.object({
  id: z.number(),
  user_id: z.string(),
  badge_id: z.number(),
  earned_at: z.string(),
  university_id: z.number().nullable(),
  created_at: z.string(),
  updated_at: z.string(),
});

export const UserPointsSchema = z.object({
  id: z.number(),
  user_id: z.string(),
  university_id: z.number().nullable(),
  total_points: z.number(),
  monthly_points: z.number(),
  points_month: z.string().nullable(),
  created_at: z.string(),
  updated_at: z.string(),
});

export const CertificateSchema = z.object({
  id: z.number(),
  user_id: z.string(),
  skill_id: z.number(),
  university_id: z.number().nullable(),
  certificate_url: z.string().nullable(),
  issued_at: z.string(),
  created_at: z.string(),
  updated_at: z.string(),
});

// Type exports
export type SkillCategory = z.infer<typeof SkillCategorySchema>;
export type Skill = z.infer<typeof SkillSchema>;
export type Challenge = z.infer<typeof ChallengeSchema>;
export type UserProgress = z.infer<typeof UserProgressSchema>;
export type ChallengeAttempt = z.infer<typeof ChallengeAttemptSchema>;
export type University = z.infer<typeof UniversitySchema>;
export type UniversityMembership = z.infer<typeof UniversityMembershipSchema>;
export type SubscriptionPlan = z.infer<typeof SubscriptionPlanSchema>;
export type UserSubscription = z.infer<typeof UserSubscriptionSchema>;
export type Badge = z.infer<typeof BadgeSchema>;
export type UserBadge = z.infer<typeof UserBadgeSchema>;
export type UserPoints = z.infer<typeof UserPointsSchema>;
export type Certificate = z.infer<typeof CertificateSchema>;

// Extended types
export type SkillWithCategory = Skill & {
  category: SkillCategory;
};

export type CategoryWithSkills = SkillCategory & {
  skills: Skill[];
};

export type UniversityWithMemberCount = University & {
  member_count: number;
};

export type SkillCategoryWithTranslation = SkillCategory & {
  localized_name: string;
  localized_description: string | null;
};

export type SkillWithTranslation = Skill & {
  localized_name: string;
  localized_description: string | null;
  category_name: string;
  category_color: string;
};

// Language support
export type SupportedLanguage = 'en' | 'ar' | 'fr' | 'es' | 'zh' | 'hi' | 'de' | 'ja' | 'pt' | 'ru';

export interface LanguageContextType {
  language: SupportedLanguage;
  setLanguage: (lang: SupportedLanguage) => void;
  t: (key: string) => string;
}
