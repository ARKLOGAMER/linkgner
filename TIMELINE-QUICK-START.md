# Radial Orbital Timeline - Quick Start ⚡

## 🚀 See It Now!

```bash
npm run dev
```

Then visit: **`http://localhost:3000/demo/timeline`**

## 📦 What's Installed

✅ All components created
✅ All dependencies installed  
✅ Demo page ready
✅ Animations configured

## 🎯 Quick Usage

```tsx
import RadialOrbitalTimeline from '@/components/ui/radial-orbital-timeline'
import { Calendar } from 'lucide-react'

const data = [{
  id: 1,
  title: "Start",
  date: "Jan 2024",
  content: "Project kickoff",
  category: "Planning",
  icon: Calendar,
  relatedIds: [],
  status: "completed",
  energy: 100,
}]

<RadialOrbitalTimeline timelineData={data} />
```

## 🎨 Available Icons

```tsx
import {
  Calendar, Code, FileText, User, Clock,
  Rocket, Target, CheckCircle, Zap, Star,
  // ... 1000+ more icons
} from 'lucide-react'
```

Browse all: [lucide.dev/icons](https://lucide.dev/icons/)

## 🎮 Interactions

- **Click node** → Expand details
- **Click related** → Jump to connected node
- **Click background** → Reset & resume rotation

## 📊 Status Options

```tsx
status: "completed"    // ✅ White on black
status: "in-progress"  // 🔄 Black on white
status: "pending"      // ⏳ Faded
```

## ⚡ Energy Levels

```tsx
energy: 100  // 🔥 Large glow
energy: 60   // 💫 Medium glow
energy: 30   // ✨ Small glow
```

## 🔗 Node Connections

```tsx
{
  id: 1,
  relatedIds: [2, 3],  // Connects to nodes 2 & 3
  // ...
}
```

## 📁 Files Created

```
components/ui/
  ├── radial-orbital-timeline.tsx  ⭐ Main component
  ├── badge.tsx
  ├── card.tsx
  └── button.tsx

app/demo/timeline/
  └── page.tsx  🎨 Demo page

lib/
  └── utils.ts

Documentation:
  ├── RADIAL-TIMELINE-GUIDE.md       📚 Full guide
  ├── TIMELINE-INTEGRATION-SUMMARY.md 📋 Summary
  └── TIMELINE-QUICK-START.md        ⚡ This file
```

## 🎨 Customization

### Change Orbit Size
```tsx
const radius = 200; // Increase for larger orbit
```

### Change Rotation Speed
```tsx
setRotationAngle((prev) => (prev + 0.5) % 360); // Faster
```

### Change Colors
Edit component CSS classes:
```tsx
className="bg-gradient-to-br from-purple-500 via-blue-500 to-teal-500"
```

## 💡 Pro Tips

1. **5-10 nodes** work best visually
2. **Connect related nodes** for better UX
3. **Use descriptive titles** (short)
4. **Add meaningful content** (detailed)
5. **Set appropriate energy** levels
6. **Choose relevant icons**

## 🐛 Quick Fixes

**Not showing?**
```bash
npm install
npm run dev
```

**Icons missing?**
```bash
npm install lucide-react
```

**Styles broken?**
- Check `app/globals.css` has animations
- Restart dev server

## 📚 Full Docs

- `RADIAL-TIMELINE-GUIDE.md` - Complete guide
- `TIMELINE-INTEGRATION-SUMMARY.md` - Detailed summary
- `/demo/timeline` - Live example

## ✨ That's It!

You're ready to create beautiful orbital timelines! 🎉

**Start here:** `/demo/timeline`
