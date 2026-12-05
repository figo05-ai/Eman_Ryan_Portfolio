import type { VisualVariant } from "@/lib/content/schema";
import { cn } from "@/lib/utils";

const tones: Record<VisualVariant, string> = {
  migration: "bg-iris-soft",
  edge: "bg-powder",
  containers: "bg-powder",
  api: "bg-powder",
  pipeline: "bg-iris-soft",
  terraform: "bg-iris-soft",
  app: "bg-powder",
  monitoring: "bg-iris-soft",
};

function MigrationArt() {
  return (
    <>
      <circle cx="520" cy="84" r="118" fill="var(--color-surface)" opacity="0.45" />
      <rect x="72" y="126" width="170" height="168" rx="28" fill="var(--color-surface)" stroke="var(--color-iris)" strokeWidth="1.5" />
      <rect x="96" y="154" width="122" height="34" rx="12" fill="var(--color-iris-soft)" />
      <rect x="96" y="198" width="90" height="28" rx="10" fill="var(--color-powder)" />
      <rect x="96" y="236" width="108" height="28" rx="10" fill="var(--color-powder)" />
      <text x="124" y="70" fill="var(--color-slate)" fontSize="12" fontFamily="var(--font-mono)">aws</text>
      <path d="M252 208 C 300 208, 300 208, 348 208" stroke="var(--color-brand)" strokeWidth="1.5" strokeDasharray="5 6" fill="none" />
      <circle cx="300" cy="208" r="4" fill="var(--color-coral)" />
      <rect x="360" y="110" width="208" height="196" rx="30" fill="var(--color-surface)" stroke="var(--color-brand)" strokeWidth="1.5" />
      <rect x="386" y="142" width="76" height="54" rx="14" fill="var(--color-iris-soft)" stroke="var(--color-iris)" strokeWidth="1.2" />
      <rect x="474" y="142" width="68" height="54" rx="14" fill="var(--color-powder)" stroke="var(--color-brand)" strokeWidth="1.2" />
      <rect x="386" y="210" width="156" height="18" rx="9" fill="var(--color-powder)" />
      <rect x="386" y="238" width="120" height="18" rx="9" fill="var(--color-powder)" />
      <path d="M386 280 H542" stroke="var(--color-mist)" />
      <path d="M404 296 C 450 296, 472 313, 504 313" stroke="var(--color-brand)" strokeWidth="1.5" fill="none" />
      <circle cx="504" cy="313" r="4" fill="var(--color-coral)" />
      <text x="390" y="92" fill="var(--color-slate)" fontSize="12" fontFamily="var(--font-mono)">contabo</text>
    </>
  );
}

function EdgeArt() {
  return (
    <>
      <circle cx="164" cy="210" r="132" fill="var(--color-surface)" opacity="0.55" />
      <circle cx="164" cy="210" r="88" fill="none" stroke="var(--color-brand)" strokeWidth="1.2" />
      <path d="M76 210 H252 M164 122 C 214 160, 214 260, 164 298 C 114 260, 114 160, 164 122Z" fill="none" stroke="var(--color-iris)" strokeWidth="1.2" />
      <path d="M252 210 C 300 210, 314 210, 362 210" stroke="var(--color-brand)" strokeWidth="1.5" fill="none" />
      <circle cx="310" cy="210" r="4" fill="var(--color-coral)" />
      <path d="M398 150 H558 L538 268 H418 Z" fill="var(--color-surface)" stroke="var(--color-brand)" strokeWidth="1.5" />
      <path d="M424 180 H532" stroke="var(--color-iris)" strokeWidth="1.2" strokeDasharray="4 5" />
      <path d="M424 204 H532" stroke="var(--color-iris)" strokeWidth="1.2" strokeDasharray="4 5" />
      <path d="M424 228 H500" stroke="var(--color-iris)" strokeWidth="1.2" strokeDasharray="4 5" />
      <rect x="420" y="300" width="126" height="46" rx="14" fill="var(--color-powder)" stroke="var(--color-brand)" strokeWidth="1.2" />
      <path d="M448 322 L462 336 L488 308" stroke="var(--color-iris)" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="558" cy="120" r="24" fill="var(--color-iris-soft)" />
      <path d="M548 120 H568 M558 110 V130" stroke="var(--color-iris)" strokeWidth="1.2" />
    </>
  );
}

