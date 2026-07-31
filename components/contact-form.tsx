"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { CircleCheck, Loader2, Send } from "lucide-react";
import { business } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

type Status = "idle" | "submitting" | "success" | "error";

export function ContactForm() {
  const [status, setStatus] = React.useState<Status>("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT;

    if (endpoint) {
      setStatus("submitting");
      try {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ form: "contact", ...data }),
        });
        if (!res.ok) throw new Error("Request failed");
        setStatus("success");
        form.reset();
      } catch {
        setStatus("error");
      }
      return;
    }

    const subject = `Website Message â€” ${data.name}`;
    window.location.href = `mailto:${business.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(String(data.message ?? ""))}`;
    setStatus("success");
  }

  if (status === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex h-full min-h-[20rem] flex-col items-center justify-center rounded-2xl border border-accent/40 bg-accent-dim p-10 text-center"
      >
        <CircleCheck size={48} className="text-accent" />
        <h3 className="mt-4 font-display text-xl font-bold text-foreground">
          Message Sent!
        </h3>
        <p className="mt-2 max-w-sm text-sm text-muted">
          We&apos;ll get back to you as soon as possible. Need us now? Call{" "}
          <a href={`tel:+1${business.phone}`} className="font-semibold text-accent">
            {business.phoneDisplay}
          </a>
          .
        </p>
        <Button variant="outline" className="mt-6" onClick={() => setStatus("idle")}>
          Send Another Message
        </Button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="c-name">Full Name</Label>
          <Input id="c-name" name="name" required placeholder="Your name" className="mt-0" />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="c-phone">Phone</Label>
          <Input id="c-phone" name="phone" type="tel" placeholder="(317) 555-0123" className="mt-0" />
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="c-email">Email</Label>
        <Input id="c-email" name="email" type="email" required placeholder="you@email.com" className="mt-0" />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="c-subject">Subject</Label>
        <Input id="c-subject" name="subject" placeholder="How can we help?" className="mt-0" />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="c-message">Message</Label>
        <Textarea
          id="c-message"
          name="message"
          required
          placeholder="Tell us about your vehicle or questionâ€¦"
          className="mt-0 min-h-36"
        />
      </div>
      <Button type="submit" size="lg" disabled={status === "submitting"}>
        {status === "submitting" ? (
          <>
            <Loader2 size={18} className="animate-spin" /> Sendingâ€¦
          </>
        ) : (
          <>
            <Send size={18} /> Send Message
          </>
        )}
      </Button>
      {status === "error" && (
        <p className="rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-center text-sm text-red-400">
          Something went wrong. Please try again or call us directly.
        </p>
      )}
    </form>
  );
}
