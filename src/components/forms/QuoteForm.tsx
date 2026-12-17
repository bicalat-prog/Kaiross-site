"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef, useState, startTransition, type FormEvent } from "react";
import { ArrowLeft } from "lucide-react";
import { submitQuote, type FormState } from "@/app/actions";
import { Button } from "@/components/ui/Button";
import { offers } from "@/config/offers";
import { budgets, projectTypes, quoteStepSchemas, sectors, timelines, toFieldErrors, formDataToObject, type FieldErrors } from "@/lib/validation";
import { ChoiceGroup, SelectField, SpamTrap, TextArea, TextField, focusFirstInvalid } from "./Fields";
import { FormStatus } from "./FormStatus";
import { useFormTimer } from "./useFormTimer";
import { cn } from "@/lib/cn";

const steps = [
  { title: "Votre projet", fields: ["projectType", "sector", "existingSite"] },
  { title: "Le cadre", fields: ["budget", "timeline", "description"] },
  { title: "Vos coordonnées", fields: ["name", "company", "email", "phone"] },
] as const;

const initialState: FormState = { status: "idle" };

/**
 * Formulaire de demande de devis en trois étapes.
 * - Sans JavaScript : toutes les étapes sont visibles, validation native,
 *   envoi classique vers l'action serveur (amélioration progressive).
 * - Avec JavaScript : une étape à la fois, validation à chaque étape,
 *   focus géré, saisie conservée en cas d'erreur, double envoi impossible.
 */
