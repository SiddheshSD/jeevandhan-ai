import { mutation, query } from "./_generated/server";
import { v } from "convex/values";
import { MutationCtx } from "./_generated/server";

// Save Enhanced AI credit score calculation
export const saveCreditRequest = mutation({
  args: {
    user_id: v.string(),
    user_email: v.optional(v.string()),
    income: v.number(),
    electricity: v.number(),
    mobile: v.number(),
    water: v.number(),
    gas: v.number(),
    ghar_patti: v.number(),
    secondary: v.number(),
    existing_emis: v.array(v.object({
      amount: v.number(),
      duration: v.number(),
      interest: v.number(),
      emi: v.number(),
      emi_index: v.optional(v.number())
    })),
    new_loans: v.array(v.object({
      amount: v.number(),
      duration: v.number(),
      interest: v.number(),
      emi: v.number()
    })),
    credit_score: v.number(),
    risk_category: v.string(),
    total_emi: v.number(),
    expense_ratio: v.number(),
    disposable_income: v.number(),
    ip_address: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    // Save the credit request
    const requestId = await ctx.db.insert("credit_requests", {
      ...args,
      request_timestamp: Date.now(),
    });
    
    // Update user stats if user provided
    if (args.user_email) {
      await updateUserStats(ctx, args.user_email, args.credit_score);
    }
    
    // Update daily stats
    await updateDailyStats(ctx, args.credit_score, args.total_emi);
    
    return requestId;
  },
});

// Get user's credit history
export const getUserCreditHistory = query({
  args: { 
    user_email: v.string(),
    limit: v.optional(v.number())
  },
  handler: async (ctx, { user_email, limit = 10 }) => {
    return await ctx.db
      .query("credit_requests")
      .withIndex("by_email", (q) => q.eq("user_email", user_email))
      .order("desc")
      .take(limit);
  },
});

// Get recent requests (for admin)
export const getRecentRequests = query({
  args: { limit: v.optional(v.number()) },
  handler: async (ctx, { limit = 50 }) => {
    return await ctx.db
      .query("credit_requests")
      .order("desc")
      .take(limit);
  },
});

// Get user profile
export const getUserProfile = query({
  args: { email: v.string() },
  handler: async (ctx, { email }) => {
    return await ctx.db
      .query("users")
      .withIndex("by_email", (q) => q.eq("email", email))
      .first();
  },
});

// Create or update user
export const upsertUser = mutation({
  args: {
    user_id: v.string(),
    email: v.string(),
    name: v.optional(v.string()),
    phone: v.optional(v.string()),
    age: v.optional(v.number()),
    occupation: v.optional(v.string()),
    monthly_income: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    // Try to find user by user_id first, then by email
    let existingUser = await ctx.db
      .query("users")
      .filter((q) => q.eq(q.field("user_id"), args.user_id))
      .first();
      
    if (!existingUser) {
      existingUser = await ctx.db
        .query("users")
        .withIndex("by_email", (q) => q.eq("email", args.email))
        .first();
    }
      
    if (existingUser) {
      await ctx.db.patch(existingUser._id, {
        ...args,
        last_active: Date.now(),
      });
      return existingUser._id;
    } else {
      return await ctx.db.insert("users", {
        ...args,
        created_at: Date.now(),
        last_active: Date.now(),
        total_requests: 0,
      });
    }
  },
});
// Helper function to update user stats
async function updateUserStats(ctx: MutationCtx, email: string, creditScore: number) {
  const user = await ctx.db
    .query("users")
    .withIndex("by_email", (q) => q.eq("email", email))
    .first();
    
  if (user) {
    // Calculate new average credit score
    const userRequests = await ctx.db
      .query("credit_requests")
      .withIndex("by_email", (q) => q.eq("user_email", email))
      .collect();
      
    const avgScore = userRequests.length > 0 
      ? userRequests.reduce((sum, req) => sum + req.credit_score, 0) / userRequests.length
      : creditScore;
    
    await ctx.db.patch(user._id, {
      last_active: Date.now(),
      total_requests: user.total_requests + 1,
      avg_credit_score: avgScore,
    });
  } else {
    // Create new user
    await ctx.db.insert("users", {
      email,
      created_at: Date.now(),
      last_active: Date.now(),
      total_requests: 1,
      avg_credit_score: creditScore,
    });
  }
}
// Helper function to update daily stats
async function updateDailyStats(ctx: MutationCtx, creditScore: number, totalEmi: number) {
  const today = new Date().toISOString().split('T')[0]; // YYYY-MM-DD
  
  const existingStats = await ctx.db
    .query("daily_stats")
    .withIndex("by_date", (q) => q.eq("date", today))
    .first();
    
  if (existingStats) {
    const newTotal = existingStats.total_requests + 1;
    const newAvgScore = (existingStats.avg_credit_score * existingStats.total_requests + creditScore) / newTotal;
    
    await ctx.db.patch(existingStats._id, {
      total_requests: newTotal,
      avg_credit_score: newAvgScore,
      total_loan_amount: existingStats.total_loan_amount + totalEmi,
    });
  } else {
    // Get unique users for today
    const todayStart = new Date(today).getTime();
    const todayEnd = todayStart + 24 * 60 * 60 * 1000;
    
    const todayRequests = await ctx.db
      .query("credit_requests")
      .filter((q) => 
        q.and(
          q.gte(q.field("request_timestamp"), todayStart),
          q.lt(q.field("request_timestamp"), todayEnd)
        )
      )
      .collect();
    
    const uniqueEmails = new Set(
      todayRequests
        .map(req => req.user_email)
        .filter(email => email !== undefined)
    );
    
    await ctx.db.insert("daily_stats", {
      date: today,
      total_requests: 1,
      avg_credit_score: creditScore,
      unique_users: uniqueEmails.size,
      total_loan_amount: totalEmi,
    });
  }
}

