"use client";
import { EmployeeForm } from "@/components/forms/EmployeeForm";
import { DataTable } from "@/components/ui/data-table";
import { ModalForm } from "@/components/ui/ModalForm";
import { fakeEmployees } from "@/constants/data";
import { useState } from "react";
import { columns } from "./columns";

export default function DashboardPage() {
  const [isEmployeeOpen, setIsEmployeeOpen] = useState(false);
  return (
    <div className="container mx-auto py-10 p-8">
      <h1 className="text-3xl font-bold tracking-tight mb-8">
        Gestión de Empleados
      </h1>

      <DataTable columns={columns} data={fakeEmployees || []}>
        <ModalForm
          title="Nuevo Empleado"
          triggerText="Agregar Empleado"
          open={isEmployeeOpen}
          setOpen={setIsEmployeeOpen}
        >
          <EmployeeForm onSuccess={() => setIsEmployeeOpen(false)} />
        </ModalForm>
      </DataTable>
    </div>
  );
}
