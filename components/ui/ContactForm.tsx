"use client";

import { useForm } from "react-hook-form";
import { useState } from "react";

type FormValues = {
  name: string;
  email: string;
  message: string;
};

export function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>();
  const [status, setStatus] = useState<"idle" | "ok" | "err">("idle");
  const [message, setMessage] = useState("");

  const onSubmit = handleSubmit(async (data) => {
    setStatus("idle");
    setMessage("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok) {
        setStatus("err");
        setMessage(json.error || "Something went wrong. Please email me directly.");
        return;
      }
      setStatus("ok");
      setMessage("Message sent. I’ll get back to you soon.");
      reset();
    } catch {
      setStatus("err");
      setMessage("Network error. Please try again or email me directly.");
    }
  });

  return (
    <form onSubmit={onSubmit} className="mt-10 max-w-xl space-y-5" noValidate>
      <div>
        <label htmlFor="name" className="meta mb-2 block">
          Name
        </label>
        <input
          id="name"
          autoComplete="name"
          className="w-full rounded-lg border border-border bg-transparent px-4 py-3 text-base outline-none transition focus:border-fg"
          {...register("name", { required: "Name is required", minLength: { value: 2, message: "Too short" } })}
        />
        {errors.name && <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.name.message}</p>}
      </div>
      <div>
        <label htmlFor="email" className="meta mb-2 block">
          Email
        </label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          className="w-full rounded-lg border border-border bg-transparent px-4 py-3 text-base outline-none transition focus:border-fg"
          {...register("email", {
            required: "Email is required",
            pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Enter a valid email" },
          })}
        />
        {errors.email && <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.email.message}</p>}
      </div>
      <div>
        <label htmlFor="message" className="meta mb-2 block">
          Message
        </label>
        <textarea
          id="message"
          rows={5}
          className="w-full resize-y rounded-lg border border-border bg-transparent px-4 py-3 text-base outline-none transition focus:border-fg"
          {...register("message", {
            required: "Message is required",
            minLength: { value: 10, message: "Please write a bit more" },
          })}
        />
        {errors.message && (
          <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.message.message}</p>
        )}
      </div>
      <button
        type="submit"
        disabled={isSubmitting}
        className="rounded-full border border-border bg-fg px-6 py-3 text-sm text-bg transition hover:opacity-85 disabled:opacity-50"
      >
        {isSubmitting ? "Sending…" : "Send message"}
      </button>
      {status !== "idle" && (
        <p className={`text-sm ${status === "ok" ? "text-status" : "text-red-600 dark:text-red-400"}`} role="status">
          {message}
        </p>
      )}
    </form>
  );
}
