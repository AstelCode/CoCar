"use client";

import { EmployeeForm } from "@/components/forms/EmployeeForm";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ModalForm } from "@/components/ui/ModalForm";
import { useRouter } from "next/navigation";
import { useState } from "react";

const CarCard = ({ onClick }: { onClick?: () => void }) => {
  return (
    <Card
      onClick={onClick}
      className="w-fit h-30 flex-row gap-20 items-center select-none hover:inset-ring-2 hover:inset-ring-white/20 transition-all duration-400"
    >
      <CardHeader className="">
        <CardTitle>AAA-BBB</CardTitle>
        <div className="flex gap-2">
          <CardDescription>rojo</CardDescription>
          <CardDescription>toyota</CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        <div className="w-20 h-20 bg-red-400 rounded-lg"></div>
      </CardContent>
    </Card>
  );
};
export default function Cars() {
  const router = useRouter();
  const [openModal, setOpenModal] = useState(false);
  return (
    <div className="container mx-auto py-10 px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight mb-8">Carros</h1>

        <ModalForm
          title="Nuevo Empleado"
          triggerText="Agregar Empleado"
          open={openModal}
          setOpen={setOpenModal}
        >
          <EmployeeForm onSuccess={() => setOpenModal(false)} />
        </ModalForm>
      </div>
      <div className="container flex flex-wrap gap-6">
        <CarCard onClick={() => router.push("/dashboard/car?id=aaaa&")} />
      </div>
    </div>
  );
}
