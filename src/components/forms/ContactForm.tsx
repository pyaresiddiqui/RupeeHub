"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Send, CheckCircle2 } from "lucide-react";
import { contactSchema, type ContactFormValues } from "@/lib/validation";
import { InputField, TextareaField, Honeypot } from "./Field";
import { cn } from "@/lib/cn";

type Status = "idle" | "submitting" | "success" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    mode: "onTouched",
  });

  const onSubmit = async (values: ContactFormValues) => {
    setStatus("submitting");
    setServerError(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setServerError(data.error ?? "Something went wrong. Please try again.");
        setStatus("error");
        return;
      }
      setStatus("success");
      reset();
    } catch {
      setServerError(
        "We couldn't reach the server. Please check your connection and try again."
      );
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="flex flex-col items-center rounded-2xl border border-emerald-200 bg-emerald-50/60 p-10 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
          <CheckCircle2 className="h-7 w-7" />
        </span>
        <h3 className="mt-5 text-xl font-semibold text-ink">Message received</h3>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">
          Thanks for reaching out to PayConnect. Our team will review your message and get
          back to you soon.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 text-sm font-semibold text-cobalt-600 hover:underline"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="relative space-y-5">
      <Honeypot register={register("website")} />

      <div className="grid gap-5 sm:grid-cols-2">
        <InputField
          label="Full Name"
          required
          placeholder="Your full name"
          autoComplete="name"
          error={errors.fullName?.message}
          {...register("fullName")}
        />
        <InputField
          label="Business Email"
          type="email"
          required
          placeholder="you@company.com"
          autoComplete="email"
          error={errors.email?.message}
          {...register("email")}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <InputField
          label="Phone Number"
          type="tel"
          required
          placeholder="+91 00000 00000"
          autoComplete="tel"
          error={errors.phone?.message}
          {...register("phone")}
        />
        <InputField
          label="Company Name"
          required
          placeholder="Your company"
          autoComplete="organization"
          error={errors.company?.message}
          {...register("company")}
        />
      </div>

      <InputField
        label="Subject"
        required
        placeholder="What's this about?"
        error={errors.subject?.message}
        {...register("subject")}
      />

      <TextareaField
        label="Message"
        required
        placeholder="Tell us a little about your business and how we can help…"
        error={errors.message?.message}
        {...register("message")}
      />

      {serverError && (
        <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
          {serverError}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className={cn(
          "inline-flex w-full items-center justify-center gap-2 rounded-lg bg-cobalt-600 px-6 py-3 text-[0.95rem] font-medium text-white transition-all",
          "shadow-xs hover:bg-cobalt-700 disabled:pointer-events-none disabled:opacity-70 sm:w-auto"
        )}
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" />
            Sending…
          </>
        ) : (
          <>
            <Send className="h-4.5 w-4.5" />
            Send Message
          </>
        )}
      </button>

      <p className="text-xs text-muted">
        By submitting, you agree that PayConnect may contact you about your enquiry. We handle
        your details per our{" "}
        <a href="/privacy-policy" className="font-medium text-cobalt-600 hover:underline">
          Privacy Policy
        </a>
        .
      </p>
    </form>
  );
}
