"use client";

import React, { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { FaqAccordion } from "@/components/ui/faq-chat-accordion";
import { Badge } from "@/components/ui/badge";
import { Mail, MessageSquare, Phone, CheckCircle2, ShieldCheck, Zap, ArrowRight, Github, Linkedin } from "lucide-react";
import { StatusBadge } from "@/components/ui/status-badge";
import { RiCheckboxCircleFill, RiCloseCircleLine, RiShieldCheckLine } from "@remixicon/react";
import { HandWrittenTitle } from "@/components/ui/hand-writing-text";

function classNames(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export default function Contact() {
  // Form state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const faqData = [
    {
      id: 1,
      question: "How does the resume optimization work?",
      answer: "Our AI scans your resume, finds gaps, and suggests improvements for ATS and recruiters.",
      icon: "⚡",
      iconPosition: "right" as const,
    },
    {
      id: 2,
      question: "What file formats do you support?",
      answer: "Upload PDF, DOCX, or TXT; export in PDF or Word.",
    },
    {
      id: 3,
      question: "Is my data secure and private?",
      answer: "We use enterprise-grade security. Your data is encrypted, never shared, and can be deleted anytime.",
      icon: "🔐",
      iconPosition: "left" as const,
    },
    {
      id: 4,
      question: "Can I get a refund if not satisfied?",
      answer: "We offer a 7-day money-back guarantee. If you're not satisfied with the results, contact us for a full refund.",
    },
    {
      id: 5,
      question: "Do you offer bulk discounts for teams?",
      answer: "Yes, we have special pricing for teams and organizations. Contact our sales team for custom enterprise solutions.",
    },
  ];

  const errors = useMemo(() => {
    const e: Record<string, string> = {};
    if (!name.trim()) e.name = "Please enter your name";
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) e.email = "Enter a valid email";
    if (message.trim().length < 10) e.message = "Message should be at least 10 characters";
    return e;
  }, [name, email, message]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSuccess(null);
    setError(null);
    if (Object.keys(errors).length) {
      setError("Please fix the highlighted fields.");
      return;
    }
    setLoading(true);
    try {
      // Simulate async submit
      await new Promise((r) => setTimeout(r, 1100));
      setSuccess("Thanks! We'll get back to you within 1 business day.");
      setName("");
      setEmail("");
      setMessage("");
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="w-full">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none [mask-image:radial-gradient(65%_65%_at_50%_0%,black,transparent)]" aria-hidden>
          <div className="absolute -top-40 left-1/2 -translate-x-1/2 h-[520px] w-[920px] rounded-full bg-gradient-to-r from-purple-500/30 via-fuchsia-500/30 to-cyan-500/30 blur-3xl" />
        </div>
        <div className="mx-auto max-w-6xl px-6 pt-14 pb-10 sm:pt-20 sm:pb-16">
          <Badge className="mb-4 bg-secondary text-secondary-foreground border border-border">PrimoBoost AI</Badge>
          <h1 className="text-4xl sm:text-6xl font-semibold tracking-tight leading-[1.1]">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-500 via-fuchsia-500 to-cyan-500">Talk to a human</span>{" "}
            to accelerate your career with us
          </h1>
          <p className="mt-4 text-muted-foreground max-w-2xl">
          From resume optimization to job-ready guidance, tell us your career goals, and we’ll make AI work for you.
          </p>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              {
                icon: Mail,
                label: "Email us",
                desc: "primoboostai@gmail.com",
              },
              {
                icon: MessageSquare,
                label: "Live chat",
                desc: "Available 24/7 for quick support",
              },
              {
                icon: Phone,
                label: "Book a call",
                desc: "15-min discovery",
              },
            ].map((c) => (
              <Card
                key={c.label}
                className="group relative overflow-hidden border-border/75 transition-all hover:shadow-lg hover:border-border/100"
              >
                <CardHeader className="flex flex-row items-center gap-3">
                  <div className="size-10 grid place-items-center rounded-full bg-secondary text-secondary-foreground border">
                    <c.icon className="size-5" />
                  </div>
                  <div>
                    <CardTitle className="text-base">{c.label}</CardTitle>
                    <CardDescription>{c.desc}</CardDescription>
                  </div>
                </CardHeader>
                <CardContent>
                  <Button variant="ghost" className="group/button">
                    Get started
                    <ArrowRight className="ml-2 size-4 transition-transform group-hover/button:translate-x-0.5" />
                  </Button>
                </CardContent>
                <div className="pointer-events-none absolute -bottom-20 -right-20 size-56 rounded-full bg-gradient-to-tr from-purple-500/15 via-fuchsia-500/15 to-cyan-500/15 blur-2xl transition-transform group-hover:translate-x-4 group-hover:-translate-y-2" />
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Trust / Stats */}
      <section className="bg-secondary/60 border-y border-border/70">
        <div className="mx-auto max-w-6xl px-6 py-8 sm:py-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-center">
            <div className="flex items-center justify-center">
              <StatusBadge
                leftIcon={RiCheckboxCircleFill}
                rightIcon={RiCloseCircleLine}
                leftLabel="98% CSAT"
                rightLabel="Last quarter"
                status="success"
              />
            </div>
            <div className="flex items-center justify-center">
              <StatusBadge
                leftIcon={RiShieldCheckLine}
                rightIcon={RiCloseCircleLine}
                leftLabel="30+ AI features"
                rightLabel="Shipped"
                status="success"
              />
            </div>
            <div className="flex items-center justify-center">
              <StatusBadge
                leftIcon={RiShieldCheckLine}
                rightIcon={RiCloseCircleLine}
                leftLabel="2x faster"
                rightLabel="Time-to-ship"
                status="success"
              />
            </div>
            <div className="flex items-center justify-center">
              <StatusBadge
                leftIcon={RiShieldCheckLine}
                rightIcon={RiCloseCircleLine}
                leftLabel="SOC2-ready"
                rightLabel="Processes"
                status="default"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form + Story */}
      <section className="mx-auto max-w-6xl px-6 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Form */}
          <Card className="lg:col-span-3">
            <CardHeader>
              <CardTitle>Tell us about your project</CardTitle>
              <CardDescription>We usually reply within one business day.</CardDescription>
            </CardHeader>
            <CardContent>
              {success && (
                <div className="mb-4 rounded-md border border-green-200 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300 px-3 py-2 text-sm">
                  {success}
                </div>
              )}
              {error && (
                <div className="mb-4 rounded-md border border-destructive/40 bg-destructive/10 text-destructive px-3 py-2 text-sm">
                  {error}
                </div>
              )}
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Name</Label>
                    <Input
                      id="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Karthik"
                      className={classNames(errors.name && "ring-1 ring-destructive/60")}
                    />
                    {errors.name && (
                      <p className="text-destructive text-xs">{errors.name}</p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className={classNames(errors.email && "ring-1 ring-destructive/60")}
                    />
                    {errors.email && (
                      <p className="text-destructive text-xs">{errors.email}</p>
                    )}
                  </div>
                </div>


                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    rows={6}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us what you're building, your timeline, and any links."
                    className={classNames("resize-y", errors.message && "ring-1 ring-destructive/60")}
                  />
                  {errors.message && (
                    <p className="text-destructive text-xs">{errors.message}</p>
                  )}
                </div>

                <div className="flex items-center gap-3">
                  <Button type="submit" disabled={loading} className="min-w-28">
                    {loading ? "Sending…" : "Send message"}
                  </Button>
                  <p className="text-xs text-muted-foreground">By submitting you agree to our terms.</p>
                </div>
              </form>
            </CardContent>
          </Card>

          {/* Founder / Story */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="overflow-hidden">
              <div className="h-24 w-full bg-gradient-to-r from-purple-500/40 via-fuchsia-500/40 to-cyan-500/40" />
              <CardContent className="pt-0 -mt-10">
                <div className="flex items-end gap-4">
                  <img
                    src="https://images.unsplash.com/photo-1544006659-f0b21884ce1d?q=80&w=160&auto=format&fit=crop"
                    alt="Karthik profile"
                    className="size-20 rounded-xl border-4 border-card object-cover"
                  />
                  <div className="pb-1">
                    <p className="font-medium">Karthik</p>
                    <p className="text-muted-foreground text-sm">Lead Engineer</p>
                    <div className="flex gap-2 mt-2">
                      <Button asChild size="icon" variant="outline" className="size-8">
                        <a href="#" aria-label="GitHub"><Github className="size-4" /></a>
                      </Button>
                      <Button asChild size="icon" variant="outline" className="size-8">
                        <a href="#" aria-label="LinkedIn"><Linkedin className="size-4" /></a>
                      </Button>
                    </div>
                  </div>
                </div>
                <p className="mt-4 text-sm text-muted-foreground">
                  One Developer, Complete Solution
                </p>
                <p className="mt-2 text-sm text-muted-foreground">
                  PrimoBoost was built by a single developer with a passion for creating accessible, high-quality tools for students and professionals. The platform is committed to continuous improvement and new feature updates.
                </p>
                <ul className="mt-4 space-y-2">
                  {[
                    "All-in-one resume optimization platform",
                    "Built with a focus on user needs",
                    "Continuous updates and new features",
                  ].map((point) => (
                    <li key={point} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 size-4 text-green-500" />
                      <span className="text-sm">{point}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-4 flex gap-2">
                  <Badge variant="secondary" className="gap-1"><ShieldCheck className="size-3" /> SOC2-ready</Badge>
                  <Badge variant="secondary" className="gap-1"><Zap className="size-3" /> Rapid sprints</Badge>
                </div>
              </CardContent>
            </Card>

            {/* FAQ */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">FAQs</CardTitle>
                <CardDescription>Common questions about working with us</CardDescription>
              </CardHeader>
              <CardContent>
                <FaqAccordion
                  data={faqData}
                  className="px-0"
                  timestamp="Updated weekly"
                />
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Ready to Jump-Start Section */}
      <section className="mx-auto max-w-6xl px-6 py-12 sm:py-16">
        <div className="text-center mb-8">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight mb-6">
            Ready to Jump-Start Your Career
          </h2>
          <div className="relative">
            <a href="https://primoboostai.in/" target="_blank" rel="noopener noreferrer" className="block cursor-pointer hover:opacity-80 transition-opacity duration-300">
              <HandWrittenTitle 
                title="Get started now" 
                subtitle="Boost your career with us"
              />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}