function ContainersArt() {
  return (
    <>
      <rect x="94" y="84" width="452" height="252" rx="30" fill="var(--color-surface)" opacity="0.55" />
      <rect x="176" y="108" width="288" height="44" rx="14" fill="var(--color-powder)" stroke="var(--color-brand)" strokeWidth="1.2" />
      <text x="236" y="136" fill="var(--color-slate)" fontSize="12" fontFamily="var(--font-mono)">nginx</text>
      <path d="M320 152 V190" stroke="var(--color-brand)" strokeWidth="1.5" />
      <circle cx="320" cy="190" r="4" fill="var(--color-coral)" />
      <rect x="190" y="202" width="260" height="42" rx="14" fill="var(--color-iris-soft)" stroke="var(--color-iris)" strokeWidth="1.2" />
      <rect x="204" y="252" width="232" height="42" rx="14" fill="var(--color-surface)" stroke="var(--color-brand)" strokeWidth="1.2" />
      <path d="M320 294 V326" stroke="var(--color-brand)" strokeWidth="1.5" />
      <path d="M270 326 C 270 350, 370 350, 370 326" fill="none" stroke="var(--color-brand)" strokeWidth="1.5" />
      <ellipse cx="320" cy="342" rx="66" ry="22" fill="var(--color-powder)" stroke="var(--color-brand)" strokeWidth="1.2" />
      <path d="M254 342 V368 C 254 380, 386 380, 386 368 V342" fill="var(--color-powder)" stroke="var(--color-brand)" strokeWidth="1.2" />
      <circle cx="438" cy="122" r="18" fill="var(--color-iris-soft)" />
      <circle cx="438" cy="122" r="5" fill="var(--color-coral)" />
    </>
  );
}

function ApiArt() {
  return (
    <>
      <circle cx="320" cy="210" r="158" fill="var(--color-surface)" opacity="0.45" />
      <circle cx="320" cy="210" r="104" fill="none" stroke="var(--color-brand)" strokeWidth="1.2" strokeDasharray="4 7" />
      <circle cx="320" cy="210" r="64" fill="var(--color-iris-soft)" stroke="var(--color-iris)" strokeWidth="1.5" />
      <rect x="292" y="190" width="56" height="44" rx="12" fill="var(--color-surface)" stroke="var(--color-brand)" strokeWidth="1.5" />
      <path d="M304 190 V180 C 304 162, 336 162, 336 180 V190" fill="none" stroke="var(--color-brand)" strokeWidth="1.5" />
      <circle cx="320" cy="212" r="4" fill="var(--color-coral)" />
      <path d="M108 210 H180 M460 210 H540" stroke="var(--color-brand)" strokeWidth="1.5" strokeDasharray="5 6" />
      <circle cx="108" cy="210" r="5" fill="var(--color-coral)" />
      <circle cx="540" cy="210" r="5" fill="var(--color-iris)" />
      <rect x="80" y="286" width="110" height="42" rx="12" fill="var(--color-surface)" stroke="var(--color-mist)" strokeWidth="1.2" />
      <rect x="452" y="88" width="110" height="42" rx="12" fill="var(--color-surface)" stroke="var(--color-mist)" strokeWidth="1.2" />
      <path d="M452 109 H562" stroke="var(--color-mist)" />
      <path d="M470 109 H544" stroke="var(--color-brand)" strokeWidth="1.5" strokeDasharray="3 4" />
      <path d="M80 307 H190" stroke="var(--color-mist)" />
      <path d="M98 307 H172" stroke="var(--color-iris)" strokeWidth="1.5" strokeDasharray="3 4" />
    </>
  );
}

function PipelineArt() {
  return (
    <>
      <rect x="92" y="104" width="456" height="212" rx="30" fill="var(--color-surface)" opacity="0.5" />
      <path d="M150 220 H490" stroke="var(--color-brand)" strokeWidth="1.5" />
      {[150, 250, 350, 450].map((x, index) => (
        <g key={x}>
          <circle cx={x} cy="220" r="26" fill={index === 3 ? "var(--color-iris-soft)" : "var(--color-surface)"} stroke={index === 3 ? "var(--color-iris)" : "var(--color-brand)"} strokeWidth="1.5" />
          <circle cx={x} cy="220" r="6" fill={index === 3 ? "var(--color-coral)" : "var(--color-brand)"} />
          <text x={x} y="270" textAnchor="middle" fill="var(--color-slate)" fontSize="11" fontFamily="var(--font-mono)">
            {["push", "test", "build", "deploy"][index]}
          </text>
        </g>
      ))}
      <path d="M250 194 C 250 150, 350 150, 350 194" fill="none" stroke="var(--color-iris)" strokeWidth="1.2" strokeDasharray="4 5" />
      <circle cx="300" cy="162" r="4" fill="var(--color-coral)" />
      <path d="M420 300 H500" stroke="var(--color-mist)" />
      <path d="M420 318 H470" stroke="var(--color-mist)" />
    </>
  );
}

