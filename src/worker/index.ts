import { Hono } from "hono";
import { cors } from "hono/cors";
import { SkillCategorySchema, SkillSchema, UniversitySchema, SubscriptionPlanSchema, BadgeSchema } from "@/shared/types";

const app = new Hono<{ Bindings: Env }>();

app.use("*", cors());

// Get all skill categories with translation support
app.get("/api/categories", async (c) => {
  try {
    const db = c.env.DB;
    const lang = c.req.query("lang") || "en";
    
    const result = await db.prepare(`
      SELECT 
        sc.*,
        COALESCE(sct.name, sc.name) as localized_name,
        COALESCE(sct.description, sc.description) as localized_description
      FROM skill_categories sc
      LEFT JOIN skill_category_translations sct ON sc.id = sct.category_id AND sct.language_code = ?
      ORDER BY sc.name ASC
    `).bind(lang).all();
    
    const categories = result.results.map(row => ({
      ...SkillCategorySchema.parse(row),
      localized_name: row.localized_name,
      localized_description: row.localized_description
    }));
    
    return c.json({ categories });
  } catch (error) {
    console.error("Error fetching categories:", error);
    return c.json({ error: "Failed to fetch categories" }, 500);
  }
});

// Get skills by category with translation support
app.get("/api/categories/:categoryId/skills", async (c) => {
  try {
    const categoryId = c.req.param("categoryId");
    const lang = c.req.query("lang") || "en";
    const db = c.env.DB;
    
    const result = await db.prepare(`
      SELECT 
        s.*,
        COALESCE(st.name, s.name) as localized_name,
        COALESCE(st.description, s.description) as localized_description,
        COALESCE(sct.name, sc.name) as category_name,
        sc.color as category_color,
        sc.icon as category_icon
      FROM skills s
      JOIN skill_categories sc ON s.category_id = sc.id
      LEFT JOIN skill_translations st ON s.id = st.skill_id AND st.language_code = ?
      LEFT JOIN skill_category_translations sct ON sc.id = sct.category_id AND sct.language_code = ?
      WHERE s.category_id = ? AND s.is_active = 1
      ORDER BY s.difficulty_level ASC, s.name ASC
    `).bind(lang, lang, categoryId).all();
    
    const skills = result.results.map(row => ({
      ...SkillSchema.parse(row),
      localized_name: row.localized_name,
      localized_description: row.localized_description,
      category_name: row.category_name,
      category_color: row.category_color,
      category_icon: row.category_icon
    }));
    
    return c.json({ skills });
  } catch (error) {
    console.error("Error fetching skills:", error);
    return c.json({ error: "Failed to fetch skills" }, 500);
  }
});

// Get all skills with categories and translation support
app.get("/api/skills", async (c) => {
  try {
    const db = c.env.DB;
    const lang = c.req.query("lang") || "en";
    
    const result = await db.prepare(`
      SELECT 
        s.*,
        COALESCE(st.name, s.name) as localized_name,
        COALESCE(st.description, s.description) as localized_description,
        COALESCE(sct.name, sc.name) as category_name,
        sc.color as category_color,
        sc.icon as category_icon
      FROM skills s
      JOIN skill_categories sc ON s.category_id = sc.id
      LEFT JOIN skill_translations st ON s.id = st.skill_id AND st.language_code = ?
      LEFT JOIN skill_category_translations sct ON sc.id = sct.category_id AND sct.language_code = ?
      WHERE s.is_active = 1
      ORDER BY sc.name ASC, s.difficulty_level ASC, s.name ASC
    `).bind(lang, lang).all();
    
    const skills = result.results.map(row => ({
      ...SkillSchema.parse(row),
      localized_name: row.localized_name,
      localized_description: row.localized_description,
      category_name: row.category_name,
      category_color: row.category_color,
      category_icon: row.category_icon
    }));
    
    return c.json({ skills });
  } catch (error) {
    console.error("Error fetching skills:", error);
    return c.json({ error: "Failed to fetch skills" }, 500);
  }
});

