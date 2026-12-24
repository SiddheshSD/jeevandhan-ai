"""
TCS Model - Trust and Credit Score Framework Implementation (Enhanced Version)

A comprehensive credit risk assessment system based on industry standards with NBCFDC compliance.

Features:
- 4-Pillar Assessment: Credit History, Capacity, Demographics, Liquidity
- Weighted scoring system (0-100 scale, lower = better)
- Actionable recommendation matrix for loan decisions
- LARI (Loan Amount to Income Ratio) analysis
- Industry-compliant risk classification
- Enhanced demographic and socio-economic analysis
- Geographic risk mapping
- Comprehensive expense and income verification

Author: Credit Score Project Team
Version: 2.0 (Enhanced with NBCFDC Fields)
Date: October 2025
"""

import numpy as np
from datetime import datetime

# Enhanced Pillar weights (industry standard with geographic adjustment)
PILLAR_WEIGHTS = {
    "credit_history": 0.45,      # Reduced slightly to accommodate new factors
    "capacity": 0.30,            # Income and expense analysis
    "demographics": 0.20,        # Enhanced with socio-economic factors
    "liquidity": 0.05            # Emergency funds and assets
}

# TCS Score Ranges (Lower scores = Lower risk/Better creditworthiness)
TCS_RISK_CLASS = [
    (0, 25, "Low Risk"),
    (26, 60, "Moderate Risk"), 
    (61, 100, "High Risk")
]

# LARI (Loan Amount / Annual Income) thresholds
LARI_THRESHOLDS = [
    (0, 0.3, "Low Need"),
    (0.3, 1.0, "High Need")
]

# Geographic Risk Mapping (state-wise risk factors)
GEOGRAPHIC_RISK = {
    "high_risk_states": ["Bihar", "Jharkhand", "Odisha", "Chhattisgarh"],
    "medium_risk_states": ["Uttar Pradesh", "Madhya Pradesh", "Rajasthan", "West Bengal"],
    "low_risk_states": ["Maharashtra", "Gujarat", "Karnataka", "Tamil Nadu", "Punjab"]
}

# Education Level Scoring
EDUCATION_LEVELS = {
    1: "No formal education",
    2: "Primary (1-5)",
    3: "Secondary (6-10)", 
    4: "Higher Secondary (11-12)",
    5: "Graduate and above"
}

# Occupation Risk Categories
OCCUPATION_RISK = {
    "low_risk": ["salaried", "government_employee", "teacher"],
    "medium_risk": ["shopkeeper", "skilled_artisan", "small_business"],
    "high_risk": ["daily_wage", "seasonal_worker", "unskilled_labor"]
}

# Asset Scoring (for liquidity assessment)
ASSET_WEIGHTS = {
    "vehicle": 0.3,
    "fridge": 0.2,
    "tv": 0.15,
    "mobile": 0.1,
    "furniture": 0.25
}

def normalize(value, min_val, max_val, reverse=False):
    """
    Normalize a value to 0-100 scale for TCS scoring.
    
    Args:
        value (float): The value to normalize
        min_val (float): Minimum expected value
        max_val (float): Maximum expected value
        reverse (bool): If True, lower values get better scores
        
    Returns:
        float: Normalized score between 0-100
    """
    if max_val == min_val:
        return 50
    score = 100 * (value - min_val) / (max_val - min_val)
    if reverse:
        score = 100 - score
    return np.clip(score, 0, 100)

