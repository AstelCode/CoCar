"use client";
import { LogOut } from "lucide-react";
import { buttonVariants } from "./ui/button";
import Link from "next/link";
import { cn } from "@/lib/utils";
import {
  ReadonlyURLSearchParams,
  usePathname,
  useSearchParams,
} from "next/navigation";
import { DynamicIcon, IconName } from "./DynamicIcon";

const processUrlProps = (
  basePath: string,
  searchParams: ReadonlyURLSearchParams,
  path: string,
  query: Record<string, string>
) => {
  const customQueryString = Object.keys(query)
    .filter((item) => searchParams.get(item) == null)
    .map((item) => `${item}=${query[item]}`)
    .join("&");

  const params = new URLSearchParams(
    `${searchParams.toString()}&${customQueryString}`
  );

  const queryString = params.toString();

  const pathSegment = path ? `/${path}` : "";

  return `${basePath}${pathSegment}${queryString ? `?${queryString}` : ""}`;
};

export type SidebarItems = {
  title: string;
  href: string;
  icon: IconName;
  query: Record<string, string>;
}[];

interface SidebarProps {
  items?: SidebarItems;
  title?: string;
  basePath?: string;
}
export function Sidebar({ items, basePath, title }: SidebarProps) {
  //const pathname = usePathname();
  const searchParams = useSearchParams();
  return (
    <div className="fixed flex flex-col h-full border-r border-sidebar-border bg-sidebar text-sidebar-foreground w-42">
      {/* 1. Logo o Título de la App */}
      <div className="p-6">
        <h1 className="text-xl font-bold tracking-tight">{title}</h1>
      </div>

      {/* 2. Lista de Navegación */}
      <nav className="flex-1 px-4 space-y-2">
        {items?.map((item) => (
          <Link
            key={item.href}
            href={processUrlProps(
              basePath ?? "",
              searchParams,
              item.href,
              item.query
            )}
            className={cn(
              // Usamos buttonVariants para que parezca un botón de shadcn
              buttonVariants({ variant: "ghost" }),
              "w-full justify-start gap-2.75" // Alineación a la izquierda
              // Lógica de estado activo:
              /*               pathname === item.href
                ? "bg-muted hover:bg-muted" // Estilo si está activo
                : "hover:bg-transparent hover:underline" // Estilo hover normal */
            )}
          >
            <DynamicIcon name={item.icon} className="min-h-5.75 min-w-5.75" />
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
