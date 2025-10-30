
-- Drop indexes
DROP INDEX idx_user_course_enrollments_user_month;
DROP INDEX idx_skill_translations_skill_id;
DROP INDEX idx_skill_category_translations_category_id;
DROP INDEX idx_certificates_user_id;
DROP INDEX idx_user_badges_user_id;
DROP INDEX idx_user_points_university_id;
DROP INDEX idx_user_points_user_id;
DROP INDEX idx_user_subscriptions_user_id;
DROP INDEX idx_university_memberships_university_id;
DROP INDEX idx_university_memberships_user_id;

-- Drop tables in reverse order
DROP TABLE user_course_enrollments;
DROP TABLE university_challenges;
DROP TABLE skill_translations;
DROP TABLE skill_category_translations;
DROP TABLE certificates;
DROP TABLE user_points;
DROP TABLE user_badges;
DROP TABLE badges;
DROP TABLE user_subscriptions;
DROP TABLE subscription_plans;
DROP TABLE university_memberships;
DROP TABLE universities;
