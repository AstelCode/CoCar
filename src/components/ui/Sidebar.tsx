"use client";
import { LogOut } from "lucide-react";
import { buttonVariants } from "./button";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";
import { ElementType } from "react";

type Items = { title: string; href: string; icon: ElementType };

export function Sidebar({ items }: { items?: Items[] }) {
  const pathname = usePathname();

  return (
    <div className="flex flex-col h-full border-r border-sidebar-border bg-sidebar text-sidebar-foreground w-42">
      {/* 1. Logo o Título de la App */}
      <div className="p-6">
        <h1 className="text-xl font-bold tracking-tight">Mi Empresa</h1>
      </div>

      {/* 2. Lista de Navegación */}
      <nav className="flex-1 px-4 space-y-2">
        {items?.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              // Usamos buttonVariants para que parezca un botón de shadcn
              buttonVariants({ variant: "ghost" }),
              "w-full justify-start gap-2.75", // Alineación a la izquierda
              // Lógica de estado activo:
              pathname === item.href
                ? "bg-muted hover:bg-muted" // Estilo si está activo
                : "hover:bg-transparent hover:underline" // Estilo hover normal
            )}
          >
            <item.icon className="min-h-5.75 min-w-5.75" />
            {item.title}
          </Link>
        ))}
      </nav>

      {/* 3. Footer del Sidebar (Logout, Perfil) */}
      <div className="p-4 border-t">
        <button
          className={cn(
            buttonVariants({ variant: "ghost" }),
            "w-full justify-start gap-2 text-red-500 hover:text-red-600 hover:bg-red-50"
          )}
        >
          <LogOut className="h-4 w-4" />
          Cerrar Sesión
        </button>
      </div>
    </div>
  );
}
