"use client";

import { useEffect, useState } from "react";

/** Horodatage d'affichage du formulaire (0 tant que JS n'a pas pris la main). */
export function useFormStart() {
  const [startedAt, setStartedAt] = useState(0);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- valeur impure lue une seule fois après le montage
    setStartedAt(Date.now());
  }, []);
  return [startedAt, () => setStartedAt(Date.now())] as const;
}
