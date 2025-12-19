/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { Card } from "@/components/ui/card";
import { ModalForm } from "@/components/ModalForm";
import { useAppSelector, useAppDispatch } from "@/lib/redux/hooks/hooks";
import { Plus } from "lucide-react";
import { useState } from "react";
import { z } from "zod";
import { DynamicForm, FieldConfig } from "@/components/dynamic-form";
import { addDashboard } from "@/lib/redux/features/DashboardProvider";
import { UseFormSetError } from "react-hook-form";
import { useRouter } from "next/navigation";

const carSchema = z.object({
  name: z.string().min(4),
});

const carFields: FieldConfig[] = [
  { name: "name", label: "nombre", type: "text" },
];

export default function Gallery() {
  const names = useAppSelector((state) => state.dashboard.names);
  const dispatch = useAppDispatch();
  const [showDialog, setShowDialog] = useState(false);
  const router = useRouter();

  const onAdd = () => {
    setShowDialog(true);
  };

  const onConfirm = (
    data: Record<string, string>,
    setError: UseFormSetError<any>
  ) => {
    if (names.includes(data["name"])) {
      setError("name", {
        type: "manual",
        message: "The dashboard already exist",
      });
      return;
    }
    setShowDialog(false);
    dispatch(addDashboard(data["name"]));
  };

  const onClick = (item: string) => {
    router.push(`/dashboard?id=${item}`);
  };

  return (
    <div className="w-full h-screen flex flex-col px-5 select-none">
      <div className="my-8">
        <h1 className="text-2xl">Dashboards</h1>
      </div>
      <div className="flex flex-wrap gap-8 content-start">
        <Card
          onClick={onAdd}
          className="w-40 h-30 items-center justify-center border-dashed border-4 hover:bg-accent transition-all duration-200"
        >
          <Plus />
        </Card>
        {names.map((item) => (
          <Card
            key={item}
            onClick={() => onClick(item)}
            className="w-40 h-30 items-center justify-center hover:border-3 transition-all duration-100"
          >
            {item}
          </Card>
        ))}
      </div>
      <ModalForm
        open={showDialog}
        setOpen={setShowDialog}
        title="New Dashboard"
      >
        <DynamicForm
          //className="md:grid-cols-2 md:2xl:grid-cols-3 md:3xl:grid-cols-4"
          schema={carSchema}
          fields={carFields}
          confirmName="Dashboard"
          onSubmit={onConfirm}
        />
      </ModalForm>
    </div>
  );
}
