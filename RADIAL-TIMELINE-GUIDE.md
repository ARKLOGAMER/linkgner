# Radial Orbital Timeline Component

## Overview
A stunning, interactive 3D orbital timeline component with auto-rotation, node connections, and energy visualization.

## Features

### 🌟 Core Features
- **Auto-Rotating Orbit** - Nodes rotate around a central hub automatically
- **Interactive Nodes** - Click any node to expand and view details
- **Connected Relationships** - Visual connections between related nodes
- **Energy Visualization** - Progress bars showing completion/energy levels
- **Status Badges** - Completed, In Progress, or Pending states
- **Smooth Animations** - 60fps animations with GPU acceleration

### 🎨 Visual Effects
- **Pulse Effects** - Related nodes pulse when a node is selected
- **Glow Halos** - Energy-based glow around each node
- **3D Depth** - Z-index and opacity create depth perception
- **Gradient Backgrounds** - Beautiful gradient overlays
- **Backdrop Blur** - Modern glassmorphism effects

### 🎯 Interactions
- **Click Node** - Expand to see full details
- **Click Related** - Jump to connected nodes
- **Click Background** - Reset and resume auto-rotation
- **Auto-Center** - Selected node centers in view

## Installation

### Dependencies Already Installed ✅
```bash
npm install lucide-react class-variance-authority @radix-ui/react-slot clsx tailwind-merge
```

### Files Created ✅
- `components/ui/radial-orbital-timeline.tsx` - Main component
- `components/ui/badge.tsx` - Badge component
- `components/ui/card.tsx` - Card component
- `components/ui/button.tsx` - Button component
- `app/demo/timeline/page.tsx` - Demo page

### CSS Animations Added ✅
Custom animations added to `app/globals.css`:
- Pulse animation
- Ping animation
- Duration utilities

## Usage

### Basic Example

```tsx
import RadialOrbitalTimeline from '@/components/ui/radial-orbital-timeline'
import { Calendar, Code, FileText } from 'lucide-react'

const timelineData = [
  {
    id: 1,
    title: "Planning",
    date: "Jan 2024",
    content: "Project planning phase",
    category: "Planning",
    icon: Calendar,
    relatedIds: [2],
    status: "completed",
    energy: 100,
  },
  {
    id: 2,
    title: "Development",
    date: "Feb 2024",
    content: "Building features",
    category: "Development",
    icon: Code,
    relatedIds: [1, 3],
    status: "in-progress",
    energy: 60,
  },
  // ... more items
]

export default function MyTimeline() {
  return <RadialOrbitalTimeline timelineData={timelineData} />
}
```

### Data Structure

```typescript
interface TimelineItem {
  id: number;                    // Unique identifier
  title: string;                 // Node title
  date: string;                  // Display date
  content: string;               // Detailed description
  category: string;              // Category label
  icon: React.ElementType;       // Lucide icon component
  relatedIds: number[];          // IDs of connected nodes
  status: "completed" | "in-progress" | "pending";
  energy: number;                // 0-100 percentage
}
```

## Customization

### Icons
Use any Lucide React icon:
```tsx
import { 
  Calendar, Code, FileText, User, Clock,
  Rocket, Target, CheckCircle, Zap, Star
} from 'lucide-react'
```

### Status Colors
- **Completed**: White text on black background
- **In Progress**: Black text on white background
- **Pending**: White text on semi-transparent black

### Energy Levels
- **0-30%**: Low energy (small glow)
- **31-70%**: Medium energy (medium glow)
- **71-100%**: High energy (large glow)

## Demo Page

Visit `/demo/timeline` to see the component in action!

The demo includes:
- 7 project milestones
- Connected relationships
- Various status states
- Different energy levels
- Interactive exploration

## Component Behavior

### Auto-Rotation
- Rotates 0.3 degrees every 50ms
- Pauses when a node is expanded
- Resumes when clicking background

### Node Selection
- Expands selected node
- Shows detailed card
- Highlights related nodes
- Pulses connected nodes
- Centers view on selected node

### Related Nodes
- Click "Connected Nodes" buttons
- Jumps to related node
- Maintains connection visualization
- Shows relationship network

## Styling

### Colors
```css
/* Center Hub */
bg-gradient-to-br from-purple-500 via-blue-500 to-teal-500

/* Nodes */
bg-black text-white (default)
bg-white text-black (expanded)
bg-white/50 text-black (related)

/* Cards */
bg-black/90 backdrop-blur-lg
border-white/30
```

### Animations
```css
/* Rotation */
transition-all duration-700

/* Pulse */
animate-pulse duration-1000

/* Ping */
animate-ping opacity-70
```

## Performance

### Optimizations
- GPU-accelerated transforms
- Efficient re-renders with React refs
- Debounced rotation updates
- Conditional rendering of cards
- Optimized z-index calculations

### Browser Support
- Chrome/Edge: ✅ Full support
- Firefox: ✅ Full support
- Safari: ✅ Full support
- Mobile: ✅ Touch-friendly

## Use Cases

### Project Timelines
Track project phases, milestones, and deliverables with visual connections.

### Product Roadmaps
Show feature development stages and dependencies.

### Learning Paths
Display course modules and prerequisite relationships.

### Process Flows
Visualize workflow stages and decision points.

### Company History
Showcase company milestones and growth stages.

## Advanced Features

### Custom Positioning
Modify `calculateNodePosition()` to change orbit radius or angle calculations.

### Multiple Orbits
Create nested orbits by duplicating the orbit ring with different radii.

### Custom Animations
Add your own animation effects in the `useEffect` hook.

### Data Integration
Connect to APIs or databases to dynamically load timeline data.

## Troubleshooting

### Nodes Not Rotating
- Check `autoRotate` state
- Verify `useEffect` is running
- Check browser console for errors

### Cards Not Showing
- Verify `expandedItems` state
- Check z-index values
- Ensure card content is valid

### Icons Not Displaying
- Verify lucide-react is installed
- Check icon import names
- Ensure icon prop is passed correctly

### Performance Issues
- Reduce number of nodes (< 10 recommended)
- Simplify card content
- Disable auto-rotation if needed

## Future Enhancements

Potential additions:
- [ ] Multiple orbit rings
- [ ] Zoom in/out controls
- [ ] Timeline filtering
- [ ] Export to image
- [ ] Mobile swipe gestures
- [ ] Keyboard navigation
- [ ] Search functionality
- [ ] Timeline playback mode

## Credits

Component inspired by:
- Orbital mechanics
- Solar system visualizations
- Modern UI/UX trends
- Glassmorphism design

Built with:
- React 18
- TypeScript
- Tailwind CSS
- Lucide Icons
- Shadcn UI patterns

## Support

For issues or questions:
1. Check this documentation
2. Review the demo page code
3. Inspect browser console
4. Check component props

Enjoy your beautiful orbital timeline! 🚀✨