function TerraformArt() {
  return (
    <>
      <rect x="96" y="88" width="210" height="244" rx="26" fill="var(--color-surface)" opacity="0.6" />
      {[0, 1, 2].map((row) =>
        [0, 1].map((column) => (
          <g key={`${row}-${column}`}>
            <rect
              x={124 + column * 74}
              y={120 + row * 62}
              width="54"
              height="42"
              rx="10"
              fill={row === 1 && column === 1 ? "var(--color-iris-soft)" : "var(--color-powder)"}
              stroke={row === 1 && column === 1 ? "var(--color-iris)" : "var(--color-mist)"}
              strokeWidth="1.2"
            />
            <path d={`M${151 + column * 74} ${162 + row * 62} V${182 + row * 62}`} stroke="var(--color-mist)" />
          </g>
        )),
      )}
      <path d="M320 210 H398" stroke="var(--color-brand)" strokeWidth="1.5" strokeDasharray="5 6" />
      <circle cx="358" cy="210" r="4" fill="var(--color-coral)" />
      <rect x="414" y="118" width="154" height="184" rx="26" fill="var(--color-surface)" stroke="var(--color-brand)" strokeWidth="1.5" />
      <path d="M446 154 H536" stroke="var(--color-brand)" strokeWidth="1.5" />
      <path d="M446 180 H516" stroke="var(--color-mist)" />
      <path d="M446 204 H536" stroke="var(--color-mist)" />
      <path d="M446 228 H500" stroke="var(--color-mist)" />
      <rect x="446" y="256" width="86" height="24" rx="8" fill="var(--color-iris-soft)" />
      <circle cx="536" cy="134" r="4" fill="var(--color-coral)" />
    </>
  );
}

function AppArt() {
  return (
    <>
      <rect x="100" y="92" width="440" height="236" rx="28" fill="var(--color-surface)" opacity="0.55" />
      <rect x="132" y="126" width="200" height="136" rx="18" fill="var(--color-iris-soft)" stroke="var(--color-iris)" strokeWidth="1.2" />
      <rect x="152" y="150" width="160" height="12" rx="6" fill="var(--color-surface)" />
      <rect x="152" y="174" width="124" height="10" rx="5" fill="var(--color-surface)" />
      <rect x="152" y="196" width="144" height="10" rx="5" fill="var(--color-surface)" />
      <rect x="152" y="218" width="92" height="20" rx="10" fill="var(--color-brand)" />
      <path d="M332 194 H382" stroke="var(--color-brand)" strokeWidth="1.5" />
      <circle cx="358" cy="194" r="4" fill="var(--color-coral)" />
      <rect x="396" y="126" width="112" height="64" rx="16" fill="var(--color-surface)" stroke="var(--color-brand)" strokeWidth="1.2" />
      <rect x="396" y="206" width="112" height="56" rx="16" fill="var(--color-powder)" stroke="var(--color-brand)" strokeWidth="1.2" />
      <path d="M420 158 H484" stroke="var(--color-mist)" />
      <path d="M420 232 H472" stroke="var(--color-mist)" />
      <circle cx="474" cy="158" r="3" fill="var(--color-coral)" />
      <circle cx="484" cy="232" r="3" fill="var(--color-coral)" />
    </>
  );
}

function MonitoringArt() {
  return (
    <>
      <rect x="94" y="88" width="452" height="244" rx="30" fill="var(--color-surface)" opacity="0.55" />
      <path d="M132 278 H506" stroke="var(--color-mist)" />
      <path d="M132 234 H506" stroke="var(--color-mist)" strokeDasharray="3 6" />
      <path d="M132 190 H506" stroke="var(--color-mist)" strokeDasharray="3 6" />
      <path d="M132 146 H506" stroke="var(--color-mist)" strokeDasharray="3 6" />
      <path d="M132 278 L190 254 L248 262 L306 206 L364 220 L422 168 L506 186" fill="none" stroke="var(--color-brand)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="306" cy="206" r="5" fill="var(--color-coral)" />
      <circle cx="422" cy="168" r="5" fill="var(--color-coral)" />
      <circle cx="422" cy="168" r="14" fill="none" stroke="var(--color-coral)" opacity="0.35" />
      <rect x="132" y="308" width="100" height="8" rx="4" fill="var(--color-mist)" />
      <rect x="248" y="308" width="70" height="8" rx="4" fill="var(--color-mist)" />
      <rect x="334" y="308" width="126" height="8" rx="4" fill="var(--color-mist)" />
    </>
  );
}

const art: Record<VisualVariant, () => React.JSX.Element> = {
  migration: MigrationArt,
  edge: EdgeArt,
  containers: ContainersArt,
  api: ApiArt,
  pipeline: PipelineArt,
  terraform: TerraformArt,
  app: AppArt,
  monitoring: MonitoringArt,
};

export function ProjectVisual({
  variant,
  className,
}: {
  variant: VisualVariant;
  className?: string;
}) {
  const Art = art[variant];

  return (
    <div
      className={cn(
        "dot-grid relative overflow-hidden rounded-[20px] border border-white/70",
        tones[variant],
        className,
      )}
      aria-hidden="true"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_20%,rgba(255,255,255,0.75),transparent_42%)]" />
      <svg
        viewBox="0 0 640 420"
        className="relative h-full w-full"
        preserveAspectRatio="xMidYMid slice"
        focusable="false"
      >
        <Art />
      </svg>
      <div className="absolute inset-0 rounded-[20px] ring-1 ring-inset ring-white/50" />
    </div>
  );
}
