import { useEffect, useMemo, useState, type FormEvent, type ReactNode } from "react";
import { ChevronDown, Loader2 } from "lucide-react";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { getServiceBySlug } from "@/lib/services";
import { SITE_EMAIL } from "@/lib/site";
import { submitStoreOrderEmail } from "@/lib/submitStoreOrderEmail";
import { cn } from "@/lib/utils";

type ClientType = "Band or artist" | "Small business";

type OrderFields = {
  clientName: string;
  contactName: string;
  email: string;
  phone: string;
  clientType: ClientType | "";
  items: string[];
  deadline: string;
  assets: string;
  copy: string;
  designNotes: string;
  additionalNotes: string;
};

const emptyForm: OrderFields = {
  clientName: "",
  contactName: "",
  email: "",
  phone: "",
  clientType: "",
  items: [],
  deadline: "",
  assets: "",
  copy: "",
  designNotes: "",
  additionalNotes: "",
};

const fieldClass =
  "bg-[var(--bg-elevated)] border-white/20 text-white placeholder:text-gray-500";

const filled = (value: string) => value.trim() || "—";

const Section = ({ title, children }: { title: string; children: ReactNode }) => (
  <fieldset className="space-y-4 border-t border-white/10 pt-5">
    <legend className="text-sm font-semibold uppercase tracking-wide text-teal-300">
      {title}
    </legend>
    {children}
  </fieldset>
);

