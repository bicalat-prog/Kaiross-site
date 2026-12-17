"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef, useState, startTransition, type FormEvent } from "react";
import { submitContact, type FormState } from "@/app/actions";
import { Button } from "@/components/ui/Button";
import { contactSchema, formDataToObject, toFieldErrors, type FieldErrors } from "@/lib/validation";
import { SpamTrap, TextArea, TextField, focusFirstInvalid } from "./Fields";
import { FormStatus } from "./FormStatus";
import { useFormTimer } from "./useFormTimer";

const initialState: FormState = { status: "idle" };

export function ContactForm() {
  const [state, formAction, pending] = useActionState(submitContact, initialState);
  const [clientErrors, setClientErrors] = useState<FieldErrors>({});
  const [enhanced, setEnhanced] = useState(false);
  const [elapsed, resetTimer] = useFormTimer();
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  const errors: FieldErrors = { ...(state.status === "error" ? state.fieldErrors : {}), ...clientErrors };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- amélioration progressive après hydratation
    setEnhanced(true);
  }, []);

  useEffect(() => {
    if (state.status === "success") {
      formRef.current?.reset();
      resetTimer();
    }
    if (state.status === "error" && state.fieldErrors && Object.keys(state.fieldErrors).length > 0) {
      requestAnimationFrame(() => focusFirstInvalid(formRef.current) || statusRef.current?.focus());
    } else if (state.status !== "idle") {
      statusRef.current?.focus();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- uniquement au changement d'état serveur
  }, [state]);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (pending) return;
    const data = new FormData(event.currentTarget);
    const result = contactSchema.safeParse(formDataToObject(data));
    if (!result.success) {
      const fieldErrors = toFieldErrors(result.error);
      setClientErrors(fieldErrors);
      requestAnimationFrame(() => focusFirstInvalid(formRef.current));
      return;
    }
    setClientErrors({});
    data.set("elapsed", String(elapsed()));
    startTransition(() => formAction(data));
  };

  return (
    <form ref={formRef} action={formAction} onSubmit={onSubmit} noValidate={enhanced} aria-label="Formulaire de contact" className="relative space-y-8">
      <SpamTrap />
      <div className="grid gap-8 sm:grid-cols-2">
        <TextField name="name" label="Nom" autoComplete="name" error={errors.name} />
        <TextField name="email" label="Adresse e-mail" type="email" autoComplete="email" error={errors.email} />
      </div>
      <TextArea name="message" label="Votre message" minLength={10} maxLength={3000} error={errors.message} />
      <p className="text-sm leading-relaxed text-mineral">
        Vos informations servent uniquement à vous répondre. Voir la{" "}
        <Link href="/confidentialite" className="text-paper underline underline-offset-4">
          politique de confidentialité
        </Link>
        .
      </p>
      <FormStatus state={state} ref={statusRef} />
      <Button type="submit" disabled={pending} aria-disabled={pending} arrow={!pending}>
        {pending ? "Envoi en cours…" : "Envoyer le message"}
      </Button>
    </form>
  );
}
