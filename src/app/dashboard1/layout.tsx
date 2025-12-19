"use client";

import { Sidebar } from "@/components/Sidebar";
import { Users, Car, LucideHome } from "lucide-react";
import { ReactNode } from "react";

const sidebarItems = [
  {
    title: "Home",
    href: "/dashboard/",
    icon: LucideHome,
  },
  {
    title: "Carrros",
    href: "/dashboard/cars",
    icon: Car,
  },
  {
    title: "Conductores",
    href: "/dashboard/table?type=drivers",
    icon: Users,
  },
];

export default function Dashboard({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-screen w-full overflow-hidden bg-background">
      {/* Sidebar fijo a la izquierda (oculto en móviles por ahora) */}
      <aside className="hidden md:block h-full">
        {/*     <Sidebar items={sidebarItems} /> */}
      </aside>

      {/* Área de contenido principal */}
      <main className="flex-1 overflow-y-auto bg-background ">{children}</main>
    </div>
  );
}
