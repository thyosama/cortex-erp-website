# Installation Instructions

## For Your Existing React Website

### Method 1: Copy Component Files (Easiest)

1. **Copy the component folder to your project:**

```bash
# Navigate to your project
cd your-react-project

# Copy the component
cp -r /path/to/ai-erp-integration-component/client/src/components/AIERPImpact ./src/components/
```

2. **Verify dependencies are installed:**

```bash
npm install framer-motion lucide-react
```

3. **Import and use in your page:**

```jsx
// In your page component
import AIERPImpact from '@/components/AIERPImpact';

export default function YourPage() {
  return (
    <div>
      <h1>Your Page Title</h1>
      <AIERPImpact />
    </div>
  );
}
```

4. **Build and test:**

```bash
npm run dev
# Visit http://localhost:3000 to see the component
```

---

## Method 2: Manual Setup

If copy-paste doesn't work, manually create the files:

1. **Create the component directory:**

```bash
mkdir -p src/components/AIERPImpact
```

2. **Copy these files:**
   - `index.tsx` - Main component
   - `styles.css` - Animations and styles

3. **Install dependencies:**

```bash
npm install framer-motion lucide-react
```

4. **Use in your project:**

```jsx
import AIERPImpact from '@/components/AIERPImpact';
```

---

## Requirements

Your React project must have:

- **React** 18.0 or higher
- **Tailwind CSS** 4.0 or higher (configured)
- **TypeScript** (optional but recommended)

### Check Your Setup

```bash
# Check React version
npm list react

# Check Tailwind CSS
cat tailwind.config.js

# Check TypeScript (if using)
npm list typescript
```

### If Missing Dependencies

```bash
# Install React (if needed)
npm install react react-dom

# Install Tailwind CSS (if needed)
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p

# Install component dependencies
npm install framer-motion lucide-react
```

---

## Tailwind CSS Configuration

Ensure your `tailwind.config.js` includes the component path:

```js
module.exports = {
  content: [
    './src/**/*.{js,jsx,ts,tsx}',
    // Add this line if component is in a different location:
    './src/components/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};
```

---

## TypeScript Setup (Optional)

If your project uses TypeScript, the component includes full type support:

```tsx
import AIERPImpact from '@/components/AIERPImpact';
import type { ImpactMetric } from '@/components/AIERPImpact/export';

// You can now use the types in your code
const metrics: ImpactMetric[] = [
  {
    label: 'Your Metric',
    before: 50,
    after: 90,
    unit: '%',
    icon: <YourIcon />,
  },
];
```

---

## Verification Checklist

After installation, verify everything works:

- [ ] Component files copied to `src/components/AIERPImpact/`
- [ ] Dependencies installed: `npm install framer-motion lucide-react`
- [ ] Component imported in your page
- [ ] Tailwind CSS configured
- [ ] Dev server running: `npm run dev`
- [ ] Component visible in browser
- [ ] Animations working smoothly
- [ ] Responsive on mobile

---

## Troubleshooting

### Component Not Showing

**Problem:** Component doesn't appear on page

**Solutions:**
1. Check import path is correct
2. Verify file exists at `src/components/AIERPImpact/index.tsx`
3. Check console for errors
4. Restart dev server: `npm run dev`

### Styles Not Applied

**Problem:** Component looks unstyled (no colors, layout broken)

**Solutions:**
1. Verify Tailwind CSS is installed: `npm list tailwindcss`
2. Check `tailwind.config.js` includes component path
3. Restart dev server
4. Clear Tailwind cache: `rm -rf .next .tailwind-cache`

### Animations Not Working

**Problem:** Progress bars don't animate

**Solutions:**
1. Verify Framer Motion installed: `npm list framer-motion`
2. Check browser console for errors
3. Ensure `prefers-reduced-motion` is not enabled
4. Try in different browser

### Icons Missing

**Problem:** Icons show as empty boxes

**Solutions:**
1. Verify Lucide React installed: `npm list lucide-react`
2. Check icon names are correct
3. Verify import statement: `import { TrendingUp } from 'lucide-react'`

### Import Path Issues

**Problem:** `@/components/AIERPImpact` not found

**Solutions:**
1. Check `tsconfig.json` or `jsconfig.json` for path alias:
```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

2. Or use relative import:
```jsx
import AIERPImpact from '../components/AIERPImpact';
```

---

## Next Steps

1. **Customize metrics** - Edit the metrics array with your data
2. **Adjust colors** - Modify the monochrome palette
3. **Change layout** - Adjust grid columns for your design
4. **Add more features** - Extend the component as needed
5. **Deploy** - Build and deploy your project

---

## Support

For detailed documentation, see:
- `QUICK_START.md` - 5-minute setup guide
- `COMPONENT_README.md` - Full documentation
- `client/src/components/AIERPImpact/index.tsx` - Component source code

---

**Installation complete!** Your component is ready to use. 🚀
