"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { CircleCheck, Loader2, Send } from "lucide-react";
import { business, services } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type Status = "idle" | "submitting" | "success" | "error";

export function BookingForm() {
  const [status, setStatus] = React.useState<Status>("idle");
  const [service, setService] = React.useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    const payload = { ...data, service: service || "Not specified" };
    const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT;

    if (endpoint) {
      setStatus("submitting");
      try {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            form: "appointment-request",
            ...payload,
          }),
        });
        if (!res.ok) throw new Error("Request failed");
        setStatus("success");
        form.reset();
        setService("");
      } catch {
        setStatus("error");
      }
      return;
    }

    const subject = `Appointment Request — ${String(
      data.name ?? "New customer"
    )}`;
    const body = [
      `Name: ${data.name}`,
      `Phone: ${data.phone}`,
      `Email: ${data.email}`,
      `Service: ${payload.service}`,
      `Date: ${data.date}`,
      `Time: ${data.time}`,
      `Vehicle: ${data.year} ${data.make} ${data.model}`,
      `Notes: ${data.notes || "—"}`,
    ].join("\n");
    window.location.href = `mailto:${business.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    setStatus("success");
  }

  if (status === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex h-full min-h-[24rem] flex-col items-center justify-center rounded-2xl border border-accent/40 bg-accent-dim p-10 text-center"
      >
        <CircleCheck size={56} className="text-accent" />
        <h3 className="mt-5 font-display text-2xl font-bold text-foreground">
          Request Received!
        </h3>
        <p className="mt-3 max-w-sm text-sm text-muted">
          Thanks for reaching out. We&apos;ll confirm your appointment shortly. For
          urgent needs, call us at{" "}
          <a
            href={`tel:+1${business.phone}`}
            className="font-semibold text-accent"
          >
            {business.phoneDisplay}
          </a>
          .
        </p>
        <Button
          variant="outline"
          className="mt-6"
          onClick={() => setStatus("idle")}
        >
          Submit Another Request
        </Button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <Label htmlFor="service">Service Needed</Label>
        <Select name="service" value={service} onValueChange={setService}>
          <SelectTrigger id="service" className="mt-2">
            <SelectValue placeholder="Select a service" />
          </SelectTrigger>
          <SelectContent>
            {services.map((s) => (
              <SelectItem key={s.slug} value={s.name}>
                {s.name}
              </SelectItem>
            ))}
            <SelectItem value="Not sure â€” diagnose it">Not sure â€” diagnose it</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="date">Preferred Date</Label>
        <Input id="date" name="date" type="date" required className="mt-0" />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="time">Preferred Time</Label>
        <Input id="time" name="time" type="time" required className="mt-0" />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="year">Vehicle Year</Label>
        <Input
          id="year"
          name="year"
          type="text"
          inputMode="numeric"
          placeholder="e.g. 2018"
          className="mt-0"
        />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="make">Make</Label>
        <Input id="make" name="make" placeholder="e.g. Honda" className="mt-0" />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="model">Model</Label>
        <Input id="model" name="model" placeholder="e.g. Civic" className="mt-0" />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="phone">Phone</Label>
        <Input
          id="phone"
          name="phone"
          type="tel"
          required
          placeholder="(317) 555-0123"
          className="mt-0"
        />
      </div>

      <div className="flex flex-col gap-2 sm:col-span-2">
        <Label htmlFor="name">Full Name</Label>
        <Input id="name" name="name" required placeholder="Your name" className="mt-0" />
      </div>
      <div className="flex flex-col gap-2 sm:col-span-2">
        <Label htmlFor="email">Email (optional)</Label>
        <Input
          id="email"
          name="email"
          type="email"
          placeholder="you@email.com"
          className="mt-0"
        />
      </div>

      <div className="flex flex-col gap-2 sm:col-span-2">
        <Label htmlFor="notes">Notes</Label>
        <Textarea
          id="notes"
          name="notes"
          placeholder="Describe the issue or what brings you inâ€¦"
          className="mt-0"
        />
      </div>

      <div className="sm:col-span-2">
        <Button type="submit" size="lg" className="w-full" disabled={status === "submitting"}>
          {status === "submitting" ? (
            <>
              <Loader2 size={18} className="animate-spin" /> Sendingâ€¦
            </>
          ) : (
            <>
              <Send size={18} /> Request Appointment
            </>
          )}
        </Button>
        <p className="mt-3 text-center text-xs text-muted">
          Prefer to call?{" "}
          <a
            href={`tel:+1${business.phone}`}
            className="font-semibold text-accent"
          >
            {business.phoneDisplay}
          </a>{" "}
          Â· Monâ€“Fri, 8 AM â€“ 5 PM
        </p>
      </div>

      {status === "error" && (
        <p className="sm:col-span-2 rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-center text-sm text-red-400">
          Something went wrong. Please try again or call us directly.
        </p>
      )}
    </form>
  );
}
