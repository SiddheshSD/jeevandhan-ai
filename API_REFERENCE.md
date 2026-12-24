# API Quick Reference

## 🔗 Base URL: `http://localhost:5000`

## 📋 **Quick Endpoints**

| Method | Endpoint | Purpose |
|--------|----------|---------|
| `GET` | `/` | API information |
| `GET` | `/api/health` | Health check |
| `POST` | `/api/credit-score` | AI credit scoring |
| `POST` | `/api/tcs-assessment` | TCS framework |
| `POST` | `/api/calculate-emi` | EMI calculation |
| `POST` | `/api/v2/nbcfdc/assess` | NBCFDC assessment |
| `POST` | `/api/v2/nbcfdc/validate` | Data validation |
| `GET` | `/api/v2/nbcfdc/schema` | Schema info |

## 🚀 **Quick Test Commands**

```bash
# Health check
curl http://localhost:5000/api/health

# Credit score
curl -X POST http://localhost:5000/api/credit-score \
  -H "Content-Type: application/json" \
  -d '{"income": 25000, "electricity": 1500}'

# EMI calculation  
curl -X POST http://localhost:5000/api/calculate-emi \
  -H "Content-Type: application/json" \
  -d '{"principal": 500000, "rate": 12.5, "tenure": 36}'
```

## 📖 **Full Documentation**
See [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) for complete details.