// Get skill details
app.get("/api/skills/:skillId", async (c) => {
  try {
    const skillId = c.req.param("skillId");
    const lang = c.req.query("lang") || "en";
    const db = c.env.DB;
    
    const result = await db.prepare(`
      SELECT 
        s.*,
        COALESCE(st.name, s.name) as localized_name,
        COALESCE(st.description, s.description) as localized_description,
        COALESCE(sct.name, sc.name) as category_name,
        sc.color as category_color,
        sc.icon as category_icon
      FROM skills s
      JOIN skill_categories sc ON s.category_id = sc.id
      LEFT JOIN skill_translations st ON s.id = st.skill_id AND st.language_code = ?
      LEFT JOIN skill_category_translations sct ON sc.id = sct.category_id AND sct.language_code = ?
      WHERE s.id = ?
    `).bind(lang, lang, skillId).first();
    
    if (!result) {
      return c.json({ error: "Skill not found" }, 404);
    }
    
    const skill = {
      ...SkillSchema.parse(result),
      localized_name: result.localized_name,
      localized_description: result.localized_description,
      category_name: result.category_name,
      category_color: result.category_color,
      category_icon: result.category_icon
    };
    
    return c.json({ skill });
  } catch (error) {
    console.error("Error fetching skill:", error);
    return c.json({ error: "Failed to fetch skill" }, 500);
  }
});

// Get universities by region
app.get("/api/universities", async (c) => {
  try {
    const db = c.env.DB;
    const region = c.req.query("region");
    
    let query = `
      SELECT 
        u.*,
        COUNT(um.id) as member_count
      FROM universities u
      LEFT JOIN university_memberships um ON u.id = um.university_id AND um.verification_status = 'verified'
      WHERE u.is_active = 1
    `;
    
    const params: any[] = [];
    if (region && region !== 'all') {
      query += ` AND u.region = ?`;
      params.push(region);
    }
    
    query += ` GROUP BY u.id ORDER BY member_count DESC, u.name ASC`;
    
    const result = await db.prepare(query).bind(...params).all();
    
    const universities = result.results.map(row => ({
      ...UniversitySchema.parse(row),
      member_count: row.member_count || 0
    }));
    
    return c.json({ universities });
  } catch (error) {
    console.error("Error fetching universities:", error);
    return c.json({ error: "Failed to fetch universities" }, 500);
  }
});

// Get university details
app.get("/api/universities/:universityId", async (c) => {
  try {
    const universityId = c.req.param("universityId");
    const db = c.env.DB;
    
    const result = await db.prepare(`
      SELECT 
        u.*,
        COUNT(um.id) as member_count
      FROM universities u
      LEFT JOIN university_memberships um ON u.id = um.university_id AND um.verification_status = 'verified'
      WHERE u.id = ?
      GROUP BY u.id
    `).bind(universityId).first();
    
    if (!result) {
      return c.json({ error: "University not found" }, 404);
    }
    
    const university = {
      ...UniversitySchema.parse(result),
      member_count: result.member_count || 0
    };
    
    return c.json({ university });
  } catch (error) {
    console.error("Error fetching university:", error);
    return c.json({ error: "Failed to fetch university" }, 500);
  }
});

// Get subscription plans
app.get("/api/subscription-plans", async (c) => {
  try {
    const db = c.env.DB;
    
    const result = await db.prepare(`
      SELECT * FROM subscription_plans 
      WHERE is_active = 1
      ORDER BY price_usd ASC
    `).all();
    
    const plans = result.results.map(row => SubscriptionPlanSchema.parse(row));
    return c.json({ plans });
  } catch (error) {
    console.error("Error fetching subscription plans:", error);
    return c.json({ error: "Failed to fetch subscription plans" }, 500);
  }
});

