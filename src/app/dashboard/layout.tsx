"use client";
import { Sidebar, SidebarItems } from "@/components/Sidebar";
import { ReactNode } from "react";

const items: SidebarItems = [
  { title: "Home", href: "/page", query: { pageId: "hola1" }, icon: "House" },
];

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="w-screen h-screen flex ">
      <Sidebar items={items} basePath="/dashboard" />
      <div className="ml-42 w-full h-full">{children}</div>
    </div>
  );
}
