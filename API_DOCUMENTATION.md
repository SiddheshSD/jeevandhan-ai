# Credit Score Backend API Documentation# Credit Score API Documentation



## 🚀 **API Overview**## Overview

This REST API provides credit score calculation and financial assessment services. The API is built with Flask and uses a RandomForest machine learning model to predict credit scores based on income, expenses, and loan obligations.

**Base URL**: `http://localhost:5000`  

**Version**: 3.0  ## Base URL

**Content-Type**: `application/json`  ```

**CORS**: Enabled for frontend integration  Production: https://your-domain.com/api

Development: http://localhost:5000/api

This backend API provides credit scoring, risk assessment, and NBCFDC compliance endpoints for frontend applications.```



## 📋 **Table of Contents**## Authentication

Currently, no authentication is required. All endpoints are publicly accessible.

1. [Authentication](#authentication)

2. [Core API Endpoints](#core-api-endpoints)## API Endpoints

3. [Credit Scoring APIs](#credit-scoring-apis)

4. [NBCFDC Compliance APIs](#nbcfdc-compliance-apis)### 1. Health Check

5. [Utility APIs](#utility-apis)**GET** `/api/health`

6. [Error Handling](#error-handling)

7. [Request/Response Examples](#request-response-examples)Check if the API server and ML model are running properly.



---**Response:**

```json

## 🔐 **Authentication**{

    "status": "healthy",

Currently, no authentication is required. All endpoints are public.    "model_loaded": true,

    "timestamp": "2025-10-11 10:30:45"

**CORS Headers Supported**:}

- `Content-Type````

- `Authorization` 

- `X-Requested-With`### 2. Calculate EMI

**POST** `/api/calculate-emi`

---

Calculate Equated Monthly Installment for a loan.

## 🔌 **Core API Endpoints**

**Request Body:**

### 1. **API Information**```json

Get backend server information and available endpoints.{

    "principal": 50000,

```http    "duration": 12,

GET /    "interest_rate": 10.0

```}

```

**Response**:

```json**Response:**

{```json

  "service": "Credit Score Backend API",{

  "version": "3.0",    "success": true,

  "status": "running",    "emi": 4395.79,

  "environment": "production",    "principal": 50000,

  "models": {    "duration": 12,

    "enhanced_ai": "loaded",    "interest_rate": 10.0,

    "tcs_framework": "active"    "total_amount": 52749.48,

  },    "total_interest": 2749.48

  "database": "connected",}

  "cors_enabled": true,```

  "frontend_url": "https://jeevandhan.vercel.app",

  "api_documentation": {### 3. Calculate Credit Score

    "health_check": "/api/health",**POST** `/api/credit-score`

    "credit_scoring": "/api/credit-score",

    "tcs_assessment": "/api/tcs-assessment",Calculate credit score and risk assessment based on financial profile.

    "nbcfdc_endpoints": "/api/v2/nbcfdc/*",

    "utilities": "/api/calculate-emi, /api/batch-scenarios"**Request Body:**

  },```json

  "timestamp": "2025-10-12T10:30:00.000Z"{

}    "income": 25000,

```    "expenses": {

        "electricity": 800,

### 2. **Health Check**        "mobile": 300,

Check backend server health and model status.        "water": 200,

        "gas": 400,

```http        "rent": 5000,

GET /api/health        "secondary": 3000

```    },

    "loans": [

**Response**:        {

```json            "principal": 50000,

{            "duration": 12,

  "status": "healthy",            "interest_rate": 10.0

  "model_loaded": true,        }

  "model_type": "Enhanced AI Model",    ],

  "tcs_model_available": true,    "existing_emis": [

  "database_connected": true,        {

  "available_endpoints": [            "principal": 15000,

    "/api/credit-score",            "duration": 24,

    "/api/tcs-assessment",            "interest_rate": 12.0

    "/api/calculate-emi",        }

    "/api/v2/nbcfdc/assess"    ]

  ],}

  "uptime": "2 hours 15 minutes",```

  "timestamp": "2025-10-12T10:30:00.000Z"

}**Response:**

``````json

{

---    "success": true,

    "credit_score": 794.95,

## 🤖 **Credit Scoring APIs**    "risk_category": "Low Risk, Low Need",

    "financial_summary": {

### 3. **Enhanced AI Credit Score**        "monthly_income": 25000,

Get credit score using the Enhanced AI Model (100% accuracy).        "basic_expenses": 9700,

        "total_emi": 5069.21,

```http        "total_expenses": 14769.21,

POST /api/credit-score        "expense_ratio": 59.1,

```        "disposable_income": 10230.79

    },

**Request Body**:    "loan_details": {

```json        "new_loans": [

{            {

  "income": 25000,                "loan_index": 1,

  "electricity": 1500,                "principal": 50000,

  "mobile": 800,                "duration": 12,

  "water": 500,                "interest_rate": 10.0,

  "gas": 700,                "emi": 4395.79

  "ghar_patti": 8000,            }

  "secondary": 2000,        ],

  "existing_emis": [        "existing_emis": [

    {            {

      "amount": 5000,                "emi_index": 1,

      "tenure": 24,                "principal": 15000,

      "rate": 12                "duration": 24,

    }                "interest_rate": 12.0,

  ],                "emi": 673.42

  "new_loans": [            }

    {        ],

      "amount": 50000,        "total_new_loan_emi": 4395.79,

      "tenure": 36,        "total_existing_emi": 673.42

      "rate": 14    },

    }    "expense_breakdown": {

  ]        "electricity": 800,

}        "mobile": 300,

```        "water": 200,

        "gas": 400,

**Response**:        "rent": 5000,

```json        "secondary": 3000

{    }

  "credit_score": 745,}

  "ai_model_score": 0.89,```

  "risk_category": "Low Risk",

  "recommendation": "Approved",### 4. Batch Scenarios

  "confidence": 0.95,**POST** `/api/batch-scenarios`

  "model_version": "Enhanced-AI-v3.0",

  "factors": {Calculate credit scores for multiple financial scenarios at once (max 10 scenarios).

    "income_stability": "High",

    "expense_ratio": "Moderate",**Request Body:**

    "existing_debt": "Low"```json

  },{

  "processing_time": "< 1 second",    "scenarios": [

  "timestamp": "2025-10-12T10:30:00.000Z"        {

}            "name": "High Income Scenario",

```            "income": 40000,

            "expenses": {

### 4. **TCS Framework Assessment**                "electricity": 600,

Professional 4-pillar Trust and Credit Score assessment.                "mobile": 250,

                "water": 150,

```http                "gas": 300,

POST /api/tcs-assessment                "rent": 4000,

```                "secondary": 2500

            },

**Request Body**:            "loans": [

```json                {

{                    "principal": 25000,

  "personal_info": {                    "duration": 12,

    "age": 35,                    "interest_rate": 8.0

    "income": 50000,                }

    "employment_type": "salaried"            ]

  },        },

  "financial_data": {        {

    "monthly_income": 50000,            "name": "Low Income Scenario",

    "monthly_expenses": 30000,            "income": 12000,

    "existing_loans": 2,            "expenses": {

    "savings": 100000                "electricity": 1200,

  },                "mobile": 500,

  "behavioral_data": {                "water": 300,

    "payment_history": "excellent",                "gas": 600,

    "credit_utilization": 0.3,                "rent": 6000,

    "loan_defaults": 0                "secondary": 4000

  },            },

  "asset_data": {            "loans": [

    "property_value": 2000000,                {

    "vehicle_value": 500000,                    "principal": 30000,

    "liquid_assets": 200000                    "duration": 24,

  }                    "interest_rate": 15.0

}                }

```            ]

        }

**Response**:    ]

```json}

{```

  "tcs_score": 785,

  "overall_score": 780,**Response:**

  "risk_category": "Low Risk",```json

  "trust_pillars": {{

    "trust_pillar": {    "success": true,

      "score": 85,    "results": [

      "factors": ["payment_history", "employment_stability"]        {

    },            "scenario_name": "High Income Scenario",

    "capacity_pillar": {            "credit_score": 852.04,

      "score": 78,            "risk_category": "Low Risk, Low Need",

      "factors": ["income_to_expense", "debt_service_ratio"]            "expense_ratio": 24.9,

    },            "total_expenses": 9974.71,

    "collateral_pillar": {            "disposable_income": 30025.29

      "score": 82,        },

      "factors": ["property_value", "liquid_assets"]        {

    },            "scenario_name": "Low Income Scenario",

    "character_pillar": {            "credit_score": 639.16,

      "score": 80,            "risk_category": "High Risk, High Need",

      "factors": ["behavioral_score", "social_indicators"]            "expense_ratio": 127.3,

    }            "total_expenses": 15274.24,

  },            "disposable_income": -3274.24

  "recommendation": "Approved",        }

  "max_loan_amount": 1500000,    ],

  "suggested_interest_rate": "10.5%",    "total_scenarios": 2

  "processing_time": "< 1 second",}

  "timestamp": "2025-10-12T10:30:00.000Z"```

}

```## Risk Categories



---The API categorizes credit risk into three levels:



## 🏛️ **NBCFDC Compliance APIs**1. **Low Risk, Low Need**

   - Credit score ≥ 650

### 5. **NBCFDC Assessment**   - Expense ratio < 70%

Complete NBCFDC-compliant credit assessment for SC/ST/OBC beneficiaries.   - Monthly income ≥ ₹15,000



```http2. **Low Risk, High Need**

POST /api/v2/nbcfdc/assess   - Credit score ≥ 650

```   - BUT expense ratio ≥ 70% OR income < ₹15,000



**Request Body**:3. **High Risk, High Need**

```json   - Credit score < 650

{

  "beneficiary": {## Credit Score Ranges

    "beneficiary_name": "John Doe",

    "age": 35,- **300-500**: Very Poor Credit

    "gender": "male",- **500-650**: Poor to Fair Credit

    "category": "SC",- **650-750**: Good Credit

    "state": "Maharashtra",- **750-850**: Very Good Credit

    "district": "Mumbai"- **850-900**: Excellent Credit

  },

  "financial_profile": {## Error Responses

    "monthly_income": 25000,

    "electricity_bill_avg": 1500,All error responses follow this format:

    "mobile_recharge_avg": 800,```json

    "water_bill_avg": 500,{

    "gas_expense_avg": 700,    "error": "Error description"

    "rent_or_emi": 8000,}

    "grocery_and_transport": 5000,```

    "other_expenses": 2000

  },### Common Error Codes

  "loan_application": {

    "requested_amount": 500000,- **400 Bad Request**: Invalid input data or missing required fields

    "purpose": "business",- **404 Not Found**: Endpoint not found

    "tenure_months": 36,- **405 Method Not Allowed**: HTTP method not supported for endpoint

    "collateral_offered": "property"- **500 Internal Server Error**: Server-side error during processing

  },

  "loan_history": {### Example Error Responses

    "previous_loans": 1,

    "monthly_emi_total": 5000,**Missing Required Field:**

    "payment_delays": 0,```json

    "defaults": 0{

  }    "error": "Missing required field: income"

}}

``````



**Response**:**Invalid Numeric Values:**

```json```json

{{

  "success": true,    "error": "Invalid numeric values: could not convert string to float: 'abc'"

  "message": "NBCFDC assessment completed successfully",}

  "data": {```

    "assessment_id": "NBCFDC_20251012_123456",

    "assessment": {**Model Not Loaded:**

      "beneficiary": { /* ... */ },```json

      "financial_profile": { /* ... */ },{

      "derived_features": {    "error": "ML model not loaded"

        "debt_to_income": 0.2,}

        "saving_ratio": 0.32,```

        "loan_to_income_ratio": 1.67,

        "confidence_level": 0.85## Rate Limiting

      },

      "credit_assessment": {Currently, no rate limiting is implemented. For production use, consider implementing rate limiting based on your requirements.

        "final_score": 745,

        "risk_band": "Low Risk - Low Need",## CORS Support

        "recommendation": "Auto-Approve",

        "model_version": "NBCFDC-v2.1-Enhanced-TCS",Cross-Origin Resource Sharing (CORS) is enabled for all origins to support frontend applications from different domains.

        "data_completeness": 0.85,

        "assessment_timestamp": 1697123456## Data Privacy

      },

      "metadata": {- No user data is stored permanently

        "user_id": "john_doe_1697123456",- All calculations are performed in memory

        "channel_partner_id": "api_direct",- Each request is stateless and independent

        "processing_location": "backend_server",- No logging of personal financial information

        "api_version": "v2.1"

      }## Example Usage

    },

    "enhanced_ai_score": 0.89,### JavaScript (Frontend)

    "tcs_score": 785,```javascript

    "final_credit_score": 745,// Calculate credit score

    "processing_time": "< 1 second"const response = await fetch('http://localhost:5000/api/credit-score', {

  },    method: 'POST',

  "timestamp": "2025-10-12T10:30:00.000Z"    headers: {

}        'Content-Type': 'application/json',

```    },

    body: JSON.stringify({

### 6. **NBCFDC Data Validation**        income: 25000,

Validate request data for NBCFDC compliance.        expenses: {

            electricity: 800,

```http            mobile: 300,

POST /api/v2/nbcfdc/validate            water: 200,

```            gas: 400,

            rent: 5000,

**Request Body**: Same as NBCFDC Assessment            secondary: 3000

        },

**Response**:        loans: [

```json            {

{                principal: 50000,

  "success": true,                duration: 12,

  "message": "Basic validation completed",                interest_rate: 10.0

  "validation": {            }

    "schema_compliance": true,        ]

    "data_completeness": "100.0%",    })

    "errors": [],});

    "warnings": []

  },const data = await response.json();

  "timestamp": "2025-10-12T10:30:00.000Z"console.log('Credit Score:', data.credit_score);

}```

```

### Python

### 7. **NBCFDC Schema Information**```python

Get basic schema structure for frontend form building.import requests



```http# Calculate EMI

GET /api/v2/nbcfdc/schemaresponse = requests.post('http://localhost:5000/api/calculate-emi', json={

```    'principal': 50000,

    'duration': 12,

**Response**:    'interest_rate': 10.0

```json})

{

  "success": true,data = response.json()

  "message": "Basic schema structure retrieved",print(f"EMI: ₹{data['emi']}")

  "schema": {```

    "type": "object",

    "required": ["beneficiary", "financial_profile", "loan_application"],### cURL

    "properties": {```bash

      "beneficiary": { "type": "object" },# Health check

      "financial_profile": { "type": "object" },curl -X GET http://localhost:5000/api/health

      "loan_application": { "type": "object" },

      "loan_history": { "type": "object" },# Calculate credit score

      "derived_features": { "type": "object" },curl -X POST http://localhost:5000/api/credit-score \

      "credit_assessment": { "type": "object" },  -H "Content-Type: application/json" \

      "metadata": { "type": "object" }  -d '{

    }    "income": 25000,

  },    "expenses": {

  "version": "simplified",      "electricity": 800,

  "timestamp": "2025-10-12T10:30:00.000Z"      "mobile": 300,

}      "water": 200,

```      "gas": 400,

      "rent": 5000,

### 8. **NBCFDC Assessment History**      "secondary": 3000

Retrieve historical NBCFDC assessments.    },

    "loans": [

```http      {

GET /api/v2/nbcfdc/assessments        "principal": 50000,

```        "duration": 12,

        "interest_rate": 10.0

**Query Parameters**:      }

- `limit` (optional): Number of records (default: 50)    ]

- `offset` (optional): Skip records (default: 0)  }'

```

**Response**:

```json## Deployment

{

  "success": true,### Local Development

  "message": "Assessments retrieved successfully",```bash

  "data": {# Install dependencies

    "assessments": [pip install -r requirements.txt

      {

        "id": "NBCFDC_20251012_123456",# Run the server

        "beneficiary_name": "John Doe",python api_server.py

        "final_score": 745,```

        "recommendation": "Auto-Approve",

        "created_at": "2025-10-12T10:30:00.000Z"### Docker

      }```bash

    ],# Build and run with Docker Compose

    "total_count": 1,docker-compose up --build

    "limit": 50,

    "offset": 0# API will be available at http://localhost:5000

  },# Frontend will be available at http://localhost:8080

  "timestamp": "2025-10-12T10:30:00.000Z"```

}

```### Production Deployment



---For production deployment, consider:



## 🛠️ **Utility APIs**1. **Environment Variables**: Set `FLASK_ENV=production`

2. **HTTPS**: Use SSL/TLS certificates

### 9. **EMI Calculator**3. **Load Balancer**: Use nginx or similar for load balancing

Calculate Equated Monthly Installment.4. **Monitoring**: Implement logging and monitoring

5. **Database**: For persistent storage if needed

```http6. **Rate Limiting**: Implement API rate limiting

POST /api/calculate-emi7. **Authentication**: Add API key or OAuth if required

```

## Support

**Request Body**:

```jsonFor technical support or questions about the API, please refer to the project documentation or contact the development team.
{
  "principal": 500000,
  "rate": 12.5,
  "tenure": 36
}
```

**Response**:
```json
{
  "emi": 17028.63,
  "total_amount": 613030.68,
  "total_interest": 113030.68,
  "principal": 500000,
  "rate": 12.5,
  "tenure": 36,
  "calculation_method": "compound_interest",
  "timestamp": "2025-10-12T10:30:00.000Z"
}
```

### 10. **Batch Scenario Analysis**
Analyze multiple loan scenarios.

```http
POST /api/batch-scenarios
```

**Request Body**:
```json
{
  "scenarios": [
    {
      "name": "Scenario 1",
      "principal": 500000,
      "rate": 12.5,
      "tenure": 36
    },
    {
      "name": "Scenario 2", 
      "principal": 500000,
      "rate": 11.0,
      "tenure": 48
    }
  ]
}
```

**Response**:
```json
{
  "results": [
    {
      "scenario": "Scenario 1",
      "emi": 17028.63,
      "total_amount": 613030.68,
      "total_interest": 113030.68
    },
    {
      "scenario": "Scenario 2",
      "emi": 13041.97,
      "total_amount": 626014.56,
      "total_interest": 126014.56
    }
  ],
  "best_scenario": {
    "name": "Scenario 1",
    "reason": "lowest_total_interest"
  },
  "comparison": {
    "interest_difference": 12983.88,
    "emi_difference": 3986.66
  },
  "timestamp": "2025-10-12T10:30:00.000Z"
}
```

---

## ⚠️ **Error Handling**

### HTTP Status Codes

| Code | Description | Example |
|------|-------------|---------|
| `200` | Success | Request processed successfully |
| `400` | Bad Request | Invalid JSON or missing required fields |
| `404` | Not Found | Endpoint does not exist |
| `405` | Method Not Allowed | Wrong HTTP method |
| `500` | Internal Server Error | Server error occurred |

### Error Response Format

```json
{
  "error": "Error type",
  "message": "Detailed error description",
  "status_code": 400,
  "timestamp": "2025-10-12T10:30:00.000Z"
}
```

### Common Error Examples

#### 404 - Endpoint Not Found
```json
{
  "error": "Endpoint not found",
  "message": "The requested API endpoint does not exist",
  "status_code": 404,
  "available_endpoints": "/api/health for service status"
}
```

#### 400 - Bad Request
```json
{
  "error": "Bad request",
  "message": "No JSON data provided",
  "status_code": 400
}
```

#### 500 - Internal Server Error
```json
{
  "error": "Internal server error",
  "message": "An unexpected error occurred on the server",
  "status_code": 500
}
```

---

## 📝 **Request/Response Examples**

### Frontend Integration Example (JavaScript)

```javascript
// Health check
const healthCheck = async () => {
  try {
    const response = await fetch('http://localhost:5000/api/health');
    const data = await response.json();
    console.log('Backend status:', data.status);
  } catch (error) {
    console.error('Backend unavailable:', error);
  }
};

// Credit score calculation
const calculateCreditScore = async (userData) => {
  try {
    const response = await fetch('http://localhost:5000/api/credit-score', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userData)
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const result = await response.json();
    return result;
  } catch (error) {
    console.error('Credit score calculation failed:', error);
    throw error;
  }
};

// Usage example
const userData = {
  income: 25000,
  electricity: 1500,
  mobile: 800,
  water: 500,
  gas: 700,
  ghar_patti: 8000,
  secondary: 2000,
  existing_emis: [],
  new_loans: []
};

calculateCreditScore(userData)
  .then(result => {
    console.log('Credit Score:', result.credit_score);
    console.log('Risk Category:', result.risk_category);
  })
  .catch(error => {
    console.error('Error:', error);
  });
```

### cURL Examples

```bash
# Health check
curl -X GET http://localhost:5000/api/health

# Credit score calculation
curl -X POST http://localhost:5000/api/credit-score \
  -H "Content-Type: application/json" \
  -d '{
    "income": 25000,
    "electricity": 1500,
    "mobile": 800,
    "water": 500,
    "gas": 700,
    "ghar_patti": 8000,
    "secondary": 2000,
    "existing_emis": [],
    "new_loans": []
  }'

# EMI calculation
curl -X POST http://localhost:5000/api/calculate-emi \
  -H "Content-Type: application/json" \
  -d '{
    "principal": 500000,
    "rate": 12.5,
    "tenure": 36
  }'
```

---

## 🔧 **Backend Configuration**

### CORS Configuration
The backend is configured to accept requests from:
- `https://jeevandhan.vercel.app` (Production)
- `http://localhost:3000` (React dev)
- `http://localhost:8080` (Vue/Angular dev)
- `http://localhost:5173` (Vite dev)
- `https://localhost:3000` (HTTPS local dev)

### Response Headers
All API responses include:
- `Server: Credit-Score-Backend-API`
- `X-API-Version: 3.0`
- `X-Backend-Mode: true`

### Request Logging
All API requests are logged with:
- HTTP method and path
- Client IP address
- Timestamp

---

## 🚀 **Getting Started**

1. **Start Backend Server**:
   ```bash
   ./run.sh
   # OR
   python api_server.py
   ```

2. **Test Connection**:
   ```bash
   curl http://localhost:5000/api/health
   ```

3. **Integrate with Frontend**:
   Use the base URL `http://localhost:5000` for all API calls during development.

---

**For Production**: Replace `localhost:5000` with your deployed backend URL.

**Support**: For issues or questions, check the main README.md file or server logs.