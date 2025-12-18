/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { ControllerRenderProps, useForm } from "react-hook-form";
import { file, z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { memo, useEffect, useMemo, useState } from "react";

// 1. TIPOS DE CONFIGURACIÓN
// Esto define qué propiedades puede tener un campo
export type FieldConfig = {
  name: string;
  label: string;
  type: "text" | "number" | "email" | "select" | "date";
  placeholder?: string;
  options?: { label: string; value: string }[]; // Solo para selects
  className?: string; // Para controlar el ancho (col-span-1, etc.)
};

interface DynamicFormProps {
  title?: string;
  schema: z.ZodType<any, any>; // El esquema de validación Zod
  defaultValues: any; // Los datos iniciales
  fields: FieldConfig[]; // La lista de campos a dibujar
  onSubmit?: (data: unknown) => void; // Función al guardar
  onChange?: (data: unknown) => void; // Función al guardar
}

const FormDynamicInput = memo(
  ({
    field,
    fieldConfig,
  }: {
    field: ControllerRenderProps<any, string>;
    fieldConfig: FieldConfig;
  }) => {
    switch (fieldConfig.type) {
      case "select":
        return (
          <Select onValueChange={field.onChange} value={field.value ?? ""}>
            <FormControl>
              <SelectTrigger>
                <SelectValue placeholder={fieldConfig.placeholder} />
              </SelectTrigger>
            </FormControl>
            <SelectContent>
              {fieldConfig.options?.map((opt) => (
                <SelectItem key={opt.value} value={opt.value}>
                  {opt.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        );
      default:
        return (
          <Input
            {...field}
            type={fieldConfig.type}
            placeholder={fieldConfig.placeholder}
            // Truco para inputs numéricos en react-hook-form
            onChange={(e) => {
              const val =
                fieldConfig.type === "number"
                  ? e.target.value == ""
                    ? ""
                    : Number(e.target.value)
                  : e.target.value;
              field.onChange(val);
            }}
          />
        );
    }
  }
);
FormDynamicInput.displayName = "FormDynamicInput";

export function DynamicForm({
  title,
  schema,
  defaultValues,
  fields,
  onSubmit,
}: DynamicFormProps) {
  const [show, setShow] = useState(false);

  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues,
    mode: "onChange",
  });

  const handleOnChange = () => {
    setShow(JSON.stringify(form.getValues()) != JSON.stringify(defaultValues));
  };

  useEffect(() => {
    if (defaultValues) {
      console.log(defaultValues);
      form.reset(defaultValues);
    }
  }, [defaultValues, form]);

  const handleReset = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    form.reset(defaultValues);
    setShow(false);
  };

  return (
    <Card className="w-full border-sidebar-border">
      {title && (
        <CardHeader>
          <CardTitle>{title}</CardTitle>
        </CardHeader>
      )}

      <CardContent>
        <Form {...form}>
          <form
            onSubmit={onSubmit && form.handleSubmit(onSubmit)}
            onChange={handleOnChange}
            className="space-y-6"
          >
            {/* GRID DINÁMICO */}
            <div className="grid grid-cols-1 md:grid-cols-2 md:2xl:grid-cols-3 md:3xl:grid-cols-4 gap-4">
              {fields.map((fieldConfig) => (
                <FormField
                  key={fieldConfig.name}
                  control={form.control}
                  name={fieldConfig.name}
                  render={({ field }) => (
                    <FormItem className={fieldConfig.className || "col-span-1"}>
                      <FormLabel>{fieldConfig.label}</FormLabel>
                      <FormControl>
                        <FormDynamicInput
                          field={field}
                          fieldConfig={fieldConfig}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              ))}
            </div>
            {show && (
              <div className="flex w-full gap-4">
                <Button
                  type="button"
                  variant="outline"
                  className=" md:w-auto"
                  onClick={handleReset}
                >
                  Cancelar
                </Button>
                <Button type="submit" className=" md:w-auto">
                  Guardar Cambios
                </Button>
              </div>
            )}
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
