#!/bin/bash

echo "Fixing styling issues..."

# 1. Clean up
echo "Cleaning up..."
rm -rf node_modules .next package-lock.json

# 2. Create essential files
echo "Creating essential files..."

# Create postcss.config.js
cat > postcss.config.js << 'EOF'
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
EOF

# Create simplified tailwind.config.js
cat > tailwind.config.js << 'EOF'
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
EOF

# Update globals.css
cat > src/app/globals.css << 'EOF'
@tailwind base;
@tailwind components;
@tailwind utilities;

body {
  @apply bg-gray-50 text-gray-900;
}
EOF

# 3. Install dependencies
echo "Installing dependencies..."
npm install next@14.0.3 react@18.2.0 react-dom@18.2.0
npm install tailwindcss@3.3.6 postcss@8.4.32 autoprefixer@10.4.16
npm install --save-dev @types/node @types/react @types/react-dom typescript
npm install lucide-react react-hot-toast clsx tailwind-merge

echo "✅ Setup complete!"
echo "Run: npm run dev"