def pillar_credit_history(data):
    """Enhanced Credit History Assessment with NBCFDC compliance"""
    # Payment regularity from actual data
    on_time_ratio = data.get("on_time_payment_ratio", 0.85)
    regularity_pct = on_time_ratio * 100
    
    # Debt management
    dti = data.get("debt_to_income_ratio", data.get("debt_to_income", 0.3))
    existing_loans = data.get("existing_loans_count", 1)
    
    # NPA and default history
    npa_flag = data.get("npa_flag", False)
    previous_nbcfdc = data.get("previous_borrowings_from_NBCFDC", False)
    
    # Enhanced regularity scoring
    if regularity_pct >= 95:
        regularity_score = 5
    elif regularity_pct >= 90:
        regularity_score = 10
    elif regularity_pct >= 85:
        regularity_score = 20
    elif regularity_pct >= 75:
        regularity_score = 40
    else:
        regularity_score = 75
        
    # DTI scoring with enhanced thresholds
    if dti <= 0.15:
        dti_score = 5
    elif dti <= 0.25:
        dti_score = 15
    elif dti <= 0.40:
        dti_score = 30
    elif dti <= 0.60:
        dti_score = 55
    else:
        dti_score = 85
        
    # Loan portfolio diversity (fewer active loans = lower risk for small borrowers)
    if existing_loans == 0:
        diversity_score = 10  # New borrower
    elif existing_loans <= 2:
        diversity_score = 5   # Manageable portfolio
    elif existing_loans <= 4:
        diversity_score = 25  # Higher monitoring needed
    else:
        diversity_score = 60  # High risk
        
    # Default penalties
    npa_penalty = 30 if npa_flag else 0
    
    # NBCFDC history bonus (existing good customers get preference)
    nbcfdc_bonus = -5 if previous_nbcfdc and regularity_pct >= 90 else 0
    
    base_score = 0.5 * regularity_score + 0.3 * dti_score + 0.2 * diversity_score
    final_score = base_score + npa_penalty + nbcfdc_bonus
    
    return max(0, min(100, final_score))

def pillar_capacity(data):
    """Enhanced Capacity Assessment with detailed income and expense analysis"""
    monthly_income = data.get("monthly_income", 20000)
    
    # Detailed expense breakdown
    electricity = data.get("electricity_bill_avg", 0)
    mobile = data.get("mobile_recharge_avg", 0)
    water = data.get("water_bill_avg", 0)
    gas = data.get("gas_expense_avg", 0)
    rent_emi = data.get("rent_or_emi", 0)
    grocery_transport = data.get("grocery_and_transport", 0)
    other_expenses = data.get("other_expenses", 0)
    monthly_emi_total = data.get("monthly_emi_total", 0)
    
    # Calculate ratios
    total_expenses = electricity + mobile + water + gas + rent_emi + grocery_transport + other_expenses
    expense_ratio = total_expenses / max(monthly_income, 1)
    debt_ratio = monthly_emi_total / max(monthly_income, 1)
    
    # Income verification bonus
    income_verified = data.get("income_verified", False)
    verification_bonus = -5 if income_verified else 10
    
    # Income sources diversity
    income_sources = data.get("income_sources", "single")
    if "+" in str(income_sources) or "multiple" in str(income_sources).lower():
        income_diversity_score = 10  # Multiple sources = lower risk
    else:
        income_diversity_score = 20  # Single source = higher risk
    
    # Expense ratio scoring
    if expense_ratio <= 0.5:
        expense_score = 5
    elif expense_ratio <= 0.7:
        expense_score = 20
    elif expense_ratio <= 0.85:
        expense_score = 45
    else:
        expense_score = 80
    
    # Debt servicing capacity
    if debt_ratio <= 0.1:
        debt_score = 5
    elif debt_ratio <= 0.25:
        debt_score = 15
    elif debt_ratio <= 0.4:
        debt_score = 35
    elif debt_ratio <= 0.6:
        debt_score = 60
    else:
        debt_score = 85
    
    # Occupation-based risk
    occupation = data.get("occupation", "unknown")
    if any(occ in occupation.lower() for occ in OCCUPATION_RISK["low_risk"]):
        occupation_score = 5
    elif any(occ in occupation.lower() for occ in OCCUPATION_RISK["medium_risk"]):
        occupation_score = 20
    else:
        occupation_score = 40
    
    # Family size impact (more dependents = higher expenses)
    family_size = data.get("family_size", 4)
    if family_size <= 2:
        family_score = 10
    elif family_size <= 4:
        family_score = 20
    elif family_size <= 6:
        family_score = 35
    else:
        family_score = 50
    
    base_score = (0.3 * expense_score + 0.3 * debt_score + 
                  0.2 * occupation_score + 0.15 * income_diversity_score + 
                  0.05 * family_score)
    
    final_score = base_score + verification_bonus
    return max(0, min(100, final_score))

