"use client";

import { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

interface ModalFormProps {
  triggerText?: string;
  title: string;
  description?: string;
  children?: ReactNode; // Aquí inyectaremos los inputs
  open?: boolean; // Controlamos el estado desde fuera
  setOpen?: (open: boolean) => void;
}

export function ModalForm({
  triggerText,
  title,
  children,
  open,
  setOpen,
}: ModalFormProps) {
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      {triggerText && (
        <DialogTrigger asChild>
          <Button>{triggerText}</Button>
        </DialogTrigger>
      )}

      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
        </DialogHeader>

        <div className="mt-4">{children}</div>
      </DialogContent>
    </Dialog>
  );
}
