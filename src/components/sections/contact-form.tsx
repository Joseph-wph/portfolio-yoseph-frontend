"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormField } from "@/components/shared/form-field";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { contactSection } from "@/config/content";
import { contactSchema, type ContactFormValues } from "@/lib/validations/contact";

type Status = "idle" | "success" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", message: "" },
  });

  const onSubmit = async (values: ContactFormValues) => {
    setStatus("idle");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error("Request failed");
      reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <FormField id="name" label="Name" error={errors.name?.message}>
        <Input id="name" placeholder="Enter your name" autoComplete="name" aria-invalid={!!errors.name} {...register("name")} />
      </FormField>
      <FormField id="email" label="Email" error={errors.email?.message}>
        <Input id="email" type="email" placeholder="Enter your email" autoComplete="email" aria-invalid={!!errors.email} {...register("email")} />
      </FormField>
      <FormField id="message" label="Message" error={errors.message?.message}>
        <Textarea id="message" placeholder="Enter your message" aria-invalid={!!errors.message} {...register("message")} />
      </FormField>

      <Button type="submit" size="pill" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? "Sending..." : contactSection.submitLabel}
      </Button>

      <p role="status" className="min-h-5 text-center text-xs">
        {status === "success" && <span className="text-primary-1">Message sent. I'll get back to you soon.</span>}
        {status === "error" && <span className="text-red-600">Message could not be sent. Please try again.</span>}
      </p>
    </form>
  );
}