def pillar_demographics(data):
    """Enhanced Demographics with socio-economic and geographic factors"""
    age = data.get("age", 35)
    gender = data.get("gender", "M")
    category = data.get("category", "General")
    education_level = data.get("education_level", 3)
    state = data.get("state", "Unknown")
    
    # Age-based risk assessment (financial maturity curve)
    if 25 <= age <= 35:
        age_score = 8   # Prime earning years
    elif 36 <= age <= 50:
        age_score = 5   # Peak stability
    elif 18 <= age <= 24:
        age_score = 25  # Early career uncertainty
    elif 51 <= age <= 60:
        age_score = 15  # Pre-retirement planning
    else:
        age_score = 45  # Higher risk (very young or elderly)
    
    # Education scoring (higher education = better financial literacy)
    if education_level >= 4:
        education_score = 5
    elif education_level == 3:
        education_score = 15
    elif education_level == 2:
        education_score = 30
    else:
        education_score = 45
    
    # Geographic risk assessment
    if state in GEOGRAPHIC_RISK["low_risk_states"]:
        geo_score = 5
    elif state in GEOGRAPHIC_RISK["medium_risk_states"]:
        geo_score = 20
    elif state in GEOGRAPHIC_RISK["high_risk_states"]:
        geo_score = 35
    else:
        geo_score = 25  # Unknown state
    
    # Category-based assessment (NBCFDC eligibility factor)
    if category in ["SC", "ST"]:
        category_bonus = -3  # Eligible for special schemes
    elif category in ["OBC"]:
        category_bonus = -1  # Some schemes available
    else:
        category_bonus = 2   # General category
    
    # Gender-based fairness adjustment (minimal impact, for compliance)
    gender_adjustment = 0  # Equal treatment regardless of gender
    
    base_score = (0.4 * age_score + 0.3 * education_score + 0.25 * geo_score + 
                  0.05 * gender_adjustment)
    
    final_score = base_score + category_bonus
    return max(0, min(100, final_score))

def pillar_liquidity(data):
    """Enhanced Liquidity Assessment with asset ownership and savings patterns"""
    monthly_income = data.get("monthly_income", 20000)
    
    # Calculate savings rate from income and expenses
    total_expenses = (data.get("electricity_bill_avg", 0) + 
                     data.get("mobile_recharge_avg", 0) + 
                     data.get("water_bill_avg", 0) + 
                     data.get("gas_expense_avg", 0) + 
                     data.get("rent_or_emi", 0) + 
                     data.get("grocery_and_transport", 0) + 
                     data.get("other_expenses", 0) + 
                     data.get("monthly_emi_total", 0))
    
    calculated_savings_rate = max(0, (monthly_income - total_expenses) / monthly_income)
    savings_rate = data.get("saving_ratio", calculated_savings_rate)
    
    # Emergency fund assessment
    emergency_months = data.get("emergency_fund_months", 2)
    if emergency_months >= 6:
        emergency_score = 5
    elif emergency_months >= 3:
        emergency_score = 15
    elif emergency_months >= 1:
        emergency_score = 35
    else:
        emergency_score = 70
        
    # Savings rate scoring (adjusted for income levels)
    if savings_rate >= 0.25:
        savings_score = 5
    elif savings_rate >= 0.15:
        savings_score = 15
    elif savings_rate >= 0.05:
        savings_score = 35
    else:
        savings_score = 70
        
    # Asset ownership scoring (tangible assets as collateral)
    assets = {
        "vehicle": data.get("asset_vehicle", False),
        "fridge": data.get("asset_fridge", False),
        "tv": data.get("asset_tv", False),
        "mobile": data.get("asset_mobile", True),  # Default assume mobile ownership
        "furniture": data.get("asset_furniture", False)
    }
    
    asset_score = 0
    total_asset_weight = 0
    for asset, owned in assets.items():
        weight = ASSET_WEIGHTS[asset]
        total_asset_weight += weight
        if owned:
            asset_score += weight * 20  # Ownership reduces risk
        else:
            asset_score += weight * 60  # No ownership increases risk
    
    # Normalize asset score to 0-100
    asset_score = asset_score / total_asset_weight if total_asset_weight > 0 else 50
    
    # Financial buffer (cash reserves beyond emergency fund)
    buffer = data.get("financial_buffer", monthly_income * 0.5)
    if buffer >= monthly_income * 3:
        buffer_score = 5
    elif buffer >= monthly_income * 1.5:
        buffer_score = 20
    elif buffer >= monthly_income * 0.5:
        buffer_score = 40
    else:
        buffer_score = 70
    
    return (0.3 * emergency_score + 0.3 * savings_score + 
            0.25 * asset_score + 0.15 * buffer_score)

