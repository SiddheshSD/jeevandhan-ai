import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  // NBCFDC Schema-Compliant Credit Assessments
  nbcfdc_assessments: defineTable({
    // === BENEFICIARY SECTION ===
    // Personal and demographic information of the applicant
    beneficiary_name: v.string(),                    // Required
    age: v.float64(),                                // Required: 18-80
    gender: v.optional(v.string()),                  // "M", "F", "Other"
    category: v.string(),                            // Required: "SC", "ST", "OBC", "General"
    occupation: v.optional(v.string()),
    education_level: v.optional(v.float64()),        // 1-5 scale
    family_size: v.optional(v.float64()),            // minimum 1
    state: v.optional(v.string()),
    district: v.optional(v.string()),
    pincode: v.optional(v.string()),                 // 6-digit format
    consent_given: v.boolean(),                      // Required
    consent_timestamp: v.optional(v.float64()),
    data_usage_notice_ack: v.optional(v.boolean()),

    // === FINANCIAL PROFILE SECTION ===
    // User's income, expenses, and assets
    monthly_income: v.float64(),                     // Required: minimum 0
    income_sources: v.optional(v.string()),
    income_verified: v.optional(v.boolean()),
    electricity_bill_avg: v.float64(),               // Required: minimum 0
    mobile_recharge_avg: v.float64(),                // Required: minimum 0
    water_bill_avg: v.optional(v.float64()),         // minimum 0
    gas_expense_avg: v.optional(v.float64()),        // minimum 0
    rent_or_emi: v.optional(v.float64()),            // minimum 0
    grocery_and_transport: v.optional(v.float64()),  // minimum 0
    other_expenses: v.optional(v.float64()),         // minimum 0
    asset_vehicle: v.optional(v.boolean()),
    asset_fridge: v.optional(v.boolean()),
    asset_tv: v.optional(v.boolean()),
    asset_mobile: v.optional(v.boolean()),
    property_value: v.optional(v.float64()),         // minimum 0

    // === LOAN HISTORY SECTION ===
    // Existing credit and repayment information
    existing_loans_count: v.float64(),               // Required: minimum 0
    total_loan_amount: v.optional(v.float64()),      // minimum 0
    monthly_emi_total: v.float64(),                  // Required: minimum 0
    on_time_payment_ratio: v.optional(v.float64()),  // 0-1 range
    npa_flag: v.optional(v.boolean()),
    previous_borrowings_from_NBCFDC: v.optional(v.boolean()),

    // === LOAN APPLICATION SECTION ===
    // Details of the new loan request
    requested_amount: v.float64(),                   // Required: minimum 1000
    loan_purpose: v.string(),                        // Required: "Business", "Education", etc.
    tenure_months: v.float64(),                      // Required: 3-84 range
    collateral_type: v.optional(v.string()),
    guarantor_available: v.optional(v.boolean()),
    preferred_repayment_mode: v.optional(v.string()), // "Bank transfer", "Cash", "UPI"

    // === DERIVED FEATURES SECTION ===
    // System-calculated financial metrics
    total_expenses: v.optional(v.float64()),
    expense_ratio: v.optional(v.float64()),          // 0-1 range
    debt_to_income: v.optional(v.float64()),         // 0-1 range
    saving_ratio: v.optional(v.float64()),           // 0-1 range
    loan_to_income_ratio: v.optional(v.float64()),   // 0-1 range
    income_proxy_from_consumption: v.optional(v.float64()),
    repayment_score: v.optional(v.float64()),        // 0-100 range
    income_score: v.optional(v.float64()),           // 0-100 range
    composite_score: v.optional(v.float64()),        // 0-100 range
    confidence_level: v.optional(v.float64()),       // 0-1 range

    // === CREDIT ASSESSMENT SECTION ===
    // Final AI + TCS scoring output
    credit_score: v.optional(v.float64()),           // 300-900 range
    risk_category: v.optional(v.string()),           // "Low Risk", "Medium Risk", "High Risk"
    risk_band: v.optional(v.string()),               // Risk-Need matrix categories
    recommendation: v.optional(v.string()),          // "Auto-Approve", "Manual Review", "Reject"
    model_version: v.optional(v.string()),
    data_completeness: v.optional(v.float64()),      // 0-1 range
    assessment_timestamp: v.optional(v.float64()),

    // === METADATA SECTION ===
    // System and tracking metadata
    user_id: v.string(),                            // Primary identifier
    channel_partner_id: v.optional(v.string()),
    ip_address: v.optional(v.string()),
    created_at: v.float64(),                        // Timestamp
    last_updated: v.optional(v.float64()),          // Timestamp
  })
  .index("by_user", ["user_id"])
  .index("by_beneficiary", ["beneficiary_name"])
  .index("by_timestamp", ["created_at"])
  .index("by_category", ["category"])
  .index("by_credit_score", ["credit_score"])
  .index("by_risk_category", ["risk_category"])
  .index("by_recommendation", ["recommendation"]),

  // Enhanced AI Credit Score Requests (Legacy - keep for backward compatibility)
  credit_requests: defineTable({
    user_id: v.string(),
    user_email: v.optional(v.string()),
    
    // Financial inputs
    income: v.float64(),
    electricity: v.float64(),
    mobile: v.float64(),
    water: v.float64(),
    gas: v.float64(),
    ghar_patti: v.float64(),
    secondary: v.float64(),
    
    // Loan information
    existing_emis: v.array(v.object({
      amount: v.float64(),
      duration: v.float64(),
      interest: v.float64(),
      emi: v.float64(),
      emi_index: v.optional(v.float64())
    })),
    new_loans: v.array(v.object({
      amount: v.float64(),
      duration: v.float64(),
      interest: v.float64(),
      emi: v.float64()
    })),
    
    // Results
    credit_score: v.float64(),
    risk_category: v.string(),
    total_emi: v.float64(),
    expense_ratio: v.float64(),
    disposable_income: v.float64(),
    
    // Metadata
    request_timestamp: v.float64(),
    ip_address: v.optional(v.string()),
  })
  .index("by_user", ["user_id"])
  .index("by_email", ["user_email"])
  .index("by_timestamp", ["request_timestamp"]),

  // TCS Framework Assessments (Legacy)
  tcs_assessments: defineTable({
    user_id: v.string(),
    
    // Required Core Fields
    beneficiary_name: v.string(),
    monthly_income: v.float64(),
    requested_amount: v.float64(),
    age: v.float64(),
    consent_given: v.boolean(),
    
    // Enhanced Demographics
    gender: v.optional(v.string()),
    category: v.optional(v.string()),
    occupation: v.optional(v.string()),
    education_level: v.optional(v.float64()),
    family_size: v.optional(v.float64()),
    
    // Geographic Information
    state: v.optional(v.string()),
    district: v.optional(v.string()),
    pincode: v.optional(v.string()),
    
    // Income & Employment
    income_sources: v.optional(v.string()),
    income_verified: v.optional(v.boolean()),
    bank_name: v.optional(v.string()),
    account_type: v.optional(v.string()),
    account_vintage_months: v.optional(v.float64()),
    
    // Credit History
    existing_loans: v.optional(v.float64()),
    loan_repayment_history: v.optional(v.string()),
    cibil_score: v.optional(v.float64()),
    credit_cards: v.optional(v.float64()),
    bank_relationships: v.optional(v.string()),
    
    // Assets
    property_owned: v.optional(v.string()),
    property_value: v.optional(v.float64()),
    vehicle_owned: v.optional(v.string()),
    vehicle_value: v.optional(v.float64()),
    gold_value: v.optional(v.float64()),
    fixed_deposits: v.optional(v.float64()),
    mutual_funds: v.optional(v.float64()),
    shares_bonds: v.optional(v.float64()),
    other_investments: v.optional(v.float64()),
    total_liabilities: v.optional(v.float64()),
    
    // Business Information
    business_type: v.optional(v.string()),
    business_vintage: v.optional(v.float64()),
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
    overall_score: v.optional(v.float64()),
    risk_category: v.optional(v.string()),
    approval_status: v.optional(v.string()),
    recommended_loan_amount: v.optional(v.float64()),
    suggested_interest_rate: v.optional(v.float64()),
    
    // Pillar Scores
    credit_history_pillar: v.optional(v.float64()),
    capacity_pillar: v.optional(v.float64()),
    demographics_pillar: v.optional(v.float64()),
    liquidity_pillar: v.optional(v.float64()),
    
    // Derived Features
    debt_to_income: v.optional(v.float64()),
    saving_ratio: v.optional(v.float64()),
    income_proxy_from_consumption: v.optional(v.float64()),
    on_time_rate: v.optional(v.float64()),
    consumption_pattern_index: v.optional(v.float64()),
    loan_to_income_ratio: v.optional(v.float64()),
    category_risk_factor: v.optional(v.float64()),
    confidence_level: v.optional(v.float64()),
    
    // Metadata
    assessment_timestamp: v.float64(),
    model_version: v.optional(v.string()),
  })
  .index("by_user", ["user_id"])
  .index("by_beneficiary", ["beneficiary_name"])
  .index("by_timestamp", ["assessment_timestamp"])
  .index("by_score", ["overall_score"]),
  
  // User Profiles (Legacy - compatible with existing data)
  users: defineTable({
    user_id: v.optional(v.string()),  // Made optional for backward compatibility
    email: v.string(),
    name: v.optional(v.string()),
    phone: v.optional(v.string()),
    age: v.optional(v.float64()),
    occupation: v.optional(v.string()),
    monthly_income: v.optional(v.float64()),
    created_at: v.float64(),
    last_active: v.float64(),
    total_requests: v.float64(),
    avg_credit_score: v.optional(v.float64()),
  })
  .index("by_email", ["email"]),
  
  // Analytics/Stats
  daily_stats: defineTable({
    date: v.string(), // YYYY-MM-DD
    total_requests: v.number(),
    avg_credit_score: v.number(),
    unique_users: v.number(),
    total_loan_amount: v.number(),
  })
  .index("by_date", ["date"]),
});