// Save TCS Framework assessment
export const saveTcsAssessment = mutation({
  args: {
    user_id: v.string(),
    // Required Core Fields
    beneficiary_name: v.string(),
    monthly_income: v.number(),
    requested_amount: v.number(),
    age: v.number(),
    consent_given: v.boolean(),
    // Enhanced Demographics
    gender: v.optional(v.string()),
    category: v.optional(v.string()),
    occupation: v.optional(v.string()),
    education_level: v.optional(v.number()),
    family_size: v.optional(v.number()),
    // Geographic Information
    state: v.optional(v.string()),
    district: v.optional(v.string()),
    pincode: v.optional(v.string()),
    // Income & Employment
    income_sources: v.optional(v.string()),
    income_verified: v.optional(v.boolean()),
    bank_name: v.optional(v.string()),
    account_type: v.optional(v.string()),
    account_vintage_months: v.optional(v.number()),
    // Credit History
    existing_loans: v.optional(v.number()),
    loan_repayment_history: v.optional(v.string()),
    cibil_score: v.optional(v.number()),
    credit_cards: v.optional(v.number()),
    bank_relationships: v.optional(v.string()),
    // Assets
    property_owned: v.optional(v.string()),
    property_value: v.optional(v.number()),
    vehicle_owned: v.optional(v.string()),
    vehicle_value: v.optional(v.number()),
    gold_value: v.optional(v.number()),
    fixed_deposits: v.optional(v.number()),
    mutual_funds: v.optional(v.number()),
    shares_bonds: v.optional(v.number()),
    other_investments: v.optional(v.number()),
    total_liabilities: v.optional(v.number()),
    // Business Information
    business_type: v.optional(v.string()),
    business_vintage: v.optional(v.number()),
    business_location: v.optional(v.string()),
    market_area: v.optional(v.string()),
    // Financial Behavior
    savings_pattern: v.optional(v.string()),
    expense_pattern: v.optional(v.string()),
    investment_pattern: v.optional(v.string()),
    loan_purpose: v.optional(v.string()),
    collateral_offered: v.optional(v.string()),
    guarantor_available: v.optional(v.boolean()),
    // TCS Results
    overall_score: v.optional(v.number()),
    risk_category: v.optional(v.string()),
    approval_status: v.optional(v.string()),
    recommended_loan_amount: v.optional(v.number()),
    suggested_interest_rate: v.optional(v.number()),
    // Pillar Scores
    credit_history_pillar: v.optional(v.number()),
    capacity_pillar: v.optional(v.number()),
    demographics_pillar: v.optional(v.number()),
    liquidity_pillar: v.optional(v.number()),
    // Derived Features
    debt_to_income: v.optional(v.number()),
    saving_ratio: v.optional(v.number()),
    income_proxy_from_consumption: v.optional(v.number()),
    on_time_rate: v.optional(v.number()),
    consumption_pattern_index: v.optional(v.number()),
    loan_to_income_ratio: v.optional(v.number()),
    category_risk_factor: v.optional(v.number()),
    confidence_level: v.optional(v.number()),
    // Metadata
    model_version: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    // Save the TCS assessment
    const assessmentId = await ctx.db.insert("tcs_assessments", {
      ...args,
      assessment_timestamp: Date.now(),
    });
    
    return assessmentId;
  },
});

// Get TCS assessments by user
export const getTcsAssessmentsByUser = query({
  args: { 
    user_id: v.string(),
    limit: v.optional(v.number()) 
  },
  handler: async (ctx, { user_id, limit = 10 }) => {
    return await ctx.db
      .query("tcs_assessments")
      .withIndex("by_user", (q) => q.eq("user_id", user_id))
      .order("desc")
      .take(limit);
  },
});