def calculate_data_completeness(data):
    """Calculate data completeness score for confidence assessment"""
    required_fields = [
        "monthly_income", "beneficiary_name", "age", "occupation",
        "electricity_bill_avg", "mobile_recharge_avg", "state"
    ]
    
    optional_fields = [
        "education_level", "family_size", "category", "gender",
        "water_bill_avg", "gas_expense_avg", "existing_loans_count",
        "on_time_payment_ratio", "asset_vehicle", "asset_fridge"
    ]
    
    required_present = sum(1 for field in required_fields if data.get(field) is not None)
    optional_present = sum(1 for field in optional_fields if data.get(field) is not None)
    
    required_score = (required_present / len(required_fields)) * 70  # 70% weight for required
    optional_score = (optional_present / len(optional_fields)) * 30  # 30% weight for optional
    
    return round(required_score + optional_score, 1)

def calculate_derived_features(data):
    """Calculate comprehensive system-generated derived features"""
    monthly_income = data.get("monthly_income", 20000)
    
    # Total expenses breakdown
    electricity = data.get("electricity_bill_avg", 0)
    mobile = data.get("mobile_recharge_avg", 0)
    water = data.get("water_bill_avg", 0)
    gas = data.get("gas_expense_avg", 0)
    rent_emi = data.get("rent_or_emi", 0)
    grocery_transport = data.get("grocery_and_transport", 0)
    other_expenses = data.get("other_expenses", 0)
    
    total_expenses = electricity + mobile + water + gas + rent_emi + grocery_transport + other_expenses
    
    # Core financial ratios
    expense_ratio = total_expenses / max(monthly_income, 1)
    debt_to_income = data.get("monthly_emi_total", 0) / max(monthly_income, 1)
    saving_ratio = max(0, (monthly_income - total_expenses) / max(monthly_income, 1))
    
    # Income proxy from consumption patterns
    # Estimate income level based on expense patterns (useful when income is not verified)
    essential_expenses = electricity + mobile + water + gas + grocery_transport
    discretionary_expenses = other_expenses + max(0, rent_emi - monthly_income * 0.3)
    
    # Income proxy calculation based on consumption theory (25th-75th percentile method)
    if essential_expenses > 0:
        income_proxy_from_consumption = essential_expenses / 0.4  # Assume essentials = 40% of income
        if discretionary_expenses > essential_expenses * 0.2:  # High discretionary spending
            income_proxy_from_consumption *= 1.3  # Adjust upward
    else:
        income_proxy_from_consumption = monthly_income  # Fallback to declared income
    
    # Payment behavior analysis
    on_time_rate = data.get("on_time_payment_ratio", 0.85)
    npa_penalty = 0.3 if data.get("npa_flag", False) else 0
    repayment_score = max(0, on_time_rate - npa_penalty)
    
    # Consumption pattern index (lifestyle assessment)
    # Higher index = more stable/predictable consumption
    expense_categories = [electricity, mobile, water, gas, grocery_transport]
    non_zero_categories = sum(1 for exp in expense_categories if exp > 0)
    expense_variance = np.std([exp for exp in expense_categories if exp > 0]) if non_zero_categories > 1 else 0
    mean_expense = np.mean([exp for exp in expense_categories if exp > 0]) if non_zero_categories > 0 else 0
    
    if mean_expense > 0:
        consumption_pattern_index = min(1.0, non_zero_categories / 5.0 - (expense_variance / mean_expense))
    else:
        consumption_pattern_index = 0.3  # Default for incomplete data
    
    # Loan to income ratio (annual basis)
    requested_amount = data.get("requested_amount", data.get("loan_amount", 0))
    annual_income = monthly_income * 12
    loan_to_income_ratio = requested_amount / max(annual_income, 1)
    
    # Category risk factor (policy-based adjustments)
    category = data.get("category", "General")
    if category in ["SC", "ST"]:
        category_risk_factor = 0.85  # Lower risk factor (benefit for eligible categories)
    elif category == "OBC":
        category_risk_factor = 0.92  # Slight benefit
    else:
        category_risk_factor = 1.0   # Standard risk
    
    # Enhanced income score with consumption validation
    verified_income = data.get("income_verified", False)
    if verified_income:
        income_validation_bonus = 0.1
        effective_income = monthly_income
    else:
        # Use consumption-based income proxy for validation
        income_validation_bonus = 0.0
        effective_income = min(monthly_income, income_proxy_from_consumption * 1.2)  # Cap at 120% of proxy
    
    # Income score (normalized based on effective income)
    if effective_income >= 50000:
        income_score = 0.9 + income_validation_bonus
    elif effective_income >= 30000:
        income_score = 0.7 + income_validation_bonus
    elif effective_income >= 20000:
        income_score = 0.6 + income_validation_bonus
    elif effective_income >= 15000:
        income_score = 0.4 + income_validation_bonus
    else:
        income_score = 0.2 + income_validation_bonus
    
    # Confidence level based on data completeness
    required_fields = ["monthly_income", "age", "occupation", "electricity_bill_avg", "mobile_recharge_avg"]
    important_fields = ["income_verified", "on_time_payment_ratio", "existing_loans_count", "state", "category"]
    optional_fields = ["education_level", "asset_vehicle", "emergency_fund_months", "family_size"]
    
    required_present = sum(1 for field in required_fields if data.get(field) is not None)
    important_present = sum(1 for field in important_fields if data.get(field) is not None)
    optional_present = sum(1 for field in optional_fields if data.get(field) is not None)
    
    confidence_level = (
        (required_present / len(required_fields)) * 0.5 +  # 50% weight for required
        (important_present / len(important_fields)) * 0.3 + # 30% weight for important
        (optional_present / len(optional_fields)) * 0.2     # 20% weight for optional
    )
    
    # Enhanced composite score with new factors
    composite_score = (
        repayment_score * 0.4 +                    # Payment behavior (40%)
        income_score * 0.25 +                      # Income capacity (25%)
        (1 - loan_to_income_ratio) * 0.15 +       # Loan burden (15%)
        consumption_pattern_index * 0.1 +          # Lifestyle stability (10%)
        category_risk_factor * 0.1                 # Policy adjustment (10%)
    )
    
    return {
        "expense_ratio": round(expense_ratio, 3),
        "debt_to_income": round(debt_to_income, 3),
        "saving_ratio": round(saving_ratio, 3),
        "income_proxy_from_consumption": round(income_proxy_from_consumption, 0),
        "on_time_rate": round(on_time_rate, 3),
        "consumption_pattern_index": round(consumption_pattern_index, 3),
        "loan_to_income_ratio": round(loan_to_income_ratio, 3),
        "category_risk_factor": round(category_risk_factor, 3),
        "confidence_level": round(confidence_level, 3),
        "repayment_score": round(repayment_score, 3),
        "income_score": round(income_score, 3),
        "composite_score": round(composite_score, 3),
        "total_expenses": total_expenses,
        "effective_income": round(effective_income, 0),
        "income_verified": data.get("income_verified", False)
    }

