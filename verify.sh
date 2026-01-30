#!/bin/bash

echo "🔍 Kiểm tra Project Structure..."
echo ""

echo "✅ Backend files:"
ls -la backend/ | grep -E "(package.json|server.js|seed.js|.env)"
echo ""

echo "✅ Backend models:"
ls -la backend/models/
echo ""

echo "✅ Backend controllers:"
ls -la backend/controllers/
echo ""

echo "✅ Backend routes:"
ls -la backend/routes/
echo ""

echo "✅ Frontend src:"
ls -la frontend/src/
echo ""

echo "✅ Frontend components:"
ls -la frontend/src/components/
echo ""

echo "✅ Frontend pages:"
ls -la frontend/src/pages/
echo ""

echo "✅ Frontend services:"
ls -la frontend/src/services/
echo ""

echo "🎉 Kiểm tra hoàn tất!"
