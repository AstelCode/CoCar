"use client";

import { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
//import { updateEmployee } from "@/app/dashboard/actions"; // Tu server action
import { toast } from "sonner"; // O tu librería de toast preferida

interface EditableCellProps {
  value: string;
  rowId: string;
  columnId: string;
}

export const EditableCell = ({
  value: initialValue,
  rowId,
  columnId,
}: EditableCellProps) => {
  const [value, setValue] = useState(initialValue);

  // Sincronizar estado si la data externa cambia
  useEffect(() => {
    setValue(initialValue);
  }, [initialValue]);

  const onBlur = async () => {
    if (value === initialValue) return;

    try {
      // await updateEmployee(rowId, { [columnId]: value });
      toast.success("Actualizado correctamente");
    } catch (error) {
      toast.error("Error al actualizar");
      setValue(initialValue); // Revertir si falla
    }
  };

  return (
    <Input
      value={value}
      onChange={(e) => setValue(e.target.value)}
      onBlur={onBlur}
      className="h-8 border-none bg-transparent focus:bg-background focus:ring-1"
    />
  );
};
