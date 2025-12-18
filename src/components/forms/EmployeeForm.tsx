"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
// import { createEmployee } from "@/actions" (Tu server action)

export function EmployeeForm({ onSuccess }: { onSuccess: () => void }) {
  async function handleSubmit(formData: FormData) {
    // 1. Llamas a tu Server Action
    // await createEmployee(formData)
    console.log("Creando empleado...");

    // 2. Cierras el modal
    onSuccess();
  }

  return (
    <form action={handleSubmit} className="space-y-4">
      <Input name="name" placeholder="Nombre completo" required />
      <Input name="email" placeholder="Email" type="email" required />
      <Button type="submit" className="w-full">
        Guardar Empleado
      </Button>
    </form>
  );
}