export function QuoteForm() {
  const [state, formAction, pending] = useActionState(submitQuote, initialState);
  const [step, setStep] = useState(0);
  const [enhanced, setEnhanced] = useState(false);
  const [clientErrors, setClientErrors] = useState<FieldErrors>({});
  const [offer, setOffer] = useState<(typeof offers)[number] | undefined>();
  const [elapsed, resetTimer] = useFormTimer();
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const stepHeadingRef = useRef<HTMLHeadingElement>(null);
  const [handledState, setHandledState] = useState(state);

  const serverErrors = state.status === "error" ? (state.fieldErrors ?? {}) : {};
  const errors: FieldErrors = { ...serverErrors, ...clientErrors };

  useEffect(() => {
    /* eslint-disable react-hooks/set-state-in-effect -- synchronisation avec l’URL et activation de l’amélioration progressive après hydratation */
    setEnhanced(true);
    const id = new URLSearchParams(window.location.search).get("offre");
    setOffer(offers.find((o) => o.id === id));
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  // Réaction au résultat serveur : étape fautive, focus, réinitialisation après succès
  if (state !== handledState) {
    setHandledState(state);
    if (state.status === "error" && state.fieldErrors) {
      const firstStep = steps.findIndex((s) => s.fields.some((f) => state.fieldErrors?.[f]));
      if (firstStep >= 0) setStep(firstStep);
    }
  }

  useEffect(() => {
    if (state.status === "success") {
      formRef.current?.reset();
      resetTimer();
    }
    // Erreurs de champs renvoyées par le serveur : focus sur le premier champ à corriger
    // (après l’affichage de l’étape concernée) ; sinon sur le message global.
    if (state.status === "error" && state.fieldErrors && Object.keys(state.fieldErrors).length > 0) {
      requestAnimationFrame(() => focusFirstInvalid(formRef.current) || statusRef.current?.focus());
    } else if (state.status !== "idle") {
      statusRef.current?.focus();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- uniquement au changement d'état serveur
  }, [state]);

  const validateStep = (index: number) => {
    if (!formRef.current) return true;
    const values = formDataToObject(new FormData(formRef.current));
    const result = quoteStepSchemas[index].safeParse(values);
    const stepFields = steps[index].fields as readonly string[];
    const next = Object.fromEntries(Object.entries(clientErrors).filter(([k]) => !stepFields.includes(k)));
    if (result.success) {
      setClientErrors(next);
      return true;
    }
    const fieldErrors = toFieldErrors(result.error);
    setClientErrors({ ...next, ...fieldErrors });
    // Après rendu des messages : premier champ invalide dans l’ordre d’affichage
    requestAnimationFrame(() => focusFirstInvalid(formRef.current));
    return false;
  };

  const goTo = (index: number) => {
    setStep(index);
    requestAnimationFrame(() => {
      stepHeadingRef.current?.focus({ preventScroll: true });
      formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  const onNext = () => {
    if (validateStep(step)) goTo(step + 1);
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (pending) return;
    for (let i = 0; i < steps.length; i++) {
      if (!validateStep(i)) {
        goTo(i);
        return;
      }
    }
    const data = new FormData(event.currentTarget);
    data.set("elapsed", String(elapsed()));
    // Envoi manuel : contrairement à action={…}, la saisie n'est pas effacée si l'envoi échoue.
    startTransition(() => formAction(data));
  };

  if (state.status === "success") {
    return (
      <div className="border-t border-line pt-10">
        <FormStatus state={state} ref={statusRef} />
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Button variant="secondary" onClick={() => window.location.reload()}>
            Envoyer une autre demande
          </Button>
          <Link href="/realisations" className="inline-flex min-h-12 items-center px-2 text-mineral hover:text-paper">
            Découvrir nos concepts en attendant
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      action={formAction}
      onSubmit={onSubmit}
      noValidate={enhanced}
      aria-labelledby="quote-form-title"
      className="relative scroll-mt-28"
    >
      <h2 id="quote-form-title" className="sr-only">
        Formulaire de demande de devis
      </h2>
      <SpamTrap />
      {offer && <input type="hidden" name="offer" value={offer.id} />}

      {/* Progression */}
      {enhanced && (
        <ol className="mb-12 grid grid-cols-3 gap-2" aria-label="Étapes du formulaire">
          {steps.map((s, i) => (
            <li key={s.title} aria-current={i === step ? "step" : undefined}>
              <span className={cn("block h-0.5 transition-colors duration-(--duration-base)", i <= step ? "bg-electric" : "bg-line-strong")} />
              <span className={cn("eyebrow mt-3 block", i === step ? "text-paper" : "text-mineral")}>
                <span className="tabular">0{i + 1}</span>
                <span className="hidden sm:inline"> — {s.title}</span>
              </span>
            </li>
          ))}
        </ol>
      )}

      {offer && (
        <p className="mb-10 border-l-2 border-electric pl-4 text-mineral">
          Offre consultée : <span className="text-paper">{offer.name}</span>, à partir de {offer.priceFrom.toLocaleString("fr-FR")} €.
        </p>
      )}

      <div className="space-y-16">
        {steps.map((s, i) => (
          <section key={s.title} hidden={enhanced && i !== step} aria-labelledby={`step-${i}-title`} className="space-y-8">
            <h3
              id={`step-${i}-title`}
              ref={i === step ? stepHeadingRef : undefined}
              tabIndex={-1}
              className="text-h3 outline-none"
            >
              <span className="sr-only">
                Étape {i + 1} sur {steps.length} :{" "}
              </span>
              {s.title}
            </h3>

            {i === 0 && (
              <>
                <ChoiceGroup name="projectType" legend="Type de projet" options={projectTypes} error={errors.projectType} />
                <SelectField name="sector" label="Secteur d’activité" options={sectors} error={errors.sector} />
                <TextField
                  name="existingSite"
                  label="Site internet existant"
                  optional
                  placeholder="www.votre-site.fr"
                  inputMode="url"
                  autoComplete="url"
                  error={errors.existingSite}
                />
              </>
            )}

            {i === 1 && (
              <>
                <ChoiceGroup name="budget" legend="Budget approximatif" options={budgets} error={errors.budget} />
                <SelectField name="timeline" label="Délai souhaité" options={timelines} error={errors.timeline} />
                <TextArea
                  name="description"
                  label="Description du projet"
                  hint="Votre activité, vos objectifs, les fonctionnalités souhaitées, des sites que vous aimez…"
                  minLength={20}
                  maxLength={3000}
                  error={errors.description}
                />
              </>
            )}

            {i === 2 && (
              <>
                <div className="grid gap-8 sm:grid-cols-2">
                  <TextField name="name" label="Nom" autoComplete="name" error={errors.name} />
                  <TextField name="company" label="Entreprise" autoComplete="organization" error={errors.company} />
                  <TextField name="email" label="Adresse e-mail" type="email" autoComplete="email" error={errors.email} />
                  <TextField name="phone" label="Téléphone" type="tel" optional autoComplete="tel" error={errors.phone} />
                </div>
                <p className="text-sm leading-relaxed text-mineral">
                  Vos informations servent uniquement à répondre à votre demande et ne sont jamais revendues. Pour en savoir plus
                  et exercer vos droits, consultez notre{" "}
                  <Link href="/confidentialite" className="text-paper underline underline-offset-4">
                    politique de confidentialité
                  </Link>
                  . Aucun compte à créer.
                </p>
              </>
            )}
          </section>
        ))}
      </div>

      <div className="mt-12 space-y-6">
        <FormStatus state={state} ref={statusRef} />
        <div className="flex flex-col-reverse gap-3 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
          {enhanced && step > 0 ? (
            <Button variant="ghost" onClick={() => goTo(step - 1)} className="justify-start">
              <ArrowLeft aria-hidden="true" className="size-4" strokeWidth={1.75} /> Étape précédente
            </Button>
          ) : (
            <span />
          )}
          {enhanced && step < steps.length - 1 ? (
            <Button onClick={onNext} arrow>
              Continuer
            </Button>
          ) : (
            <Button type="submit" disabled={pending} aria-disabled={pending} arrow={!pending}>
              {pending ? "Envoi en cours…" : "Envoyer ma demande"}
            </Button>
          )}
        </div>
      </div>
    </form>
  );
}
