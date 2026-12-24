#!/bin/bash

# Credit Score Project with TCS Framework - One Command Setup & Run
# Author: Credit Score Project Team
# Version: 1.0

set -e  # Exit on any error

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
PURPLE='\033[0;35m'
CYAN='\033[0;36m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

print_header() {
    echo -e "${PURPLE}================================${NC}"
    echo -e "${PURPLE}$1${NC}"
    echo -e "${PURPLE}================================${NC}"
}

# Header
clear
print_header "Credit Score API with TCS Framework"
echo -e "${CYAN}🚀 Automated Setup & Run Script${NC}"
echo ""

# Check if Python is installed
print_status "Checking Python installation..."
if ! command -v python3 &> /dev/null && ! command -v python &> /dev/null; then
    print_error "Python is not installed. Please install Python 3.8+ and try again."
    exit 1
fi

# Use python3 if available, otherwise python
if command -v python3 &> /dev/null; then
    PYTHON_CMD="python3"
else
    PYTHON_CMD="python"
fi

print_success "Python found: $($PYTHON_CMD --version)"

# Check if pip is available
print_status "Checking pip installation..."
if ! command -v pip3 &> /dev/null && ! command -v pip &> /dev/null; then
    print_error "pip is not installed. Please install pip and try again."
    exit 1
fi

if command -v pip3 &> /dev/null; then
    PIP_CMD="pip3"
else
    PIP_CMD="pip"
fi

# Create virtual environment if it doesn't exist
if [ ! -d "venv" ]; then
    print_status "Creating virtual environment..."
    $PYTHON_CMD -m venv venv
    print_success "Virtual environment created"
else
    print_success "Virtual environment already exists"
fi

# Activate virtual environment
print_status "Activating virtual environment..."
source venv/bin/activate || {
    print_error "Failed to activate virtual environment"
    exit 1
}
print_success "Virtual environment activated"

# Upgrade pip in virtual environment
print_status "Upgrading pip..."
pip install --upgrade pip > /dev/null 2>&1

# Install requirements
print_status "Installing Python dependencies..."
if [ -f "requirements.txt" ]; then
    pip install -r requirements.txt > /dev/null 2>&1
    print_success "Dependencies installed successfully"
else
    print_warning "requirements.txt not found, installing essential packages..."
    pip install flask flask-cors joblib numpy pandas scikit-learn python-dotenv convex > /dev/null 2>&1
    print_success "Essential packages installed"
fi

# Check for Node.js (needed for Convex)
print_status "Checking Node.js for Convex database..."
if command -v node &> /dev/null; then
    print_success "Node.js found: $(node --version)"
    
    # Check if Convex is set up
    if [ -f ".env.local" ]; then
        print_success "Convex configuration found"
    else
        print_warning "Convex not configured. Setting up..."
        if command -v npx &> /dev/null; then
            print_status "Installing Convex CLI..."
            npm install -g convex > /dev/null 2>&1 || print_warning "Convex CLI installation failed (you may need to set it up manually)"
            
            print_warning "Please run 'npx convex dev' in another terminal to set up the database"
            print_warning "Then create .env.local with your CONVEX_URL"
        fi
    fi
else
    print_warning "Node.js not found. Convex database features may not work."
    print_warning "Install Node.js from https://nodejs.org/ for full functionality"
fi

# Check if core files exist
print_status "Verifying core application files..."
required_files=("api_server.py" "credit_risk_index.py" "enhanced_model.pkl")
missing_files=()

for file in "${required_files[@]}"; do
    if [ ! -f "$file" ]; then
        missing_files+=("$file")
    fi
done

if [ ${#missing_files[@]} -ne 0 ]; then
    print_error "Missing required files: ${missing_files[*]}"
    print_error "Please ensure you have all the core application files"
    exit 1
fi
print_success "All core files present"

# Check if server is already running
print_status "Checking if server is already running..."
if curl -s http://localhost:5000/api/health > /dev/null 2>&1; then
    print_warning "Server is already running on port 5000"
    echo ""
    echo -e "${CYAN}🌐 Server is accessible at: ${GREEN}http://localhost:5000${NC}"
    echo -e "${CYAN}📊 Health check: ${GREEN}http://localhost:5000/api/health${NC}"
    echo ""
    echo -e "${YELLOW}Press Ctrl+C to stop the existing server, then run this script again${NC}"
    exit 0
fi

# Start the server
print_header "Starting Credit Score API Server"
print_status "Initializing server..."

# Set environment variables
export PYTHONPATH="${PYTHONPATH}:$(pwd)"

# Start server with error handling
echo ""
print_success "🚀 Starting server on http://localhost:5000"
print_status "📊 Health check available at: http://localhost:5000/api/health"
print_status "📚 API endpoints:"
echo -e "   ${CYAN}• POST /api/credit-score${NC} - Enhanced AI Model (97% accuracy)"
echo -e "   ${CYAN}• POST /api/tcs-assessment${NC} - TCS Framework Assessment"  
echo -e "   ${CYAN}• GET  /api/user/history/<email>${NC} - User credit history"
echo -e "   ${CYAN}• GET  /api/admin/stats${NC} - System analytics"
echo ""
print_status "Press Ctrl+C to stop the server"
echo ""

# Run the server
exec $PYTHON_CMD api_server.py