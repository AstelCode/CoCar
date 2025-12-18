import { ReactNode } from "react";
import { CarNavegationMenu, NavegationOptions } from "./NavegationMenu";
import { RemoveFormattingIcon, TrashIcon } from "lucide-react";

const options: NavegationOptions[] = [
  { name: "info", path: "" },
  { name: "data", path: "table" },
  { name: "stadistics", path: "stadistics" },
];

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="w-full px-8 py-6 ">
      <div className="w-full h-16  mb-4 flex items-center  ">
        <div className="flex items-center  gap-8 ">
          <h1 className="text-3xl font-semibold tracking-tight">AAA-BBB</h1>
          <div className="flex items-center gap-2 text-2xl border-white/70 border px-5 py-2 rounded-lg font-bold">
            <small>Toyota</small>
            <small>Rojo</small>
          </div>
        </div>
        <div className="ml-auto p-2.25 border-input border rounded-lg hover:border-white/70 transition-all duration-200 bg-red-800">
          <TrashIcon color="white" />
        </div>
      </div>
      <CarNavegationMenu options={options} />
      <div>{children}</div>
    </div>
  );
}
