import { AlertCircle, CheckCircle2 } from "lucide-react";
import type { RefObject } from "react";
import type { FormState } from "@/app/actions";

/** Message global (succès / erreur), annoncé aux lecteurs d'écran. */
export function FormStatus({ state, ref }: { state: FormState; ref?: RefObject<HTMLDivElement | null> }) {
  return (
    <div ref={ref} tabIndex={-1} aria-live="polite" role="status" className="outline-none">
      {state.status === "error" && (
        <div className="flex gap-3 border border-danger/40 bg-danger/5 px-5 py-4 text-[0.95rem]">
          <AlertCircle aria-hidden="true" className="mt-0.5 size-5 text-danger" strokeWidth={1.75} />
          <p>{state.message}</p>
        </div>
      )}
      {state.status === "success" && (
        <div className="flex gap-3 border border-success/40 bg-success/5 px-5 py-4 text-[0.95rem]">
          <CheckCircle2 aria-hidden="true" className="mt-0.5 size-5 text-success" strokeWidth={1.75} />
          <p>{state.message}</p>
        </div>
      )}
    </div>
  );
}