const GraphicsOrderForm = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const catalog = useMemo(
    () => getServiceBySlug("graphic-design")?.pricing ?? [],
    []
  );
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<OrderFields>(emptyForm);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const requestedItem = searchParams.get("item")?.trim() ?? "";
    const shouldOpen =
      location.hash === "#order-form" ||
      location.hash === "#order-brief" ||
      Boolean(requestedItem);

    if (!shouldOpen) return;

    setOpen(true);
    if (requestedItem && catalog.some((tier) => tier.label === requestedItem)) {
      setForm((current) =>
        current.items.includes(requestedItem)
          ? current
          : { ...current, items: [...current.items, requestedItem] }
      );
    }

    document.getElementById("graphics-order")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }, [catalog, location.hash, searchParams]);

  const update = <K extends keyof OrderFields>(key: K, value: OrderFields[K]) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

  const toggleItem = (label: string, checked: boolean) => {
    setForm((current) => ({
      ...current,
      items: checked
        ? current.items.includes(label)
          ? current.items
          : [...current.items, label]
        : current.items.filter((item) => item !== label),
    }));
  };

  const focusField = (fieldId: string) => {
    const el = document.getElementById(fieldId);
    el?.scrollIntoView({ behavior: "smooth", block: "center" });
    if (el && "focus" in el) {
      (el as HTMLElement).focus();
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();

    if (!form.clientName.trim()) {
      toast.error("Please enter the band or business name.");
      focusField("graphicsClientName");
      return;
    }
    if (!form.contactName.trim()) {
      toast.error("Please enter your name.");
      focusField("graphicsContactName");
      return;
    }
    if (!form.email.trim() || !form.email.includes("@")) {
      toast.error("Please enter your email.");
      focusField("graphicsEmail");
      return;
    }
    if (!form.clientType) {
      toast.error("Please choose band or small business.");
      focusField("graphicsClientType");
      return;
    }
    if (form.items.length === 0) {
      toast.error("Please choose at least one graphic or package.");
      focusField("graphicsItems");
      return;
    }

    const selected = catalog.filter((tier) => form.items.includes(tier.label));
    const orderSummary = selected
      .map((tier) => `${tier.label} (${tier.price})`)
      .join(", ");

    setSubmitting(true);
    try {
      submitStoreOrderEmail(
        {
          _subject: `Graphics order — ${form.clientName.trim()}`,
          _replyto: form.email.trim(),
          Product: "Logos, one-sheets & graphics",
          Payment: "We confirm the price and send payment instructions before design starts.",
          "Band or business": form.clientName.trim(),
          "Contact name": form.contactName.trim(),
          Email: form.email.trim(),
          Phone: filled(form.phone),
          "Order for": form.clientType,
          Items: orderSummary,
          Deadline: filled(form.deadline),
          "Logo, photos, or files": filled(form.assets),
          "Copy or text to include": filled(form.copy),
          "Design notes": filled(form.designNotes),
          "Additional notes": filled(form.additionalNotes),
        },
        SITE_EMAIL
      );
      setForm(emptyForm);
      setOpen(false);
      navigate("/graphic-design", { replace: true });
      toast.success("Sent. We'll email you to confirm the order.");
    } catch {
      toast.error(`Could not send the order. Email it to ${SITE_EMAIL}.`);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="graphics-order" className="mb-10 scroll-mt-28">
      <Collapsible open={open} onOpenChange={setOpen}>
        <CollapsibleTrigger asChild>
          <button
            id="order-form"
            type="button"
            className="flex w-full items-center justify-between gap-3 rounded-2xl border border-[var(--accent-warm)]/50 bg-[var(--accent-warm)]/10 px-5 py-4 text-left transition-colors hover:bg-[var(--accent-warm)]/20"
          >
            <span>
              <span className="block text-base font-semibold text-white">
                {open ? "Graphics order form" : "Fill out the graphics order form"}
              </span>
              <span className="mt-1 block text-sm text-gray-200">
                This emails us what you want to order and the details we need to start.
              </span>
            </span>
            <ChevronDown
              className={cn(
                "h-5 w-5 shrink-0 text-teal-300 transition-transform duration-200",
                open && "rotate-180"
              )}
              aria-hidden
            />
          </button>
        </CollapsibleTrigger>

        <CollapsibleContent className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="mt-4 space-y-5 rounded-2xl border border-white/15 bg-black/20 p-5 md:p-6"
          >
            <p className="text-sm text-gray-300 leading-relaxed">
              This form emails {SITE_EMAIL}. We reply to confirm the order and send
              payment instructions. Fields marked * are required.
            </p>

            <Section title="Who this is for">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="graphicsClientName" className="text-gray-100">
                    Band or business name *
                  </Label>
                  <Input
                    id="graphicsClientName"
                    value={form.clientName}
                    onChange={(e) => update("clientName", e.target.value)}
                    className={fieldClass}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="graphicsContactName" className="text-gray-100">
                    Your name *
                  </Label>
                  <Input
                    id="graphicsContactName"
                    value={form.contactName}
                    onChange={(e) => update("contactName", e.target.value)}
                    className={fieldClass}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="graphicsEmail" className="text-gray-100">
                    Email *
                  </Label>
                  <Input
                    id="graphicsEmail"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) => update("email", e.target.value)}
                    className={fieldClass}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="graphicsPhone" className="text-gray-100">
                    Phone
                  </Label>
                  <Input
                    id="graphicsPhone"
                    type="tel"
                    autoComplete="tel"
                    value={form.phone}
                    onChange={(e) => update("phone", e.target.value)}
                    className={fieldClass}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="graphicsDeadline" className="text-gray-100">
                    Deadline
                  </Label>
                  <Input
                    id="graphicsDeadline"
                    value={form.deadline}
                    onChange={(e) => update("deadline", e.target.value)}
                    placeholder="Show date, print date, or ASAP"
                    className={fieldClass}
                  />
                </div>
              </div>
              <div className="space-y-2" id="graphicsClientType">
                <p className="text-sm font-medium text-gray-100">This order is for *</p>
                <div className="flex flex-col sm:flex-row gap-3">
                  {(["Band or artist", "Small business"] as const).map((option) => (
                    <label
                      key={option}
                      className="flex items-center gap-3 rounded-xl border border-white/10 bg-black/20 px-4 py-3 cursor-pointer hover:border-white/25"
                    >
                      <input
                        type="radio"
                        name="graphicsClientType"
                        checked={form.clientType === option}
                        onChange={() => update("clientType", option)}
                        className="accent-teal-500"
                      />
                      <span className="text-sm text-gray-200">{option}</span>
                    </label>
                  ))}
                </div>
              </div>
            </Section>

            <Section title="What to order">
              <div id="graphicsItems" className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {catalog.map((tier) => {
                  const checked = form.items.includes(tier.label);
                  return (
                    <label
                      key={tier.label}
                      className="flex items-start gap-3 rounded-xl border border-white/10 bg-black/20 px-4 py-3 cursor-pointer hover:border-white/25 transition-colors"
                    >
                      <Checkbox
                        checked={checked}
                        onCheckedChange={(value) => toggleItem(tier.label, value === true)}
                        className="mt-0.5 border-white/40 data-[state=checked]:bg-teal-600 data-[state=checked]:border-teal-600"
                      />
                      <span className="text-sm text-gray-200 leading-snug">
                        {tier.label}
                        <span className="block text-teal-300 font-semibold mt-1">
                          {tier.price}
                        </span>
                      </span>
                    </label>
                  );
                })}
              </div>
            </Section>

            <Section title="Files and copy">
              <div className="space-y-2">
                <Label htmlFor="graphicsAssets" className="text-gray-100">
                  Logo, photos, or files
                </Label>
                <Textarea
                  id="graphicsAssets"
                  rows={3}
                  value={form.assets}
                  onChange={(e) => update("assets", e.target.value)}
                  placeholder="Link to a logo, photos, or reference art. Google Drive or Dropbox works."
                  className={fieldClass}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="graphicsCopy" className="text-gray-100">
                  Copy or text to include
                </Label>
                <Textarea
                  id="graphicsCopy"
                  rows={4}
                  value={form.copy}
                  onChange={(e) => update("copy", e.target.value)}
                  placeholder="Show details, bio, services, contact info, or anything that should appear on the graphic."
                  className={fieldClass}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="graphicsDesign" className="text-gray-100">
                  Colors, style, and references
                </Label>
                <Textarea
                  id="graphicsDesign"
                  rows={3}
                  value={form.designNotes}
                  onChange={(e) => update("designNotes", e.target.value)}
                  placeholder="Colors, vibe, and designs you like or don't like."
                  className={fieldClass}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="graphicsNotes" className="text-gray-100">
                  Anything else
                </Label>
                <Textarea
                  id="graphicsNotes"
                  rows={3}
                  value={form.additionalNotes}
                  onChange={(e) => update("additionalNotes", e.target.value)}
                  className={fieldClass}
                />
              </div>
            </Section>

            <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between pt-1">
              <p className="text-sm text-gray-300">
                Emails {SITE_EMAIL}. We confirm the order before design starts.
              </p>
              <Button
                type="submit"
                disabled={submitting}
                className="rounded-full bg-[var(--accent-warm)] text-[var(--bg-base)] hover:bg-amber-400 font-semibold w-full sm:w-auto"
              >
                {submitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Sending…
                  </>
                ) : (
                  "Email this order"
                )}
              </Button>
            </div>
          </form>
        </CollapsibleContent>
      </Collapsible>
    </section>
  );
};

export default GraphicsOrderForm;
