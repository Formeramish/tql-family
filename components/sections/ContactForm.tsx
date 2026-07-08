"use client";

import { useState } from "react";
import { Send, CheckCircle } from "lucide-react";
import { contact } from "@/data/contact";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

interface ContactFormProps {
  defaultCompany?: string;
  showEquipmentNote?: boolean;
  className?: string;
}

export function ContactForm({ defaultCompany = "", showEquipmentNote = false, className }: ContactFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    interestedIn: defaultCompany,
    reason: "",
    message: "",
    preferredContact: "Email",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form submission placeholder — connect to API/email service before launch
    setSubmitted(true);
  };

  const update = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  if (submitted) {
    return (
      <div className={cn("rounded-2xl border border-card-border bg-card p-8 text-center", className)}>
        <CheckCircle className="w-12 h-12 text-acquisition-emerald mx-auto mb-4" />
        <h3 className="font-display text-xl font-semibold text-foreground mb-2">Thank You</h3>
        <p className="text-muted">
          Your message has been received. A member of the TQL Family will follow up with you soon.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={cn("space-y-5", className)} noValidate>
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-foreground mb-1.5">Name *</label>
          <input
            id="name"
            type="text"
            required
            value={formData.name}
            onChange={(e) => update("name", e.target.value)}
            className="w-full px-4 py-2.5 rounded-lg border border-card-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-tql-gold"
          />
        </div>
        <div>
          <label htmlFor="company-field" className="block text-sm font-medium text-foreground mb-1.5">Company</label>
          <input
            id="company-field"
            type="text"
            value={formData.company}
            onChange={(e) => update("company", e.target.value)}
            className="w-full px-4 py-2.5 rounded-lg border border-card-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-tql-gold"
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-foreground mb-1.5">Email *</label>
          <input
            id="email"
            type="email"
            required
            value={formData.email}
            onChange={(e) => update("email", e.target.value)}
            className="w-full px-4 py-2.5 rounded-lg border border-card-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-tql-gold"
          />
        </div>
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-1.5">Phone</label>
          <input
            id="phone"
            type="tel"
            value={formData.phone}
            onChange={(e) => update("phone", e.target.value)}
            className="w-full px-4 py-2.5 rounded-lg border border-card-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-tql-gold"
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="interested-in" className="block text-sm font-medium text-foreground mb-1.5">Which company are you interested in? *</label>
          <select
            id="interested-in"
            required
            value={formData.interestedIn}
            onChange={(e) => update("interestedIn", e.target.value)}
            className="w-full px-4 py-2.5 rounded-lg border border-card-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-tql-gold"
          >
            <option value="">Select a company</option>
            {contact.companyOptions.map((opt) => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="reason" className="block text-sm font-medium text-foreground mb-1.5">Reason for reaching out *</label>
          <select
            id="reason"
            required
            value={formData.reason}
            onChange={(e) => update("reason", e.target.value)}
            className="w-full px-4 py-2.5 rounded-lg border border-card-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-tql-gold"
          >
            <option value="">Select a reason</option>
            {contact.reasonOptions.map((opt) => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="preferred-contact" className="block text-sm font-medium text-foreground mb-1.5">Preferred contact method</label>
        <select
          id="preferred-contact"
          value={formData.preferredContact}
          onChange={(e) => update("preferredContact", e.target.value)}
          className="w-full px-4 py-2.5 rounded-lg border border-card-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-tql-gold"
        >
          {contact.preferredContactMethods.map((opt) => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-foreground mb-1.5">Message *</label>
        <textarea
          id="message"
          required
          rows={5}
          value={formData.message}
          onChange={(e) => update("message", e.target.value)}
          className="w-full px-4 py-2.5 rounded-lg border border-card-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-tql-gold resize-y"
        />
      </div>

      {showEquipmentNote && (
        <p className="text-xs text-muted bg-equipment-bronze/10 border border-equipment-bronze/20 rounded-lg p-3">
          {contact.equipmentNote}
        </p>
      )}

      <Button type="submit" variant="gold" size="lg" className="w-full sm:w-auto">
        <Send className="w-4 h-4" />
        Connect With the TQL Family
      </Button>
    </form>
  );
}