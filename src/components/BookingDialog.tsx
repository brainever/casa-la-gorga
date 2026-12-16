import { useState } from "react";
import { ArrowLeft, ArrowRight, Check, Landmark, CreditCard } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { trpc } from "@/providers/trpc";
import type { Copy, Language } from "@/content";

type Props = { open: boolean; onOpenChange: (open: boolean) => void; copy: Copy; language: Language };

export function BookingDialog({ open, onOpenChange, copy: siteCopy, language }: Props) {
  const text = siteCopy.booking;
  const today = new Date().toISOString().slice(0, 10);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(2);
  const [requested, setRequested] = useState(false);
  const [step, setStep] = useState<"dates" | "details" | "success">("dates");
  const [paymentMethod, setPaymentMethod] = useState<"card" | "bank">("card");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [formError, setFormError] = useState("");
  const [confirmation, setConfirmation] = useState<{ kind: string; reference: string; bank?: { iban: string; accountHolder: string; amountCents: number } | null } | null>(null);
  const validDates = Boolean(checkIn && checkOut && checkIn >= today && checkOut > checkIn);
  const availability = trpc.booking.availability.useQuery({ checkIn, checkOut }, { enabled: requested && validDates, retry: false });
  const config = trpc.booking.config.useQuery();
  const create = trpc.booking.create.useMutation();

  const resetFlow = () => {
    setRequested(false); setStep("dates"); setFormError(""); setConfirmation(null); create.reset();
  };

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!fullName.trim() || !email.includes("@")) { setFormError(text.required); return; }
    setFormError("");
    try {
      const result = await create.mutateAsync({ checkIn, checkOut, guests, fullName, email, phone: phone || undefined, notes: notes || undefined, language, paymentMethod });
      if (result.checkoutUrl) { window.location.href = result.checkoutUrl; return; }
      setConfirmation(result);
      setStep("success");
    } catch (error) {
      setFormError(error instanceof Error && error.message.includes("Dates no longer") ? text.unavailable : text.error);
    }
  };

  return (
    <Dialog open={open} onOpenChange={(next) => { onOpenChange(next); if (!next) setTimeout(resetFlow, 250); }}>
      <DialogContent className="booking-dialog">
        {step !== "success" ? (
          <>
            <DialogHeader>
              <span className="section-label">{siteCopy.nav.book}</span>
              <DialogTitle>{text.title}</DialogTitle>
              <DialogDescription>{text.subtitle}</DialogDescription>
            </DialogHeader>

            {step === "dates" ? (
              <div className="booking-step">
                <div className="date-grid">
                  <label><span>{text.checkIn}</span><input type="date" min={today} value={checkIn} onChange={(e) => { setCheckIn(e.target.value); setRequested(false); }} required /></label>
                  <label><span>{text.checkOut}</span><input type="date" min={checkIn || today} value={checkOut} onChange={(e) => { setCheckOut(e.target.value); setRequested(false); }} required /></label>
                </div>
                <label className="guest-field"><span>{text.guests}</span><select value={guests} onChange={(e) => setGuests(Number(e.target.value))}>{[1, 2, 3, 4, 5, 6].map((value) => <option key={value} value={value}>{value} {value === 1 ? text.guest : text.guestPlural}</option>)}</select></label>
                {requested && availability.isLoading && <p className="availability-note">{text.processing}</p>}
                {requested && availability.data?.available && <p className="availability-note success"><Check size={17} />{text.available}</p>}
                {requested && (!validDates || availability.data?.available === false) && <p className="availability-note error">{text.unavailable}</p>}
                {requested && availability.isError && <p className="availability-note error">{text.error}</p>}
                {!requested || !availability.data?.available ? (
                  <button className="button button-primary button-full" type="button" disabled={!validDates || availability.isLoading} onClick={() => { setRequested(true); availability.refetch(); }}>{availability.isLoading ? text.processing : text.check}<ArrowRight size={18} /></button>
                ) : (
                  <button className="button button-primary button-full" type="button" onClick={() => setStep("details")}>{text.continue}<ArrowRight size={18} /></button>
                )}
              </div>
            ) : (
              <form className="booking-step" onSubmit={submit}>
                <button className="text-back" type="button" onClick={() => setStep("dates")}><ArrowLeft size={16} />{text.back}</button>
                <div className="stay-summary"><span>{checkIn} → {checkOut}</span><span>{guests} {guests === 1 ? text.guest : text.guestPlural}</span></div>
                <label><span>{text.name} *</span><input autoComplete="name" value={fullName} onChange={(e) => setFullName(e.target.value)} required /></label>
                <label><span>{text.email} *</span><input type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></label>
                <label><span>{text.phone}</span><input type="tel" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} /></label>
                <label><span>{text.notes}</span><textarea rows={2} value={notes} onChange={(e) => setNotes(e.target.value)} /></label>
                <fieldset className="payment-options"><legend>{text.payment}</legend>
                  <label className={paymentMethod === "card" ? "selected" : ""}><input type="radio" name="payment" checked={paymentMethod === "card"} onChange={() => setPaymentMethod("card")} /><CreditCard size={20} /><span><strong>{text.card}</strong><small>{text.cardNote}</small></span></label>
                  <label className={paymentMethod === "bank" ? "selected" : ""}><input type="radio" name="payment" checked={paymentMethod === "bank"} onChange={() => setPaymentMethod("bank")} /><Landmark size={20} /><span><strong>{text.bank}</strong><small>{text.bankNote}</small></span></label>
                </fieldset>
                {((paymentMethod === "card" && (!config.data?.pricingConfigured || !config.data?.stripeConfigured)) || (paymentMethod === "bank" && (!config.data?.pricingConfigured || !config.data?.bankConfigured))) && <p className="price-note">{text.pricePending}</p>}
                {formError && <p className="availability-note error" role="alert">{formError}</p>}
                <p className="booking-terms">{text.terms}</p>
                <button className="button button-primary button-full" type="submit" disabled={create.isPending}>{create.isPending ? text.processing : text.submit}<ArrowRight size={18} /></button>
              </form>
            )}
          </>
        ) : (
          <div className="booking-success">
            <span className="success-mark"><Check size={30} /></span>
            <DialogTitle>{text.successTitle}</DialogTitle>
            <DialogDescription>{confirmation?.kind === "bank" ? text.successBank : text.successPreview}</DialogDescription>
            <div className="confirmation-reference">Ref. <strong>{confirmation?.reference}</strong></div>
            {confirmation?.bank && <div className="bank-details"><span>{confirmation.bank.accountHolder}</span><strong>IBAN {confirmation.bank.iban}</strong><span>{new Intl.NumberFormat(language, { style: "currency", currency: "EUR" }).format(confirmation.bank.amountCents / 100)}</span></div>}
            <button className="button button-primary" type="button" onClick={() => onOpenChange(false)}>{text.close}</button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
