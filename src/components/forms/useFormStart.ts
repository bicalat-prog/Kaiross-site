"use client";

import { useEffect, useState } from "react";

/**
 * Mesure du temps passé sur le formulaire (anti-robots).
 * Horloge monotone du navigateur (performance.now) : la durée ne dépend ni de
 * l'heure système du visiteur ni de son décalage avec le serveur. Seule la
 * durée est transmise ; le serveur ne compare jamais deux horloges différentes.
 */
export function useFormStart() {
  const [startedAt, setStartedAt] = useState(0);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- valeur impure lue une seule fois après le montage
    setStartedAt(performance.now());
  }, []);
  const reset = () => setStartedAt(performance.now());
  /** Ajoute la durée de remplissage (en ms) aux données envoyées. */
  const stamp = (data: FormData) => {
    if (startedAt > 0) data.set("fillMs", String(Math.round(performance.now() - startedAt)));
  };
  return [stamp, reset] as const;
}
