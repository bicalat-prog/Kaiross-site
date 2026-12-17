"use client";

import { useCallback, useEffect, useRef } from "react";

/**
 * Mesure le temps passé sur le formulaire avec l'horloge monotone du
 * navigateur (performance.now) : une horloge système déréglée sur le
 * téléphone ne peut donc pas fausser le contrôle anti-robots.
 * Renvoie une fonction qui donne la durée écoulée (ms) et une fonction
 * de remise à zéro.
 */
export function useFormTimer() {
  const start = useRef<number | null>(null);
  useEffect(() => {
    start.current = performance.now();
  }, []);
  const elapsed = useCallback(() => (start.current === null ? 0 : Math.round(performance.now() - start.current)), []);
  const reset = useCallback(() => {
    start.current = performance.now();
  }, []);
  return [elapsed, reset] as const;
}
