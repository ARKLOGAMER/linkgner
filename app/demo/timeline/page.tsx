"use client";

import { Calendar, Code, FileText, User, Clock, Rocket, Target, CheckCircle } from "lucide-react";
import RadialOrbitalTimeline from "@/components/ui/radial-orbital-timeline";

const timelineData = [
  {
    id: 1,
    title: "Planning",
    date: "Jan 2024",
    content: "Project planning and requirements gathering phase. Defined goals, scope, and success metrics.",
    category: "Planning",
    icon: Target,
    relatedIds: [2],
    status: "completed" as const,
    energy: 100,
  },
  {
    id: 2,
    title: "Design",
    date: "Feb 2024",
    content: "UI/UX design and system architecture. Created wireframes, mockups, and technical specifications.",
    category: "Design",
    icon: FileText,
    relatedIds: [1, 3],
    status: "completed" as const,
    energy: 90,
  },
  {
    id: 3,
    title: "Development",
    date: "Mar 2024",
    content: "Core features implementation and testing. Built authentication, profiles, and QR code system.",
    category: "Development",
    icon: Code,
    relatedIds: [2, 4],
    status: "in-progress" as const,
    energy: 75,
  },
  {
    id: 4,
    title: "QR Codes",
    date: "Mar 2024",
    content: "Dynamic QR code system with multiple designs and colors. Canvas-based rendering for customization.",
    category: "Feature",
    icon: CheckCircle,
    relatedIds: [3, 5],
    status: "completed" as const,
    energy: 95,
  },
  {
    id: 5,
    title: "Testing",
    date: "Apr 2024",
    content: "User testing and bug fixes. Quality assurance and performance optimization.",
    category: "Testing",
    icon: User,
    relatedIds: [4, 6],
    status: "in-progress" as const,
    energy: 60,
  },
  {
    id: 6,
    title: "UI Polish",
    date: "Apr 2024",
    content: "Enhanced UI with Bento Grid, animations, and modern design system. Improved user experience.",
    category: "Design",
    icon: Rocket,
    relatedIds: [5, 7],
    status: "completed" as const,
    energy: 85,
  },
  {
    id: 7,
    title: "Release",
    date: "May 2024",
    content: "Final deployment and release. Launch to production with monitoring and analytics.",
    category: "Release",
    icon: Clock,
    relatedIds: [6],
    status: "pending" as const,
    energy: 30,
  },
];

export default function TimelinePage() {
  return (
    <div className="relative">
      <RadialOrbitalTimeline timelineData={timelineData} />
      
      {/* Instructions Overlay */}
      <div className="absolute top-8 left-1/2 -translate-x-1/2 z-50 pointer-events-none">
        <div className="bg-black/80 backdrop-blur-lg border border-white/20 rounded-2xl px-6 py-3 text-center">
          <p className="text-white/90 text-sm font-medium">
            Click on any node to explore • Click background to reset
          </p>
        </div>
      </div>
    </div>
  );
}
