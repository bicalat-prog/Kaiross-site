import type { CSSProperties, ReactNode } from "react";
import type { Project } from "@/content/projects";

/**
 * Maquettes de démonstration composées en HTML/CSS (aucune image) :
 * nettes à toutes les résolutions, très légères et faciles à faire évoluer.
 * Les tailles sont exprimées en unités de conteneur (cqw) pour que chaque
 * composition garde ses proportions quelle que soit la largeur.
 * Purement décoratif : la description textuelle est portée par la légende.
 */

const cq = (n: number) => `${n}cqw`;

function Frame({ project, children }: { project: Project; children: ReactNode }) {
  const { bg, fg } = project.palette;
  return (
    <div
      aria-hidden="true"
      className="@container relative aspect-[16/11] w-full overflow-hidden select-none"
      style={{ backgroundColor: bg, color: fg }}
    >
      <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between" style={{ padding: `${cq(3)} ${cq(4)}`, fontSize: cq(1.7) }}>
        <span style={{ fontWeight: 600, letterSpacing: "0.12em" }}>{project.name.toUpperCase()}</span>
        <span className="flex" style={{ gap: cq(2.6), opacity: 0.7 }}>
          <span>Accueil</span>
          <span>Projets</span>
          <span>Contact</span>
        </span>
      </div>
      {children}
    </div>
  );
}

function Architecture({ p }: { p: Project }) {
  const grid: CSSProperties = {
    backgroundImage: `linear-gradient(${p.palette.fg}14 1px, transparent 1px), linear-gradient(90deg, ${p.palette.fg}14 1px, transparent 1px)`,
    backgroundSize: `${cq(5)} ${cq(5)}`,
  };
  return (
    <Frame project={p}>
      <div className="absolute inset-0" style={grid} />
      <div className="absolute" style={{ left: cq(4), top: cq(13), fontSize: cq(7.4), lineHeight: 0.92, letterSpacing: "-0.04em", fontWeight: 500 }}>
        Construire
        <br />
        le vide.
      </div>
      <div className="absolute font-mono" style={{ left: cq(4), bottom: cq(4), fontSize: cq(1.5), opacity: 0.7 }}>
        COUPE A — A′ / 1:200
      </div>
      {/* Coupe de bâtiment stylisée */}
      <div className="absolute" style={{ right: cq(6), bottom: cq(8), width: cq(40), height: cq(40) }}>
        <div className="absolute inset-x-0 bottom-0" style={{ height: cq(0.4), background: p.palette.fg }} />
        <div className="absolute bottom-0" style={{ left: 0, width: cq(16), height: cq(28), border: `${cq(0.35)} solid ${p.palette.fg}` }} />
        <div className="absolute bottom-0" style={{ left: cq(16), width: cq(24), height: cq(18), border: `${cq(0.35)} solid ${p.palette.fg}`, borderLeft: 0 }} />
        <div className="absolute" style={{ left: cq(16), bottom: cq(18), width: cq(24), height: cq(0.6), background: p.palette.accent }} />
        <div className="absolute" style={{ left: cq(3), bottom: cq(6), width: cq(10), height: cq(14), background: `${p.palette.fg}22` }} />
        <div className="absolute font-mono" style={{ left: cq(16), top: cq(-1), fontSize: cq(1.4), color: p.palette.accent }}>
          ↔ 12.40
        </div>
      </div>
    </Frame>
  );
}

