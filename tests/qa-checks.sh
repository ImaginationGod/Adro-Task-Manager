
#!/bin/bash

echo "================================"
echo "Starting QA Checks"
echo "================================"

ARTIFACT_PATH="$1"

# Check 1: Frontend build
echo "Checking frontend build..."

if [ ! -f "$ARTIFACT_PATH/frontend/index.html" ]; then
    echo "FAILED: Frontend index.html is missing."
    exit 1
fi

echo "PASSED: Frontend index.html exists."

# TEMPORARY TEST: Intentionally fail QA
echo "Running intentional failure test..."

if [ ! -f "$ARTIFACT_PATH/frontend/this-file-does-not-exist.html" ]; then
    echo "FAILED: Intentional QA failure demonstration."
    exit 1
fi

# Check 2: Frontend assets
echo "Checking frontend assets..."

if ! find "$ARTIFACT_PATH/frontend" -type f \( -name "*.js" -o -name "*.css" \) | grep -q .; then
    echo "FAILED: Frontend JS/CSS assets are missing."
    exit 1
fi

echo "PASSED: Frontend assets exist."

# Check 3: Backend entry point
echo "Checking backend entry point..."

if [ ! -f "$ARTIFACT_PATH/backend/server.js" ]; then
    echo "FAILED: Backend server.js is missing."
    exit 1
fi

echo "PASSED: Backend server.js exists."

# Check 4: Backend dependency files
echo "Checking backend dependencies..."

if [ ! -f "$ARTIFACT_PATH/backend/package.json" ] || [ ! -f "$ARTIFACT_PATH/backend/package-lock.json" ]; then
    echo "FAILED: Backend package files are missing."
    exit 1
fi

echo "PASSED: Backend package files exist."

echo "================================"
echo "ALL QA CHECKS PASSED"
echo "================================"