def calculate_tcs(data):
    """Enhanced TCS calculation with derived features"""
    scores = {
        "credit_history": pillar_credit_history(data),
        "capacity": pillar_capacity(data),
        "demographics": pillar_demographics(data),
        "liquidity": pillar_liquidity(data)
    }
    tcs = sum(scores[p] * PILLAR_WEIGHTS[p] for p in scores)
    return round(tcs, 1), scores

def classify_tcs(tcs):
    for minv, maxv, label in TCS_RISK_CLASS:
        if minv <= tcs <= maxv:
            return label
    return "Unknown"

def classify_lari(loan_amount, annual_income):
    lari = loan_amount / max(annual_income, 1)
    for minv, maxv, label in LARI_THRESHOLDS:
        if minv <= lari < maxv:
            return label
    return "High Need"

def determine_risk_band(composite_score):
    """Determine risk band based on composite score"""
    if composite_score >= 0.8:
        return "A (Excellent)"
    elif composite_score >= 0.65:
        return "B (Good)"
    elif composite_score >= 0.5:
        return "C (Fair)"
    elif composite_score >= 0.35:
        return "D (Poor)"
    else:
        return "E (High Risk)"

def recommendation_remark(tcs, lari_class, data_completeness=100):
    """Enhanced recommendation with data confidence"""
    risk = classify_tcs(tcs)
    
    # Adjust recommendations based on data completeness
    confidence_suffix = ""
    if data_completeness < 60:
        confidence_suffix = " (Low Confidence - More Data Needed)"
    elif data_completeness < 80:
        confidence_suffix = " (Medium Confidence)"
    
    if risk == "Low Risk" and lari_class == "Low Need":
        return f"Approve with Best Terms{confidence_suffix}"
    elif risk == "Low Risk" and lari_class == "High Need":
        return f"Approve, Fast Track Processing{confidence_suffix}"
    elif risk == "Moderate Risk" and lari_class == "Low Need":
        return f"Approve with Standard Terms{confidence_suffix}"
    elif risk == "Moderate Risk" and lari_class == "High Need":
        return f"Review for Mitigation - Consider Guarantor{confidence_suffix}"
    elif risk == "High Risk" and lari_class == "Low Need":
        return f"Conditional Approval - Restructure Amount{confidence_suffix}"
    elif risk == "High Risk" and lari_class == "High Need":
        return f"Strong Rejection (Very High Risk){confidence_suffix}"
    else:
        return f"Manual Review Required{confidence_suffix}"

