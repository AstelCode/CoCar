"use client";

import { EmployeeForm } from "@/components/forms/EmployeeForm";
import { DataTable } from "@/components/ui/data-table";
import { ModalForm } from "@/components/ui/ModalForm";
import { fakeEmployees } from "@/constants/data";
import { columns } from "../../table/columns";
import { useState } from "react";

export default function Table() {
  const [isEmployeeOpen, setIsEmployeeOpen] = useState(false);
  const [tableName, setTableName] = useState("mantenimientos");
  return (
    <DataTable
      columns={columns}
      data={fakeEmployees || []}
      tableSelector={{
        currentValue: tableName,
        onValueChange: setTableName,
        options: [
          { label: "Mantenimientos", value: "mantenimientos" },
          { label: "Compras", value: "compras" },
          { label: "Alquileres", value: "alquileres" },
        ],
      }}
    >
      <ModalForm
        title="Nuevo Empleado"
        triggerText="Agregar Empleado"
        open={isEmployeeOpen}
        setOpen={setIsEmployeeOpen}
      >
        <EmployeeForm onSuccess={() => setIsEmployeeOpen(false)} />
      </ModalForm>
    </DataTable>
  );
}
