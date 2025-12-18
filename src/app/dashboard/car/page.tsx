/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { z } from "zod";

import { DynamicForm, FieldConfig } from "@/components/ui/dynamic-form";

// --- CONFIGURACIÓN DE CARRO ---
const carSchema = z.object({
  brand: z.string().min(2),
  model: z.string().min(2),
  year: z.number().min(1900),
  year1: z.number().min(1900),
  year2: z.number().min(1900),
  year3: z.number().min(1900),
  transmission: z.string(),
});

const carFields: FieldConfig[] = [
  { name: "brand", label: "Marca", type: "text", placeholder: "Toyota" },
  { name: "model", label: "Modelo", type: "text", placeholder: "Corolla" },
  { name: "year", label: "Año", type: "number", placeholder: "2024" },
  { name: "year1", label: "Año1", type: "number", placeholder: "2024" },
  { name: "year2", label: "Año2", type: "number", placeholder: "2024" },
  { name: "year3", label: "Año3", type: "number", placeholder: "2024" },
  {
    name: "transmission",
    label: "Transmisión",
    type: "select",
    options: [
      { label: "Automático", value: "automatico" },
      { label: "Manual", value: "manual" },
    ],
  },
];

export default function GenericPage() {
  // Handlers para guardar
  const handleSaveCar = (data: any) => console.log("Guardando Carro:", data);
  const handleSaveEmployee = (data: any) =>
    console.log("Guardando Empleado:", data);

  return (
    <div className="py-8 space-y-10 max-w-5xl ">
      {/* FORMULARIO 1: CARRO */}
      <DynamicForm
        title="Editar Vehículo"
        schema={carSchema}
        fields={carFields}
        defaultValues={{ brand: "Ford", year: 2020 }} // Datos precargados
        onSubmit={handleSaveCar}
      />
    </div>
  );
}