def compute_trust_credit_score(data):
    """
    Enhanced TCS computation with comprehensive NBCFDC-compliant assessment.
    
    Args:
        data (dict): Borrower data containing financial and personal information
        
    Required Core fields:
        - beneficiary_name (str): Full legal name for identity verification
        - monthly_income (float): Monthly household income
        - requested_amount (float): Loan amount requested
        - age (int): Borrower's age
        - occupation (str): Primary occupation/business type
        
    Enhanced Demographics:
        - gender (str): M/F/Other
        - category (str): SC/ST/OBC/General (for NBCFDC eligibility)
        - education_level (int): 1-5 scale
        - family_size (int): Number of dependents
        - state, district, pincode (str): Geographic information
        
    Financial Details:
        - electricity_bill_avg, mobile_recharge_avg, water_bill_avg (float)
        - gas_expense_avg, rent_or_emi, grocery_and_transport (float)
        - other_expenses, existing_loans_count, total_loan_amount (float)
        - monthly_emi_total, on_time_payment_ratio (float)
        - npa_flag, previous_borrowings_from_NBCFDC (bool)
        - income_verified (bool): Income verification status
        
    Assets & Liquidity:
        - asset_vehicle, asset_fridge, asset_tv, asset_mobile (bool)
        - emergency_fund_months, financial_buffer (float)
        
    Loan Application:
        - loan_purpose (str): Purpose of loan
        - tenure_months (int): Repayment duration
        - collateral_type (str): Security offered
        
    Returns:
        dict: Comprehensive TCS assessment with enhanced insights
    """
    
    # Ensure backward compatibility for annual_income
    if "annual_income" in data and "monthly_income" not in data:
        data["monthly_income"] = data["annual_income"] / 12
    if "loan_amount" in data and "requested_amount" not in data:
        data["requested_amount"] = data["loan_amount"]
    
    # Calculate derived features
    derived_features = calculate_derived_features(data)
    
    # Calculate data completeness
    data_completeness = calculate_data_completeness(data)
    
    # Calculate TCS scores
    tcs, pillar_scores = calculate_tcs(data)
    
    # Classify risk and need
    annual_income = data.get("monthly_income", 20000) * 12
    loan_amount = data.get("requested_amount", data.get("loan_amount", 0))
    lari_class = classify_lari(loan_amount, annual_income)
    
    # Generate recommendation
    remark = recommendation_remark(tcs, lari_class, data_completeness)
    
    # Determine risk band
    risk_band = determine_risk_band(derived_features["composite_score"])
    
    # Enhanced response with all new features
    result = {
        "tcs": tcs,
        "pillar_scores": pillar_scores,
        "risk_classification": classify_tcs(tcs),
        "need_classification": lari_class,
        "recommendation": remark,
        "risk_band": risk_band,
        "derived_features": derived_features,
        "data_completeness": data_completeness,
        "assessment_summary": {
            "borrower_name": data.get("beneficiary_name", "Unknown"),
            "monthly_income": data.get("monthly_income", 0),
            "loan_amount": loan_amount,
            "loan_purpose": data.get("loan_purpose", "Not specified"),
            "geography": f"{data.get('district', 'Unknown')}, {data.get('state', 'Unknown')}",
            "category": data.get("category", "General"),
            "occupation": data.get("occupation", "Unknown"),
            "data_confidence": "High" if data_completeness >= 80 else "Medium" if data_completeness >= 60 else "Low"
        },
        "compliance_flags": {
            "nbcfdc_eligible": data.get("category", "General") in ["SC", "ST", "OBC"],
            "income_verified": data.get("income_verified", False),
            "previous_nbcfdc_customer": data.get("previous_borrowings_from_NBCFDC", False),
            "consent_given": data.get("consent_given", False)
        }
    }
    
    return result