function Restaurant({ p }: { p: Project }) {
  const items = [
    ["Poireaux brûlés, noisette", "14"],
    ["Bœuf maturé, braise de sarments", "32"],
    ["Poire rôtie, crème fumée", "11"],
  ];
  return (
    <Frame project={p}>
      <div
        className="absolute"
        style={{ left: cq(3), top: cq(9), fontSize: cq(19), lineHeight: 0.9, letterSpacing: "-0.05em", fontWeight: 600, color: p.palette.accent, fontStyle: "italic" }}
      >
        Braise
      </div>
      <div className="absolute" style={{ left: cq(4), right: cq(36), bottom: cq(6), fontSize: cq(1.75) }}>
        <div className="font-mono" style={{ fontSize: cq(1.4), opacity: 0.6, marginBottom: cq(1.5) }}>
          MENU DU SOIR
        </div>
        {items.map(([dish, price]) => (
          <div key={dish} className="flex items-baseline" style={{ gap: cq(1), padding: `${cq(1)} 0`, borderTop: `1px solid ${p.palette.fg}26` }}>
            <span>{dish}</span>
            <span className="flex-1" style={{ borderBottom: `1px dotted ${p.palette.fg}55` }} />
            <span>{price}</span>
          </div>
        ))}
      </div>
      <div
        className="absolute flex items-center justify-center rounded-full text-center"
        style={{ right: cq(7), bottom: cq(8), width: cq(20), height: cq(20), background: p.palette.accent, color: p.palette.bg, fontSize: cq(2), fontWeight: 600 }}
      >
        Réserver
        <br />
        une table
      </div>
    </Frame>
  );
}

function Automobile({ p }: { p: Project }) {
  const specs = [
    ["Diagnostic complet", "1 h 30"],
    ["Préparation esthétique", "2 j"],
    ["Révision constructeur", "½ j"],
  ];
  return (
    <Frame project={p}>
      {/* Bande coupée sous la barre de navigation pour ne pas masquer ses liens */}
      <div className="absolute inset-x-0 bottom-0 overflow-hidden" style={{ top: cq(8) }}>
        <div className="absolute" style={{ right: cq(-8), top: cq(-18), width: cq(30), height: cq(90), background: p.palette.accent, transform: "rotate(28deg)" }} />
      </div>
      <div
        className="absolute"
        style={{ left: cq(4), top: cq(12), fontSize: cq(17), lineHeight: 0.85, fontWeight: 800, letterSpacing: "-0.03em", color: "transparent", WebkitTextStroke: `${cq(0.18)} ${p.palette.fg}` }}
      >
        LUMEN
      </div>
      <div className="absolute" style={{ left: cq(4), top: cq(30), fontSize: cq(3), fontWeight: 500 }}>
        La précision, à chaque intervention.
      </div>
      <div className="absolute font-mono" style={{ left: cq(4), bottom: cq(5), width: cq(46), fontSize: cq(1.6) }}>
        {specs.map(([label, value]) => (
          <div key={label} className="flex justify-between" style={{ padding: `${cq(1.1)} 0`, borderTop: `1px solid ${p.palette.fg}2e` }}>
            <span style={{ opacity: 0.7 }}>{label}</span>
            <span style={{ color: p.palette.accent }}>{value}</span>
          </div>
        ))}
      </div>
    </Frame>
  );
}

function Beauty({ p }: { p: Project }) {
  const soins = [
    ["Soin éclat", "60 min"],
    ["Rituel du dos", "45 min"],
    ["Massage relaxant", "75 min"],
  ];
  return (
    <Frame project={p}>
      <div
        className="absolute"
        style={{ right: cq(8), bottom: 0, width: cq(32), height: cq(52), borderRadius: `${cq(16)} ${cq(16)} 0 0`, background: `${p.palette.accent}40` }}
      />
      <div
        className="absolute rounded-full"
        style={{ right: cq(16), bottom: cq(24), width: cq(16), height: cq(16), background: p.palette.accent, opacity: 0.85 }}
      />
      <div className="absolute" style={{ left: cq(5), top: cq(14), fontSize: cq(8), lineHeight: 1, fontStyle: "italic", letterSpacing: "-0.03em" }}>
        Prendre
        <br />
        le temps.
      </div>
      <div className="absolute" style={{ left: cq(5), bottom: cq(6), width: cq(40), fontSize: cq(1.8) }}>
        {soins.map(([s, d]) => (
          <div key={s} className="flex justify-between" style={{ padding: `${cq(1)} 0`, borderTop: `1px solid ${p.palette.fg}22` }}>
            <span>{s}</span>
            <span style={{ opacity: 0.6 }}>{d}</span>
          </div>
        ))}
      </div>
    </Frame>
  );
}

