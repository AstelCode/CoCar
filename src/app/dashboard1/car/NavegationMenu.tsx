"use client";

import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

export type NavegationOptions = {
  name: string;
  path: string;
};

export const CarNavegationMenu = ({
  options,
}: {
  options?: NavegationOptions[];
}) => {
  // 1. Obtenemos los parámetros actuales (solo lectura)
  const searchParams = useSearchParams();
  const basePath = "/dashboard/car";

  return (
    <NavigationMenu className="bg-card rounded-lg overflow-x-auto overflow-y-hidden">
      <NavigationMenuList className="">
        {options?.map((item) => {
          // LÓGICA MEJORADA:
          // 2. Creamos una instancia de URLSearchParams basada en los parámetros actuales.
          // Esto clona automáticamente TODO lo que haya en la URL (?id=aaa&sort=asc&page=1, etc.)
          const params = new URLSearchParams(searchParams.toString());

          // 3. Generamos el string de la query (?id=aaa&...)
          // Si params está vacío, queryString será un string vacío.
          const queryString = params.toString();

          // 4. Construimos el path evitando dobles slashes si item.path está vacío
          const pathSegment = item.path ? `/${item.path}` : "";

          // 5. Unimos todo. Solo agregamos '?' si hay parámetros.
          const href = `${basePath}${pathSegment}${
            queryString ? `?${queryString}` : ""
          }`;

          return (
            <NavigationMenuItem key={item.name}>
              <NavigationMenuLink asChild>
                <Link
                  href={href}
                  className="text-[17px] hover:underline px-4 py-2 block"
                >
                  {item.name}
                </Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
          );
        })}
      </NavigationMenuList>
    </NavigationMenu>
  );
};
