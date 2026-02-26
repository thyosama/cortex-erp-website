# AI-ERP Impact Component - Quick Start Guide

Get the component up and running in your React project in 5 minutes.

## Step 1: Copy Component Files

Copy the `AIERPImpact` component folder to your project:

```bash
# From this project
cp -r client/src/components/AIERPImpact your-project/src/components/
```

## Step 2: Install Dependencies

Make sure you have the required packages:

```bash
npm install framer-motion lucide-react
```

If using Tailwind CSS, ensure it's configured in your project.

## Step 3: Import Component

In your React page or component:

```jsx
import AIERPImpact from '@/components/AIERPImpact';

export default function Page() {
  return <AIERPImpact />;
}
```

## Step 4: Customize (Optional)

### Change Metrics

Edit `AIERPImpact/index.tsx` and modify the `metrics` array:

```jsx
const metrics = [
  {
    label: 'Your Metric Name',
    before: 60,
    after: 95,
    unit: '%',
    icon: <TrendingUp className="w-6 h-6" />,
  },
  // Add more metrics...
];
```

### Change Colors

The component uses monochrome (white, gray, slate). To customize:

```jsx
// Before bar color (currently slate-600)
className="h-full bg-slate-600 rounded-full"

// After bar color (currently white)
className="h-full bg-white rounded-full"

// Card background (currently slate-800/30)
className="bg-slate-800/30"
```

### Change Layout

Adjust grid columns:

```jsx
// Current: 4 columns desktop, 2 tablet, 1 mobile
className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"

// Change to 3 columns:
className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
```

## Step 5: Deploy

Build and deploy your project:

```bash
npm run build
npm run deploy
```

## That's It!

Your component is now live. The metrics will display with smooth animations on page load.

## Common Customizations

### Add More Metrics

```jsx
const metrics = [
  {
    label: 'Operational Efficiency',
    before: 60,
    after: 95,
    unit: '%',
    icon: <TrendingUp className="w-6 h-6" />,
  },
  {
    label: 'Cost Reduction',
    before: 100,
    after: 62,
    unit: '%',
    icon: <BarChart3 className="w-6 h-6" />,
  },
  {
    label: 'Error Rate',
    before: 8.5,
    after: 0.7,
    unit: '%',
    icon: <PieChart className="w-6 h-6" />,
  },
  {
    label: 'Decision Speed',
    before: 48,
    after: 2,
    unit: 'hrs',
    icon: <LineChart className="w-6 h-6" />,
  },
  // Add your custom metrics here
];
```

### Use Different Icons

Import any icon from Lucide React:

```jsx
import { 
  TrendingUp, 
  BarChart3, 
  PieChart, 
  LineChart,
  Zap,
  Clock,
  Target,
  Award,
} from 'lucide-react';

// Use in metrics
icon: <Zap className="w-6 h-6" />
```

### Change Title and Description

Edit the header section in the component:

```jsx
<motion.h1 className="text-5xl md:text-6xl font-bold mb-4 text-white">
  Your Custom Title
</motion.h1>
<motion.p className="text-xl text-slate-400">
  Your custom description
</motion.p>
```

### Modify CTA Button

Change the "Get Started" button:

```jsx
<motion.button
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
  onClick={() => {
    // Your action here
    console.log('Button clicked');
  }}
  className="inline-flex items-center gap-2 px-8 py-4 bg-white text-slate-900 font-semibold rounded-lg hover:shadow-lg hover:shadow-white/20 transition-shadow"
>
  Your Button Text
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
  </svg>
</motion.button>
```

## Troubleshooting

**Q: Component not showing?**
A: Check that all dependencies are installed and Tailwind CSS is configured.

**Q: Animations not smooth?**
A: Ensure Framer Motion is installed. Check browser performance settings.

**Q: Icons missing?**
A: Verify Lucide React is installed and icons are imported correctly.

**Q: Colors look wrong?**
A: Check Tailwind CSS configuration includes the component path.

## File Structure

```
your-project/src/components/AIERPImpact/
├── index.tsx          # Main component (edit metrics here)
├── styles.css         # Custom animations
└── (no additional files needed)
```

## What's Included

- ✅ Responsive grid layout (4/2/1 columns)
- ✅ Animated progress bars
- ✅ Smooth number counters
- ✅ Monochrome design
- ✅ Hover effects
- ✅ Mobile optimized
- ✅ Accessibility support

## Next Steps

1. **Customize metrics** with your data
2. **Test on mobile** to ensure responsiveness
3. **Adjust colors** to match your brand
4. **Connect to API** if you have dynamic data
5. **Monitor performance** after deployment

## Need Help?

Refer to `COMPONENT_README.md` for detailed documentation and advanced usage examples.

---

**Enjoy your new component!** 🚀