// =============================================================================
// NBCFDC SCHEMA-COMPLIANT FUNCTIONS
// =============================================================================

// Create NBCFDC Assessment (Schema-compliant)
export const createNBCFDCAssessment = mutation({
  args: {
    // BENEFICIARY SECTION - Required fields
    beneficiary_name: v.string(),
    age: v.number(),
    category: v.string(),
    consent_given: v.boolean(),
    
    // BENEFICIARY SECTION - Optional fields
    gender: v.optional(v.string()),
    occupation: v.optional(v.string()),
    education_level: v.optional(v.number()),
    family_size: v.optional(v.number()),
    state: v.optional(v.string()),
    district: v.optional(v.string()),
    pincode: v.optional(v.string()),
    consent_timestamp: v.optional(v.number()),
    data_usage_notice_ack: v.optional(v.boolean()),

    // FINANCIAL PROFILE SECTION - Required fields
    monthly_income: v.number(),
    electricity_bill_avg: v.number(),
    mobile_recharge_avg: v.number(),
    
    // FINANCIAL PROFILE SECTION - Optional fields
    income_sources: v.optional(v.string()),
    income_verified: v.optional(v.boolean()),
    water_bill_avg: v.optional(v.number()),
    gas_expense_avg: v.optional(v.number()),
    rent_or_emi: v.optional(v.number()),
    grocery_and_transport: v.optional(v.number()),
    other_expenses: v.optional(v.number()),
    asset_vehicle: v.optional(v.boolean()),
    asset_fridge: v.optional(v.boolean()),
    asset_tv: v.optional(v.boolean()),
    asset_mobile: v.optional(v.boolean()),
    property_value: v.optional(v.number()),

    // LOAN HISTORY SECTION - Required fields
    existing_loans_count: v.number(),
    monthly_emi_total: v.number(),
    
    // LOAN HISTORY SECTION - Optional fields
    total_loan_amount: v.optional(v.number()),
    on_time_payment_ratio: v.optional(v.number()),
    npa_flag: v.optional(v.boolean()),
    previous_borrowings_from_NBCFDC: v.optional(v.boolean()),

    // LOAN APPLICATION SECTION - Required fields
    requested_amount: v.number(),
    loan_purpose: v.string(),
    tenure_months: v.number(),
    
    // LOAN APPLICATION SECTION - Optional fields
    collateral_type: v.optional(v.string()),
    guarantor_available: v.optional(v.boolean()),
    preferred_repayment_mode: v.optional(v.string()),

    // DERIVED FEATURES SECTION - All optional (system-calculated)
    total_expenses: v.optional(v.number()),
    expense_ratio: v.optional(v.number()),
    debt_to_income: v.optional(v.number()),
    saving_ratio: v.optional(v.number()),
    loan_to_income_ratio: v.optional(v.number()),
    income_proxy_from_consumption: v.optional(v.number()),
    repayment_score: v.optional(v.number()),
    income_score: v.optional(v.number()),
    composite_score: v.optional(v.number()),
    confidence_level: v.optional(v.number()),

    // CREDIT ASSESSMENT SECTION - All optional (system results)
    credit_score: v.optional(v.number()),
    risk_category: v.optional(v.string()),
    risk_band: v.optional(v.string()),
    recommendation: v.optional(v.string()),
    model_version: v.optional(v.string()),
    data_completeness: v.optional(v.number()),
    assessment_timestamp: v.optional(v.number()),

    // METADATA SECTION - Required and optional
    user_id: v.string(),
    channel_partner_id: v.optional(v.string()),
    ip_address: v.optional(v.string()),
    last_updated: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const assessmentId = await ctx.db.insert("nbcfdc_assessments", {
      ...args,
      created_at: Date.now(),
      last_updated: args.last_updated || Date.now(),
    });
    
    return assessmentId;
  },
});

// Get all NBCFDC Assessments
export const getAllNBCFDCAssessments = query({
  args: { limit: v.optional(v.number()) },
  handler: async (ctx, { limit = 50 }) => {
    return await ctx.db
      .query("nbcfdc_assessments")
      .withIndex("by_timestamp", (q) => q.gt("created_at", 0))
      .order("desc")
      .take(limit);
  },
});

// Get NBCFDC Assessments by User
export const getNBCFDCAssessmentsByUser = query({
  args: { 
    user_id: v.string(),
    limit: v.optional(v.number()) 
  },
  handler: async (ctx, { user_id, limit = 10 }) => {
    return await ctx.db
      .query("nbcfdc_assessments")
      .withIndex("by_user", (q) => q.eq("user_id", user_id))
      .order("desc")
      .take(limit);
  },
});