function Craft({ p }: { p: Project }) {
  const grain: CSSProperties = {
    backgroundImage: `repeating-radial-gradient(ellipse at 120% 50%, transparent 0, transparent ${cq(1.6)}, ${p.palette.accent}30 ${cq(1.6)}, ${p.palette.accent}30 ${cq(1.8)})`,
  };
  return (
    <Frame project={p}>
      <div className="absolute inset-y-0 right-0" style={{ width: cq(48), ...grain }} />
      <div className="absolute" style={{ left: cq(5), top: cq(14), fontSize: cq(7), lineHeight: 0.98, letterSpacing: "-0.035em", fontWeight: 500 }}>
        Fait main,
        <br />
        posé juste.
      </div>
      <div className="absolute flex" style={{ left: cq(5), bottom: cq(6), gap: cq(4), fontSize: cq(1.7) }}>
        {["Esquisse", "Atelier", "Pose"].map((step, i) => (
          <div key={step} style={{ borderTop: `${cq(0.35)} solid ${i === 1 ? p.palette.accent : p.palette.fg}`, paddingTop: cq(1.2), width: cq(11) }}>
            <div className="font-mono" style={{ opacity: 0.6, fontSize: cq(1.4) }}>
              0{i + 1}
            </div>
            {step}
          </div>
        ))}
      </div>
      <div
        className="absolute font-mono"
        style={{ right: cq(5), bottom: cq(6), background: p.palette.fg, color: p.palette.bg, padding: `${cq(1.4)} ${cq(2.4)}`, fontSize: cq(1.6) }}
      >
        Demander un devis →
      </div>
    </Frame>
  );
}

function Ecommerce({ p }: { p: Project }) {
  const products = [
    { name: "Vase Galet", price: "68 €", shape: `${cq(5)} ${cq(5)} ${cq(2)} ${cq(2)}`, h: 15, tone: `${p.palette.accent}` },
    { name: "Bol Sillage", price: "34 €", shape: `${cq(1)} ${cq(1)} ${cq(8)} ${cq(8)}`, h: 8, tone: `${p.palette.fg}cc` },
    { name: "Pichet Argile", price: "52 €", shape: `${cq(3)} ${cq(3)} ${cq(3)} ${cq(3)}`, h: 13, tone: "#b98e6a" },
  ];
  return (
    <Frame project={p}>
      <div className="absolute font-mono" style={{ right: cq(4), top: cq(8), fontSize: cq(1.7), background: p.palette.fg, color: p.palette.bg, padding: `${cq(0.6)} ${cq(1.4)}` }}>
        Panier (2)
      </div>
      <div className="absolute" style={{ left: cq(4), top: cq(11), fontSize: cq(4.2), letterSpacing: "-0.03em", fontWeight: 500 }}>
        Céramiques façonnées à la main
      </div>
      <div className="absolute grid grid-cols-3" style={{ left: cq(4), right: cq(4), bottom: cq(4), gap: cq(2.5) }}>
        {products.map((prod) => (
          <div key={prod.name} style={{ fontSize: cq(1.7) }}>
            <div className="relative flex items-end justify-center" style={{ height: cq(22), background: `${p.palette.fg}0d` }}>
              <div style={{ width: cq(9), height: cq(prod.h), borderRadius: prod.shape, background: prod.tone, marginBottom: cq(3) }} />
            </div>
            <div className="flex justify-between" style={{ marginTop: cq(1.2) }}>
              <span>{prod.name}</span>
              <span style={{ opacity: 0.65 }}>{prod.price}</span>
            </div>
          </div>
        ))}
      </div>
    </Frame>
  );
}

export function ProjectVisual({ project }: { project: Project }) {
  switch (project.kind) {
    case "architecture":
      return <Architecture p={project} />;
    case "restaurant":
      return <Restaurant p={project} />;
    case "automobile":
      return <Automobile p={project} />;
    case "beauty":
      return <Beauty p={project} />;
    case "craft":
      return <Craft p={project} />;
    case "ecommerce":
      return <Ecommerce p={project} />;
  }
}
