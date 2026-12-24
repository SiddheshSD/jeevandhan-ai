import { query } from "./_generated/server";
import { v } from "convex/values";

// Get analytics dashboard data
export const getDashboardStats = query({
  handler: async (ctx) => {
    const last7Days = Array.from({ length: 7 }, (_, i) => {
      const date = new Date();
      date.setDate(date.getDate() - i);
      return date.toISOString().split('T')[0];
    });
    
    const stats = await Promise.all(
      last7Days.map(async (date) => {
        const dayStats = await ctx.db
          .query("daily_stats")
          .withIndex("by_date", (q) => q.eq("date", date))
          .first();
        return { date, requests: dayStats?.total_requests || 0 };
      })
    );
    
    const totalUsers = await ctx.db.query("users").collect();
    const totalRequests = await ctx.db.query("credit_requests").collect();
    
    return {
      total_users: totalUsers.length,
      total_requests: totalRequests.length,
      last_7_days: stats.reverse(),
    };
  },
});

// Get credit score distribution
export const getCreditScoreDistribution = query({
  handler: async (ctx) => {
    const requests = await ctx.db.query("credit_requests").collect();
    
    const distribution = {
      "300-500": 0,
      "500-650": 0,
      "650-750": 0,
      "750-850": 0,
    };
    
    requests.forEach(req => {
      const score = req.credit_score;
      if (score < 500) distribution["300-500"]++;
      else if (score < 650) distribution["500-650"]++;
      else if (score < 750) distribution["650-750"]++;
      else distribution["750-850"]++;
    });
    
    return distribution;
  },
});

// Get top users by credit score
export const getTopUsers = query({
  args: { limit: v.optional(v.number()) },
  handler: async (ctx, { limit = 10 }) => {
    const users = await ctx.db.query("users").collect();
    
    return users
      .filter(user => user.avg_credit_score !== undefined)
      .sort((a, b) => (b.avg_credit_score || 0) - (a.avg_credit_score || 0))
      .slice(0, limit)
      .map(user => ({
        email: user.email,
        name: user.name,
        avg_credit_score: user.avg_credit_score,
        total_requests: user.total_requests,
      }));
  },
});

// Get recent activity
export const getRecentActivity = query({
  args: { limit: v.optional(v.number()) },
  handler: async (ctx, { limit = 20 }) => {
    return await ctx.db
      .query("credit_requests")
      .order("desc")
      .take(limit);
  },
});