// Get NBCFDC Assessments by Category
export const getNBCFDCAssessmentsByCategory = query({
  args: { 
    category: v.string(),
    limit: v.optional(v.number()) 
  },
  handler: async (ctx, { category, limit = 20 }) => {
    return await ctx.db
      .query("nbcfdc_assessments")
      .withIndex("by_category", (q) => q.eq("category", category))
      .order("desc")
      .take(limit);
  },
});

// Get NBCFDC Assessments by Risk Category
export const getNBCFDCAssessmentsByRisk = query({
  args: { 
    risk_category: v.string(),
    limit: v.optional(v.number()) 
  },
  handler: async (ctx, { risk_category, limit = 20 }) => {
    return await ctx.db
      .query("nbcfdc_assessments")
      .withIndex("by_risk_category", (q) => q.eq("risk_category", risk_category))
      .order("desc")
      .take(limit);
  },
});

// Delete NBCFDC Assessment
export const deleteNBCFDCAssessment = mutation({
  args: { id: v.id("nbcfdc_assessments") },
  handler: async (ctx, { id }) => {
    await ctx.db.delete(id);
  },
});

// Update NBCFDC Assessment
export const updateNBCFDCAssessment = mutation({
  args: {
    id: v.id("nbcfdc_assessments"),
    // Allow partial updates - include same fields as create but all optional
    beneficiary_name: v.optional(v.string()),
    age: v.optional(v.number()),
    category: v.optional(v.string()),
    consent_given: v.optional(v.boolean()),
    gender: v.optional(v.string()),
    occupation: v.optional(v.string()),
    education_level: v.optional(v.number()),
    family_size: v.optional(v.number()),
    state: v.optional(v.string()),
    district: v.optional(v.string()),
    pincode: v.optional(v.string()),
    consent_timestamp: v.optional(v.number()),
    data_usage_notice_ack: v.optional(v.boolean()),
    monthly_income: v.optional(v.number()),
    electricity_bill_avg: v.optional(v.number()),
    mobile_recharge_avg: v.optional(v.number()),
    income_sources: v.optional(v.string()),
    income_verified: v.optional(v.boolean()),
    water_bill_avg: v.optional(v.number()),
    gas_expense_avg: v.optional(v.number()),
    rent_or_emi: v.optional(v.number()),
    grocery_and_transport: v.optional(v.number()),
    other_expenses: v.optional(v.number()),
    asset_vehicle: v.optional(v.boolean()),
    asset_fridge: v.optional(v.boolean()),
    asset_tv: v.optional(v.boolean()),
    asset_mobile: v.optional(v.boolean()),
    property_value: v.optional(v.number()),
    existing_loans_count: v.optional(v.number()),
    monthly_emi_total: v.optional(v.number()),
    total_loan_amount: v.optional(v.number()),
    on_time_payment_ratio: v.optional(v.number()),
    npa_flag: v.optional(v.boolean()),
    previous_borrowings_from_NBCFDC: v.optional(v.boolean()),
    requested_amount: v.optional(v.number()),
    loan_purpose: v.optional(v.string()),
    tenure_months: v.optional(v.number()),
    collateral_type: v.optional(v.string()),
    guarantor_available: v.optional(v.boolean()),
    preferred_repayment_mode: v.optional(v.string()),
    total_expenses: v.optional(v.number()),
    expense_ratio: v.optional(v.number()),
    debt_to_income: v.optional(v.number()),
    saving_ratio: v.optional(v.number()),
    loan_to_income_ratio: v.optional(v.number()),
    income_proxy_from_consumption: v.optional(v.number()),
    repayment_score: v.optional(v.number()),
    income_score: v.optional(v.number()),
    composite_score: v.optional(v.number()),
    confidence_level: v.optional(v.number()),
    credit_score: v.optional(v.number()),
    risk_category: v.optional(v.string()),
    risk_band: v.optional(v.string()),
    recommendation: v.optional(v.string()),
    model_version: v.optional(v.string()),
    data_completeness: v.optional(v.number()),
    assessment_timestamp: v.optional(v.number()),
    channel_partner_id: v.optional(v.string()),
    ip_address: v.optional(v.string()),
  },
  handler: async (ctx, { id, ...updates }) => {
    await ctx.db.patch(id, {
      ...updates,
      last_updated: Date.now(),
    });
  },
});

// Count NBCFDC Assessments
export const countNBCFDCAssessments = query({
  args: {},
  handler: async (ctx) => {
    const assessments = await ctx.db.query("nbcfdc_assessments").collect();
    return assessments.length;
  },
});