// Get available badges
app.get("/api/badges", async (c) => {
  try {
    const db = c.env.DB;
    
    const result = await db.prepare(`
      SELECT * FROM badges 
      WHERE is_active = 1
      ORDER BY points_required ASC
    `).all();
    
    const badges = result.results.map(row => BadgeSchema.parse(row));
    return c.json({ badges });
  } catch (error) {
    console.error("Error fetching badges:", error);
    return c.json({ error: "Failed to fetch badges" }, 500);
  }
});

// University leaderboard
app.get("/api/universities/:universityId/leaderboard", async (c) => {
  try {
    const universityId = c.req.param("universityId");
    const db = c.env.DB;
    
    const result = await db.prepare(`
      SELECT 
        up.user_id,
        up.total_points,
        up.monthly_points,
        COUNT(ub.id) as badge_count,
        ROW_NUMBER() OVER (ORDER BY up.total_points DESC) as rank
      FROM user_points up
      LEFT JOIN user_badges ub ON up.user_id = ub.user_id AND ub.university_id = ?
      WHERE up.university_id = ?
      GROUP BY up.user_id, up.total_points, up.monthly_points
      ORDER BY up.total_points DESC
      LIMIT 50
    `).bind(universityId, universityId).all();
    
    return c.json({ leaderboard: result.results });
  } catch (error) {
    console.error("Error fetching leaderboard:", error);
    return c.json({ error: "Failed to fetch leaderboard" }, 500);
  }
});

// Search skills and universities
app.get("/api/search", async (c) => {
  try {
    const query = c.req.query("q");
    const lang = c.req.query("lang") || "en";
    const type = c.req.query("type") || "all"; // skills, universities, all
    const db = c.env.DB;
    
    if (!query || query.length < 2) {
      return c.json({ skills: [], universities: [] });
    }
    
    const results: any = {};
    
    if (type === "skills" || type === "all") {
      const skillsResult = await db.prepare(`
        SELECT 
          s.*,
          COALESCE(st.name, s.name) as localized_name,
          COALESCE(st.description, s.description) as localized_description,
          COALESCE(sct.name, sc.name) as category_name,
          sc.color as category_color
        FROM skills s
        JOIN skill_categories sc ON s.category_id = sc.id
        LEFT JOIN skill_translations st ON s.id = st.skill_id AND st.language_code = ?
        LEFT JOIN skill_category_translations sct ON sc.id = sct.category_id AND sct.language_code = ?
        WHERE s.is_active = 1 
        AND (
          s.name LIKE ? OR s.description LIKE ? OR
          st.name LIKE ? OR st.description LIKE ?
        )
        ORDER BY s.name ASC
        LIMIT 20
      `).bind(lang, lang, `%${query}%`, `%${query}%`, `%${query}%`, `%${query}%`).all();
      
      results.skills = skillsResult.results.map(row => ({
        ...SkillSchema.parse(row),
        localized_name: row.localized_name,
        localized_description: row.localized_description,
        category_name: row.category_name,
        category_color: row.category_color
      }));
    }
    
    if (type === "universities" || type === "all") {
      const universitiesResult = await db.prepare(`
        SELECT 
          u.*,
          COUNT(um.id) as member_count
        FROM universities u
        LEFT JOIN university_memberships um ON u.id = um.university_id AND um.verification_status = 'verified'
        WHERE u.is_active = 1 
        AND (
          u.name LIKE ? OR u.country LIKE ? OR u.domain LIKE ? OR
          u.name_ar LIKE ? OR u.description LIKE ? OR u.description_ar LIKE ?
        )
        GROUP BY u.id
        ORDER BY member_count DESC, u.name ASC
        LIMIT 20
      `).bind(`%${query}%`, `%${query}%`, `%${query}%`, `%${query}%`, `%${query}%`, `%${query}%`).all();
      
      results.universities = universitiesResult.results.map(row => ({
        ...UniversitySchema.parse(row),
        member_count: row.member_count || 0
      }));
    }
    
    return c.json(results);
  } catch (error) {
    console.error("Error searching:", error);
    return c.json({ error: "Search failed" }, 500);
  }
});

export default app;
