"use client";

import { Sidebar, SidebarItems } from "@/components/Sidebar";
import { Home } from "lucide-react";

const items: SidebarItems = [
  { title: "Home", href: "/page?id=hola", icon: "House", query: {} },
];

export default function Dashboard() {
  return <div className="w-full h-screen"></div>;
}
