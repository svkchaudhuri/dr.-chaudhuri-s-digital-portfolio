import { createFileRoute } from "@tanstack/react-router";
import {
  Activity, Anchor, Award, BadgeCheck, BookOpen, BriefcaseBusiness, CalendarRange, CheckCircle2, ChevronLeft, ChevronRight, Clock3, Download,
  ClipboardList, ExternalLink, FileImage, FileText, Film, GraduationCap, Home, ImagePlus, Linkedin, Sparkles, Users2,
  Globe2, Lock, LockOpen, Mail, MapPin, Menu, Microscope, Pencil, Pin, PinOff, RefreshCw, Search, ShieldCheck, SlidersHorizontal, Users, Waves, Wrench, X, Youtube,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState, type ComponentType, type TouchEvent as ReactTouchEvent } from "react";

import headshot from "@/assets/shouvik-headshot.png.asset.json";
import cvAsset from "@/assets/shouvik-cv.pdf.asset.json";
import pubListAsset from "@/assets/publication-list.pdf.asset.json";
import phdThesisAsset from "@/assets/phd-thesis.pdf.asset.json";
import mastersThesisAsset from "@/assets/masters-dissertation.pdf.asset.json";
import englishCertAsset from "@/assets/british-council-certificate.pdf.asset.json";
import danishCertAsset from "@/assets/danish-module-certificate.pdf.asset.json";
import teachingCertAsset from "@/assets/teaching-certificate.pdf.asset.json";
import orcidLogo from "@/assets/orcid-logo.png.asset.json";
import wosLogo from "@/assets/wos-logo.png.asset.json";
import ieeeLogo from "@/assets/ieee-logo.png.asset.json";
import scopusLogo from "@/assets/scopus-logo.png.asset.json";
import sduBg from "@/assets/sdu-sonderborg.jpeg.asset.json";
import craneDemoAsset from "@/assets/career-tower-crane-demo-to-danfoss-ceo-kim-fausing.jpg.asset.json";
import sectionDinner2022Asset from "@/assets/career-1st-section-dinner-2022.jpeg.asset.json";
import cyberLabAsset from "@/assets/career-cyber-physical-lab-2023.jpeg.asset.json";
import boatRideAsset from "@/assets/career-demo-boat-ride-at-svendborg-2022.jpeg.asset.json";
import mastersConvocationAsset from "@/assets/career-masters-convocation-24th-dec-2013.jpg.asset.json";
import phdConvocationAsset from "@/assets/career-phd-convocation-24th-dec-2023.jpg.asset.json";
import sduFarewellAsset from "@/assets/career-sdu-farewell-feb-2026.jpeg.asset.json";
import sectionDinner2024Asset from "@/assets/career-section-dinner-2024.jpeg.asset.json";
import sectionLunch2024Asset from "@/assets/career-section-lunch-2024.jpeg.asset.json";
import systemsSetupLabAsset from "@/assets/career-systems-setup-at-cyber-physical-lab-2026.jpeg.asset.json";
import dinnerStudentsAsset from "@/assets/career-dinner-with-students.jpeg.asset.json";
import newLabSetupAsset from "@/assets/career-new-setup-of-cyber-physical-lab-2026.jpeg.asset.json";
import posterOdenseAsset from "@/assets/career-poster-presentation-at-mini-conference-in-odense-2025.jpeg.asset.json";
import safemarvelFirstAsset from "@/assets/career-safemarvel-first-biannual-meeting-2024.jpg.asset.json";
import safemarvelSecondAsset from "@/assets/career-safemarvel-second-biannual-meeting-2025.jpg.asset.json";
import scholarsBbqAsset from "@/assets/career-scholars-bbq.jpeg.asset.json";
import defenseJanaJakubAsset from "@/assets/career-student-defense-jana-and-jakub-2026.jpeg.asset.json";
import defenseZofiaHenrikAsset from "@/assets/career-student-defense-zofia-and-henrik-2025.jpeg.asset.json";
import ilmenauSupperAsset from "@/assets/career-supper-with-professors-and-colleagues-tu-ilmenau.jpeg.asset.json";
import studentDefenseAsset from "@/assets/career-student-defense-david-2025.jpeg.asset.json";
import heroBg from "@/assets/hero-bg.jpg.asset.json";
import controlTheoryImage from "@/assets/control-theory-spring-mass.png.asset.json";
import stewartPlatformImage from "@/assets/robotic-stewart-platform.png.asset.json";
import maritimeControlImage from "@/assets/maritime-keel-control.png.asset.json";
import thermalEnergyImage from "@/assets/fluid-power-thermal-energy.png.asset.json";
import bioprocessImage from "@/assets/microfluidics-bioprocess.png.asset.json";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { publications, researchPillars, skills } from "@/lib/portfolio-data";
import { useSitePublications, useSiteOwner, staticPublicationKey, saveInterestPicks, loadSiteSetting, saveSiteSetting, uploadSiteDocument, siteDocumentUrl, type SitePublication } from "@/lib/publication-store";
import { OwnerPanel } from "@/components/OwnerPanel";
import { OwnerSignIn } from "@/components/OwnerSignIn";
import { VideoArchive } from "@/components/VideoArchive";
import { supabase as ownerDb } from "@/integrations/supabase/client";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Shouvik Chaudhuri, Ph.D. | Dynamics & Control" },
    { name: "description", content: "Academic portfolio of Dr. Shouvik Chaudhuri, researcher in nonlinear, safety-critical, maritime and electrohydraulic control." },
    { property: "og:title", content: "Shouvik Chaudhuri, Ph.D. | Academic Portfolio" },
    { property: "og:description", content: "Research, publications, experience and teaching in dynamics and control." },
    { property: "og:type", content: "profile" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: Portfolio,
});

const nav = [
  ["home", "Home", Home], ["videos", "Videos", Film], ["profile", "Profile", Users], ["research", "Research", Microscope],
  ["experience", "Work Experience", BriefcaseBusiness], ["funding", "Funding", Award],
  ["education", "Education", GraduationCap], ["publications", "Publications", BookOpen],
  ["teaching", "Teaching", Users], ["skills", "Skills", Wrench], ["service", "Service", ShieldCheck],
  ["gallery", "Career Moments", FileImage],
  ["downloads", "Downloads", Download], ["contact", "Contact", Mail],
] as const;

type Brand = { label: string; value: string; url?: string; img?: string; Icon?: ComponentType<{ className?: string }> };
const brandLinks: Brand[] = [
  { label: "ORCID", value: "0000-0001-8957-5086", url: "https://orcid.org/0000-0001-8957-5086", img: orcidLogo.url },
  { label: "Web of Science", value: "ResearcherID S-9653-2019", url: "https://www.webofscience.com/wos/author/record/S-9653-2019", img: wosLogo.url },
  { label: "Google Scholar", value: "sXYaj-AAAAAJ", url: "https://scholar.google.com/citations?user=sXYaj-AAAAAJ", Icon: GraduationCap },
  { label: "Scopus", value: "Author ID 14062861300", url: "https://www.scopus.com/authid/detail.uri?authorId=14062861300", img: scopusLogo.url },
  { label: "LinkedIn", value: "drshouvikchaudhuri", url: "https://www.linkedin.com/in/drshouvikchaudhuri", Icon: Linkedin },
  { label: "IEEE", value: "Senior Member · ID 90902393", img: ieeeLogo.url },
];

function useSwipeNav(onPrev: () => void, onNext: () => void) {
  const startX = useRef<number | null>(null);
  const startY = useRef<number | null>(null);
  return {
    onTouchStart: (event: ReactTouchEvent) => {
      startX.current = event.touches[0]?.clientX ?? null;
      startY.current = event.touches[0]?.clientY ?? null;
    },
    onTouchEnd: (event: ReactTouchEvent) => {
      if (startX.current === null || startY.current === null) return;
      const dx = (event.changedTouches[0]?.clientX ?? startX.current) - startX.current;
      const dy = (event.changedTouches[0]?.clientY ?? startY.current) - startY.current;
      startX.current = null;
      startY.current = null;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) {
        if (dx < 0) onNext();
        else onPrev();
      }
    },
  };
}

function BrandMark({ link, className = "size-5" }: { link: Brand; className?: string }) {
  if (link.img) return <img src={link.img} alt="" className={cn("object-contain", className)} />;
  const Icon = link.Icon;
  return Icon ? <Icon className={className} /> : null;
}

function SidebarContent({ active, close, showNav = false }: { active: string; close?: () => void; showNav?: boolean }) {
  const jump = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    close?.();
  };
  return <div className={cn("flex h-full min-h-0 flex-col justify-between overflow-hidden px-5", showNav ? "gap-1.5 py-3" : "gap-3 py-6")}>
    <div className="shrink-0 text-center">
      <div className="relative mx-auto w-fit">
        <div aria-hidden="true" className="absolute -inset-1.5 rounded-full bg-sidebar-primary/10" />
        <img src={headshot.url} alt="Portrait of Dr. Shouvik Chaudhuri" className={cn("relative mx-auto aspect-square rounded-full border-4 border-sidebar-accent object-cover shadow-portrait", showNav ? "w-[104px]" : "w-[min(144px,42vw)]")} />
      </div>
      <h2 className={cn("font-display leading-tight text-sidebar-foreground", showNav ? "mt-2 text-lg" : "mt-3 text-[1.35rem]")}>Shouvik Chaudhuri, Ph.D.</h2>
      <p className="mt-1.5 text-[10.5px] font-bold leading-snug text-sidebar-primary">SMIEEE (US) · MIET (UK) · MIE (India)<br />Pursuing CEng status (IET)</p>
      <p className={cn("mt-1.5 font-semibold text-sidebar-foreground", showNav ? "text-[11px]" : "text-[13px]")}>Researcher in Dynamics and Control</p>
    </div>
    <div className="shrink-0">
      <p className="text-center text-[9.5px] font-bold uppercase tracking-[0.18em] text-sidebar-foreground/70">Academic profiles</p>
      <div className={cn("grid grid-cols-3", showNav ? "mt-1 gap-1.5" : "mt-2 gap-2")}>
        {brandLinks.map((link) => {
          const inner = <>
            <BrandMark link={link} className="size-5" />
            <span className="mt-1 text-[9px] font-bold leading-none text-sidebar-card-foreground/80">{link.label === "Web of Science" ? "WoS" : link.label === "Google Scholar" ? "Scholar" : link.label}</span>
          </>;
          return link.url
             ? <a key={link.label} href={link.url} target="_blank" rel="noreferrer" title={link.label} className={cn("flex flex-col items-center justify-center rounded-xl border border-sidebar-border/60 bg-sidebar-card shadow-sm transition-all hover:-translate-y-0.5 hover:border-sidebar-primary hover:shadow-md", showNav ? "py-1" : "py-2")}>{inner}</a>
             : <span key={link.label} title={link.value} className={cn("flex flex-col items-center justify-center rounded-xl border border-sidebar-border/60 bg-sidebar-card shadow-sm", showNav ? "py-1" : "py-2")}>{inner}</span>;
        })}
      </div>
    </div>
    {showNav && <nav aria-label="Portfolio sections" className="min-h-0 shrink-0 space-y-0.5">
      {nav.map(([id, label, Icon]) => <button key={id} onClick={() => jump(id)} aria-current={active === id ? "true" : undefined} className={cn("grid w-full grid-cols-[20px_1fr] items-center gap-3 rounded-md px-3 py-1 text-left text-[12px] font-medium transition-colors", active === id ? "bg-sidebar-primary text-sidebar-primary-foreground" : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground")}>
        <Icon className="size-4 shrink-0" aria-hidden="true" /><span>{label}</span>
      </button>)}
    </nav>}
    <div className={cn("shrink-0", showNav && "hidden")}>
      <Button asChild className="w-full"><a href={cvAsset.url} download="Shouvik-Chaudhuri-CV.pdf"><Download className="size-4" />Download CV</a></Button>
      <div className="mt-3 space-y-1 border-t border-sidebar-border pt-3 text-[11.5px] text-sidebar-foreground/70">
        <a className="flex items-center gap-2 hover:text-sidebar-primary" href="mailto:svk.chaudhuri@gmail.com"><Mail className="size-3.5" />svk.chaudhuri@gmail.com</a>
        <p className="flex items-center gap-2"><MapPin className="size-3.5" />Kolkata, India</p>
      </div>
    </div>
  </div>;
}

function TopNav({ active }: { active: string }) {
  const jump = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  const rows = [nav.slice(0, 8), nav.slice(8)];
  return <div className="sticky top-0 z-20 hidden border-b border-border bg-background/90 backdrop-blur lg:block">
    <div className="flex justify-end px-5 pt-1.5 xl:px-8"><OwnerSignIn compact /></div>
    <nav aria-label="Portfolio sections" className="overflow-hidden px-5 pb-2 pt-0.5 xl:px-8">
      {rows.map((row, rowIndex) => <div key={rowIndex} className={cn("flex flex-nowrap justify-center gap-1", rowIndex === 1 && "mt-1")}>
        {row.map(([id, label, Icon]) => <Button key={id} variant="ghost" size="sm" onClick={() => jump(id)} aria-current={active === id ? "true" : undefined} className={cn("h-7 shrink min-w-0 gap-1 px-2 text-[11.5px] xl:px-2.5 xl:text-xs", active === id && "bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground")}>
          <Icon className="size-3.5 shrink-0" aria-hidden="true" /><span className="whitespace-nowrap">{label}</span>
        </Button>)}
      </div>)}
    </nav>
  </div>;
}


function Portfolio() {
  const [active, setActive] = useState("home");
  const [drawer, setDrawer] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActive(visible.target.id);
    }, { rootMargin: "-15% 0px -65%", threshold: [0, .25, .5] });
    nav.forEach(([id]) => { const el = document.getElementById(id); if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, []);
  useEffect(() => { document.body.style.overflow = drawer ? "hidden" : ""; return () => { document.body.style.overflow = ""; }; }, [drawer]);

  return <div className="relative min-h-screen bg-background">
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <img src={sduBg.url} alt="" className="absolute inset-x-0 top-0 h-[62vh] w-full object-cover opacity-[0.3]" />
      <img src={heroBg.url} alt="" className="absolute inset-x-0 bottom-0 h-[55vh] w-full object-cover opacity-[0.22]" />
      <div className="absolute inset-0 bg-background/72 backdrop-blur-[2px]" />
    </div>
    <aside className="fixed inset-y-0 left-0 z-30 hidden h-screen w-[340px] overflow-hidden border-r border-sidebar-border bg-sidebar lg:block"><SidebarContent active={active} /></aside>
    <header className="sticky top-0 z-40 grid h-16 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 border-b border-border bg-background/95 px-4 backdrop-blur lg:hidden">
      <Button variant="ghost" size="icon" onClick={() => setDrawer(true)} aria-label="Open navigation"><Menu className="size-5" /></Button>
      <span className="truncate text-sm font-bold">Shouvik Chaudhuri, Ph.D.</span>
      <div className="flex items-center gap-1"><OwnerSignIn compact /><Button asChild variant="outline" size="sm"><a href={cvAsset.url} download><Download className="size-4" /><span className="hidden sm:inline">CV</span></a></Button></div>
    </header>
    {drawer && <div className="fixed inset-0 z-50 lg:hidden"><button aria-label="Close navigation" className="absolute inset-0 bg-overlay" onClick={() => setDrawer(false)} /><aside className="absolute inset-y-0 left-0 w-[min(88vw,340px)] bg-sidebar shadow-drawer"><Button variant="ghost" size="icon" className="absolute right-3 top-3 z-10" onClick={() => setDrawer(false)} aria-label="Close navigation"><X className="size-5" /></Button><SidebarContent active={active} close={() => setDrawer(false)} showNav /></aside></div>}
    <main className="relative lg:ml-[340px]">
      <TopNav active={active} />
      <Hero />
      <Profile />
      <Research />
      <Experience />
      <Funding />
      <Education />
      <Publications />
      <Teaching />
      <Skills />
      <Service />
      <CareerGallery />
      <Downloads />
      <Contact />
    </main>
  </div>;
}

function Section({ id, eyebrow, title, children, muted = false, className }: { id: string; eyebrow: string; title: string; children: React.ReactNode; muted?: boolean; className?: string }) {
  return <section id={id} className={cn("scroll-mt-20 px-5 py-20 sm:px-10 lg:px-14 xl:px-20", muted && "bg-muted/60", className)}><div className="mx-auto max-w-6xl"><p className="section-kicker">{eyebrow}</p><h2 className="section-title">{title}</h2><div className="mt-10">{children}</div></div></section>;
}

const typedTerms = ["Fluid Power Systems", "Robotic Manipulators", "Maritime Systems"];
function TypedTerm() {
  const [index, setIndex] = useState(0);
  const [len, setLen] = useState(0);
  const [deleting, setDeleting] = useState(false);
  useEffect(() => {
    const word = typedTerms[index] ?? "";
    if (!deleting && len === word.length) {
      const t = setTimeout(() => setDeleting(true), 1800);
      return () => clearTimeout(t);
    }
    if (deleting && len === 0) {
      const t = setTimeout(() => { setDeleting(false); setIndex((i) => (i + 1) % typedTerms.length); }, 250);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setLen((l) => l + (deleting ? -1 : 1)), deleting ? 38 : 72);
    return () => clearTimeout(t);
  }, [len, deleting, index]);
  return <span className="text-primary">
    {(typedTerms[index] ?? "").slice(0, len)}
    <span aria-hidden="true" className="ml-1 inline-block h-[0.82em] w-[3px] animate-pulse bg-primary align-baseline" />
    <span className="sr-only">{typedTerms.join(", ")}</span>
  </span>;
}

type ScholarMetrics = { h_index: number; citations: number; publications: number; last_synced_at: string | null };

const scholarSyncCooldownMs = 4 * 60 * 60 * 1000;
const scholarSyncAttemptKey = "shouvik-scholar-sync-attempt";
export const scholarSyncEvent = "shouvik-scholar-sync";

async function requestScholarSync() {
  try {
    await fetch("/api/public/hooks/sync-scholar-metrics", { method: "POST" });
  } catch {
    // Offline or unreachable: the cached numbers stay on screen.
  }
}

function useScholarMetrics() {
  const [metrics, setMetrics] = useState<ScholarMetrics | null>(null);

  useEffect(() => {
    let active = true;

    const load = async () => {
      const { data } = await supabase
        .from("scholar_metrics")
        .select("h_index, citations, publications, last_synced_at")
        .eq("scholar_author_id", "sXYaj-AAAAAJ")
        .maybeSingle();
      if (!active || !data) return null;
      setMetrics(data as ScholarMetrics);
      return data as ScholarMetrics;
    };

    const run = async (force: boolean) => {
      const current = await load();
      if (!active) return;
      const lastSynced = current?.last_synced_at ? Date.parse(current.last_synced_at) : 0;
      const lastAttempt = Number(window.localStorage.getItem(scholarSyncAttemptKey) ?? 0);
      const now = Date.now();
      const fresh = now - lastSynced < scholarSyncCooldownMs || now - lastAttempt < scholarSyncCooldownMs;
      if (!force && fresh) return;
      window.localStorage.setItem(scholarSyncAttemptKey, String(now));
      await requestScholarSync();
      if (active) await load();
    };

    void run(false);

    const onManualSync = () => {
      window.localStorage.removeItem(scholarSyncAttemptKey);
      void run(true);
    };
    window.addEventListener(scholarSyncEvent, onManualSync);
    return () => { active = false; window.removeEventListener(scholarSyncEvent, onManualSync); };
  }, []);

  return metrics;
}

function Hero() {
  const metrics = useScholarMetrics();
  const stats: [string, string][] = [
    [String(metrics?.h_index ?? 7), "h-index"],
    [String(metrics?.citations ?? 170), "Scholar citations"],
    ["122", "WoS citations"],
    [String(metrics?.publications ?? 28), "publications"],
  ];
  const synced = metrics?.last_synced_at
    ? new Date(metrics.last_synced_at).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" })
    : null;
  return <section id="home" className="relative scroll-mt-20 overflow-hidden border-b border-border px-5 pb-16 pt-8 sm:px-10 lg:px-14 xl:px-20">
    <div className="hero-grid absolute inset-0 opacity-50" /><div className="relative mx-auto w-full max-w-6xl">
      <p className="section-kicker">Dynamics · Control · Real-time validation</p>
      <h1 className="mt-3 max-w-5xl font-display text-4xl leading-[1.08] text-foreground sm:text-5xl xl:text-6xl">Researcher in Dynamics and Control of <br className="hidden sm:block" /><TypedTerm /></h1>
      <p className="mt-7 max-w-3xl text-lg leading-8 text-muted-foreground">Control engineer with more than twelve years of experience in nonlinear and adaptive control of uncertain dynamical systems, taking ideas from mathematical formulation through MIL, SIL and HIL to purpose-built experimental rigs.</p>
      <div className="mt-10 grid max-w-3xl grid-cols-2 gap-px overflow-hidden rounded-md border border-border bg-border sm:grid-cols-4">
        {stats.map(([n,l]) => <div key={l} className="bg-background p-5"><p className="font-display text-3xl text-primary">{n}</p><p className="mt-1 text-xs font-bold uppercase text-muted-foreground">{l}</p></div>)}
      </div>
      {synced ? <p className="mt-3 max-w-3xl text-xs text-muted-foreground">Google Scholar metrics last synced {synced}.</p> : null}
      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {[
          { label: "Nonlinear & Adaptive Control", chip: "Lyapunov · Adaptive", Icon: SlidersHorizontal,
            article: "bg-[var(--home-card-1-bg)] border-[var(--home-card-1-border)] hover:border-[var(--home-card-1-icon-text)]",
            icon: "bg-[var(--home-card-1-icon-bg)] text-[var(--home-card-1-icon-text)] group-hover:bg-[var(--home-card-1-icon-text)] group-hover:text-[var(--home-card-1-icon-bg)]",
            title: "text-[var(--home-card-1-icon-text)]",
            chipClasses: "border-[var(--home-card-1-chip-border)] bg-[var(--home-card-1-chip-bg)] text-[var(--home-card-1-chip-text)]" },
          { label: "Safety-critical Control", chip: "CLF-CBF-QP", Icon: ShieldCheck,
            article: "bg-[var(--home-card-2-bg)] border-[var(--home-card-2-border)] hover:border-[var(--home-card-2-icon-text)]",
            icon: "bg-[var(--home-card-2-icon-bg)] text-[var(--home-card-2-icon-text)] group-hover:bg-[var(--home-card-2-icon-text)] group-hover:text-[var(--home-card-2-icon-bg)]",
            title: "text-[var(--home-card-2-icon-text)]",
            chipClasses: "border-[var(--home-card-2-chip-border)] bg-[var(--home-card-2-chip-bg)] text-[var(--home-card-2-chip-text)]" },
          { label: "Maritime & Electrohydraulic Systems", chip: "MIL · HIL Testbed", Icon: Anchor,
            article: "bg-[var(--home-card-3-bg)] border-[var(--home-card-3-border)] hover:border-[var(--home-card-3-icon-text)]",
            icon: "bg-[var(--home-card-3-icon-bg)] text-[var(--home-card-3-icon-text)] group-hover:bg-[var(--home-card-3-icon-text)] group-hover:text-[var(--home-card-3-icon-bg)]",
            title: "text-[var(--home-card-3-icon-text)]",
            chipClasses: "border-[var(--home-card-3-chip-border)] bg-[var(--home-card-3-chip-bg)] text-[var(--home-card-3-chip-text)]" },
        ].map(({ label, chip, Icon, article, icon, title, chipClasses }) => (
          <article key={label} className={cn("group rounded-xl border p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-portrait", article)}>
            <div className="flex items-start gap-4">
              <span className={cn("grid size-10 shrink-0 place-items-center rounded-full transition-colors", icon)}>
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <h3 className={cn("text-base font-bold leading-snug", title)}>{label}</h3>
                <span className={cn("mt-2 inline-flex items-center whitespace-nowrap rounded-md border px-2 py-1 font-mono text-xs font-semibold", chipClasses)}>{chip}</span>
              </div>
            </div>
          </article>
        ))}
      </div>
      <div className="mt-6">
        <VideoArchive />
      </div>
      <div className="mt-6 grid gap-4" aria-label="Featured projects">
        {[
          {
            title: "The Control Miniproject",
            description: "Eye-in-hand visual servoing of a robotic manipulator, supervised with four MSc students in the Cyber Physical Lab.",
            href: "#control-miniproject",
            Icon: Film,
          },
        ].map(({ title, description, href, Icon }) => (
          <a key={href} href={href} className="group grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-3 rounded-xl border border-border bg-card p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary hover:shadow-portrait sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:items-center sm:gap-x-4">
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground sm:row-span-1">
              <Icon className="size-5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="flex items-center gap-1.5 font-mono text-xs font-bold uppercase text-primary"><Sparkles className="size-3.5 shrink-0" aria-hidden="true" />Featured project</p>
              <h3 className="mt-1 text-lg font-bold leading-snug">{title}</h3>
              <p className="mt-1.5 text-sm leading-6 text-muted-foreground">{description}</p>
            </div>
            <span className="col-span-2 inline-flex w-full items-center justify-center gap-1.5 rounded-md border border-primary/30 bg-primary/5 px-3 py-2.5 text-sm font-bold text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground sm:col-span-1 sm:w-auto sm:shrink-0 sm:text-xs">
              View the project <ChevronRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </span>
          </a>
        ))}
      </div>
    </div>
  </section>;
}


const profileHighlights = [
  { value: "12+", label: "Years in research", Icon: Clock3 },
  { value: "28", label: "Publications", Icon: BookOpen },
  { value: "1.689M", label: "DKK research grants", Icon: Award },
  { value: "3", label: "Countries represented", Icon: Globe2 },
] as const;


const researchInterests = [
  { name: "Nonlinear control", summary: "Nonlinear control design for uncertain dynamical systems, including sliding mode methods and stability-focused closed-loop analysis.", publications: [0, 9, 19, 20, 21, 27], Icon: Activity },
  { name: "Adaptive control", summary: "Adaptive algorithms for uncertain systems, including neural, fuzzy and sliding mode approaches for motion and force tracking.", publications: [9, 19, 20, 21, 27], Icon: SlidersHorizontal },
  { name: "Optimal and robust control", summary: "Robust and optimal control methods that connect model-based design, uncertainty handling and measurable closed-loop performance.", publications: [1, 24, 26], Icon: ShieldCheck },
  { name: "Safety-critical control", summary: "Safety-enhanced control frameworks that augment nominal controllers while maintaining stability and operational constraints.", publications: [13, 15], Icon: ShieldCheck },
  { name: "CLF-CBF-QP filters", summary: "Control Lyapunov and control barrier function filters formulated through quadratic programming for safety-critical control.", publications: [13, 15], Icon: SlidersHorizontal },
  { name: "Fluid power systems", summary: "Dynamics, modelling and control of hydraulic actuation, valves, pumps and industry-grade fluid power test systems.", publications: [0, 5, 6, 7, 9, 10, 19, 20, 21, 27], Icon: Wrench },
  { name: "Electrohydraulic actuation", summary: "Real-time motion and force control for nonlinear electrohydraulic systems using sensing, compensation and feedback design.", publications: [0, 5, 6, 7, 9, 10, 19, 20, 21, 27], Icon: Activity },
  { name: "Stewart platforms", summary: "Parallel manipulator research combining coupled motion analysis, visual sensing and real-time electrohydraulic control.", publications: [10, 18], Icon: Wrench },
  { name: "Marine roll stabilisation", summary: "Modelling, control and experimental validation of canting keel and Airkeel systems under wave-induced disturbances.", publications: [3, 13, 15, 16, 17], Icon: Anchor },
  { name: "Robotics", summary: "Control, sensing and trajectory research for manipulators, parallel mechanisms and biomedical robotic devices.", publications: [18, 26], Icon: Wrench },
  { name: "Energy systems", summary: "Control and optimisation of refrigeration, thermal energy storage, heat transfer and related energy systems.", publications: [1, 8], Icon: Waves },
  { name: "Digital twins", summary: "Model-based digital representations used to study control, stability and real-time system behaviour.", publications: [14], Icon: Activity },
  { name: "Real-time HIL", summary: "MIL, SIL and HIL workflows for progressing control designs from simulation to real-time experimental validation.", publications: [3, 14, 18], Icon: SlidersHorizontal },
  { name: "Engineering and biology", summary: "Image processing and closed-loop control contributions spanning molecular biology, cell biology and biomedical devices.", publications: [2, 11, 12, 26], Icon: Microscope },
] as const;

const researchLeadership = [
  { label: "Consortium leadership", description: "Project Manager of SAFEMARVEL, a three-partner consortium spanning SDU, Dacoma ApS and SDU Physics Odense.", badge: "SAFEMARVEL · SDU · Dacoma", Icon: Users },
  { label: "International research network", description: "Research participant in AMCOSTAR, an international Eurostars / Eureka network project on active marine stabilisation.", badge: "AMCOSTAR · Eurostars", Icon: Globe2 },
  { label: "Principal investigator", description: "Principal Investigator on two competitive grants from the Fabrikant Mads Clausen Fond.", badge: "Fabrikant Mads Clausen Fond", Icon: Award },
  { label: "Experimental infrastructure", description: "Established two permanent teaching and research testbeds at SDU as Principal Investigator.", badge: "2 Permanent SDU Testbeds", Icon: Wrench },
  { label: "Student mentorship", description: "Co-supervised four Master's dissertations, four In-Company projects, six Bachelor's projects and two Individual Studies in mechatronics and control.", badge: "16 Projects Supervised", Icon: GraduationCap },
  { label: "Academic examination", description: "Examiner for taught courses, internal co-examiner for Master's courses, and internal assessor for projects and theses.", badge: "Examiner & Assessor", Icon: BadgeCheck },
  { label: "Grant strategy", description: "Grant writer and coordinator on proposals progressing through national and European funding schemes.", badge: "National · European", Icon: FileText },
] as const;

const publicationFilterEvent = "shouvik-publication-filter";


function Profile() {
  const [selectedInterest, setSelectedInterest] = useState<number | null>(null);
  const selected = selectedInterest === null ? null : researchInterests[selectedInterest];
  const { all: sitePublications, picks } = useSitePublications();
  const { isOwner } = useSiteOwner();
  const [editingPicks, setEditingPicks] = useState<string[] | null>(null);
  const [pickSearch, setPickSearch] = useState("");
  const [pickError, setPickError] = useState("");
  const [savingPicks, setSavingPicks] = useState(false);
  const selectedKeys = selected ? (picks[selected.name] ?? selected.publications.flatMap((i) => publications[i] ? [staticPublicationKey(publications[i]!)] : [])) : [];
  const selectedPublications = selectedKeys.map((key) => sitePublications.find((p) => p.key === key)).filter((p): p is SitePublication => Boolean(p));
  useEffect(() => { setEditingPicks(null); setPickSearch(""); setPickError(""); }, [selectedInterest]);

  const savePicks = async () => {
    if (!selected || !editingPicks) return;
    setSavingPicks(true); setPickError("");
    try { await saveInterestPicks(selected.name, editingPicks); setEditingPicks(null); }
    catch (error) { setPickError(error instanceof Error ? error.message : "Could not save."); }
    finally { setSavingPicks(false); }
  };

  const viewFilteredPublications = () => {
    if (!selected) return;
    const detail = { label: selected.name, keys: [...selectedKeys] };
    setSelectedInterest(null);
    window.setTimeout(() => {
      window.dispatchEvent(new CustomEvent(publicationFilterEvent, { detail }));
      window.history.replaceState(null, "", "#publications");
      document.getElementById("publications")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 120);
  };

  return <Section id="profile" eyebrow="Profile" title="Rigorous research through-lines">
  <div className="max-w-4xl text-[1.03rem] leading-8 text-muted-foreground">
    <p>I am a control engineer with more than twelve years of experience in nonlinear and adaptive control of uncertain dynamical systems. My research connects rigorous mathematical formulation with simulation, MIL, SIL and HIL workflows, and real-time validation on purpose-built experimental rigs.</p>
  </div>
  <div className="mt-8 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
    {profileHighlights.map(({ value, label, Icon }) => <article key={label} className="group rounded-md border border-border bg-card/80 p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary hover:shadow-portrait">
      <div className="flex items-center justify-between gap-3"><p className="font-display text-3xl text-primary">{value}</p><span className="grid size-9 place-items-center rounded-full bg-primary/10 text-primary"><Icon className="size-4" aria-hidden="true" /></span></div>
      <p className="mt-2 text-xs font-bold uppercase text-muted-foreground">{label}</p>
    </article>)}
  </div>
  <div className="mt-14 grid gap-10 lg:grid-cols-2">
    <div className="profile-column">
      <p className="section-kicker">Core methods</p>
      <h3 className="mt-2 font-display text-3xl">Research Interests</h3>
      <div className="profile-interest-network mt-7">{researchInterests.map(({ name, Icon }, index) => <article key={name} className="profile-interest-node group">
        <Button variant="ghost" onClick={() => setSelectedInterest(index)} aria-label={`Explore research interest: ${name}`} className="profile-interest-card flex h-full w-full cursor-pointer flex-col items-center justify-center whitespace-normal bg-card px-5 py-7 text-center shadow-none transition-colors hover:bg-card focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4">
          <span className="grid size-9 shrink-0 place-items-center rounded-full bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground"><Icon className="size-4" aria-hidden="true" /></span>
          <span className="mt-2 min-w-0"><span className="line-clamp-2 block text-sm font-bold leading-snug text-foreground">{name}</span><span className="mt-1 flex items-center justify-center gap-1 text-[9px] font-bold uppercase text-primary">Explore topic <ChevronRight className="size-3" aria-hidden="true" /></span></span>
        </Button>
      </article>)}</div>
    </div>
    <div className="profile-column">
      <p className="section-kicker">Roles and responsibilities</p>
      <h3 className="mt-2 font-display text-3xl">Research Leadership</h3>
      <ol className="profile-leadership-rail mt-7 space-y-3">{researchLeadership.map(({ label, description, badge, Icon }) => <li key={label} className="relative pl-12">
        <span className="absolute left-0 top-4 z-10 grid size-9 place-items-center rounded-full border border-primary/30 bg-background text-primary shadow-sm"><Icon className="size-4" aria-hidden="true" /></span>
        <article className="rounded-md border border-border bg-card p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary hover:shadow-portrait">
          <p className="text-sm font-extrabold text-foreground">{label}</p>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">{description}</p>
          <span className="mt-3 inline-flex max-w-full rounded-md border border-primary/20 bg-primary/5 px-2.5 py-1 font-mono text-[10px] font-bold text-primary">{badge}</span>
        </article>
      </li>)}</ol>
    </div>
  </div>
  <Dialog open={selectedInterest !== null} onOpenChange={(open) => { if (!open) setSelectedInterest(null); }}>
    {selected && <DialogContent className="max-h-[90vh] w-[calc(100%-2rem)] max-w-3xl overflow-y-auto border-primary/25 bg-background p-0 shadow-2xl sm:rounded-md">
      <div className="border-b border-border bg-primary/5 px-6 py-7 sm:px-8">
        <span className="inline-flex items-center gap-2 font-mono text-[10px] font-bold uppercase text-primary"><Microscope className="size-4" aria-hidden="true" />Research interest</span>
        <DialogTitle className="mt-3 pr-8 font-display text-3xl leading-tight text-foreground">{selected.name}</DialogTitle>
        <DialogDescription className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">{selected.summary}</DialogDescription>
      </div>
      <div className="px-6 pb-7 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="font-mono text-[10px] font-bold uppercase text-primary">Related publications</p>
          {isOwner && !editingPicks && <Button variant="outline" size="sm" onClick={() => setEditingPicks([...selectedKeys])}><Pencil className="size-4" aria-hidden="true" />Choose publications</Button>}
        </div>
        {editingPicks ? <div className="mt-4">
          <p className="text-sm text-muted-foreground">Tick the publications to show for this interest. {editingPicks.length} selected.</p>
          <input className="mt-3 h-10 w-full rounded-md border border-input bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring" value={pickSearch} onChange={(e) => setPickSearch(e.target.value)} placeholder="Search title, venue or year" aria-label="Search publications to choose" />
          <ul className="mt-3 max-h-80 space-y-2 overflow-y-auto pr-1">{sitePublications.filter((p) => `${p.title} ${p.venue} ${p.year}`.toLowerCase().includes(pickSearch.toLowerCase())).map((p) => {
            const checked = editingPicks.includes(p.key);
            return <li key={p.key}><label className="flex cursor-pointer items-start gap-3 rounded-md border border-border bg-card p-3 hover:border-primary/50">
              <input type="checkbox" className="mt-1 size-4 accent-primary" checked={checked} onChange={() => setEditingPicks(checked ? editingPicks.filter((k) => k !== p.key) : [...editingPicks, p.key])} />
              <span className="min-w-0"><span className="font-mono text-[10px] font-bold text-primary">{p.year}</span><span className="block text-sm font-semibold leading-5">{p.title}</span><span className="block text-xs italic text-muted-foreground">{p.venue}</span></span>
            </label></li>;
          })}</ul>
          {pickError && <p className="mt-3 text-sm font-semibold text-destructive">{pickError}</p>}
          <div className="mt-4 flex flex-wrap gap-2"><Button onClick={savePicks} disabled={savingPicks}>{savingPicks ? "Saving..." : "Save for everyone"}</Button><Button variant="ghost" onClick={() => setEditingPicks(null)}>Cancel</Button></div>
        </div> : <>
        <ul className="mt-4 space-y-3">{selectedPublications.length === 0 && <li className="text-sm text-muted-foreground">No publications selected yet.</li>}{selectedPublications.map((publication) => <li key={`${selected.name}-${publication.key}`} className="rounded-md border border-border bg-card p-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0 flex-1"><p className="font-mono text-[10px] font-bold text-primary">{publication.year}</p><p className="mt-1 text-sm font-bold leading-5 text-foreground">{publication.title}</p><p className="mt-2 text-xs italic leading-5 text-muted-foreground">{publication.venue}</p></div>
              {publication.doi ? <Button asChild variant="outline" size="sm"><a href={`https://doi.org/${publication.doi}`} target="_blank" rel="noreferrer">DOI <ExternalLink className="size-3" aria-hidden="true" /></a></Button> : publication.url ? <Button asChild variant="outline" size="sm"><a href={publication.url} target="_blank" rel="noreferrer">Link <ExternalLink className="size-3" aria-hidden="true" /></a></Button> : <span className="rounded-full bg-muted px-3 py-1.5 text-xs text-muted-foreground">DOI not listed</span>}
            </div>
          </li>)}</ul>
        <Button className="mt-6" onClick={viewFilteredPublications}><BookOpen className="size-4" aria-hidden="true" />View filtered publications</Button></>}
      </div>
    </DialogContent>}
  </Dialog>
</Section>; }

const researchPillarVisuals = [
  {
    image: controlTheoryImage.url,
    alt: "Spring-mass control system with feedback loop and response curves",
    methods: ["Adaptive control", "Nonlinear control", "Robust control", "Optimal control"],
    applications: ["Uncertain dynamical systems", "Safety-critical control", "Model-based design"],
    tools: ["MATLAB/Simulink", "Simscape", "MIL, SIL and HIL"],
    milestones: ["Developed safety-critical control designs using CLF-CBF-QP.", "Developed adaptive algorithms for uncertain dynamical systems."],
    publications: [0, 10, 16],
  },
  {
    image: stewartPlatformImage.url,
    alt: "Six-axis electrohydraulic Stewart platform with visual sensing camera",
    methods: ["Real-time motion control", "Force control", "Vision sensing", "Parallel manipulators"],
    applications: ["Electrohydraulic actuation", "Stewart platforms", "Robotic manipulators"],
    tools: ["Speedgoat", "NI cRIO and myRIO", "LabVIEW and DAQ"],
    milestones: ["Developed vision-based motion sensing on a 700 kg hydraulic Stewart platform.", "Engineered a real-time, multi-actuator control architecture for an electrohydraulic quadruped."],
    publications: [5, 7, 11],
  },
  {
    image: maritimeControlImage.url,
    alt: "Marine research vessel with an actively controlled stabilising keel",
    methods: ["Canting keels", "Airkeel systems", "CBF-QP safety filters", "Varying sea states"],
    applications: ["Marine motion control", "Roll stabilisation", "Crane operations"],
    tools: ["Digital twins", "Real-time HIL", "IMUs and encoders"],
    milestones: ["Delivered safety-critical closed-loop control for active marine vessel motion stabilisation.", "Specified and commissioned a marine vessel test rig with integrated wave generation."],
    publications: [3, 14, 18],
  },
  {
    image: thermalEnergyImage.url,
    alt: "Thermal energy system with compressor, storage tank and heat exchangers",
    methods: ["Refrigeration", "Heat pumps", "Thermal energy storage", "Maritime energy systems"],
    applications: ["R744 refrigeration", "Thermal storage", "Maritime energy systems"],
    tools: ["MATLAB/Simulink", "Simscape", "Model-based design"],
    milestones: ["Optimised and controlled transcritical R744 supermarket refrigeration and thermal ice storage cycles."],
    publications: [1, 9, 25],
  },
  {
    image: bioprocessImage.url,
    alt: "Microscope and microfluidic cell imaging system with feedback arrows",
    methods: ["Image processing", "Closed-loop control", "Molecular biology", "Biomedical devices"],
    applications: ["Cell biology", "Molecular biology", "Biomedical devices"],
    tools: ["Image processing", "Visual sensing", "Closed-loop control"],
    milestones: ["Implemented image processing and closed-loop control for molecular and cell biology."],
    publications: [2, 12, 26],
  },
] as const;

function Research() {
  const [selectedPillar, setSelectedPillar] = useState<number | null>(null);
  const selected = selectedPillar === null ? null : researchPillarVisuals[selectedPillar];
  const selectedContent = selectedPillar === null ? null : researchPillars[selectedPillar];

  const jumpToPublications = () => {
    setSelectedPillar(null);
    window.setTimeout(() => {
      window.history.replaceState(null, "", "#publications");
      document.getElementById("publications")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 120);
  };

  const renderPillar = ([title, text]: (typeof researchPillars)[number], index: number) => {
    const visual = researchPillarVisuals[index];
    if (!visual) return null;

    return <article key={title} className="research-hex-shell group aspect-[0.866/1] w-full max-w-[26rem] transition-all duration-300 motion-safe:hover:-translate-y-1.5 motion-safe:hover:scale-[1.012]">
      <Button variant="ghost" onClick={() => setSelectedPillar(index)} aria-label={`Explore ${title}`} className="research-hex-card relative flex h-full w-full cursor-pointer flex-col items-center justify-center overflow-hidden bg-research-card px-10 py-10 text-center shadow-none hover:bg-research-card focus-visible:ring-2 focus-visible:ring-research-navy focus-visible:ring-offset-4">
        <span className="absolute top-[11%] rounded-full border border-primary/20 bg-research-mist px-3 py-1 font-mono text-[10px] font-bold text-primary">PILLAR {String(index + 1).padStart(2, "0")}</span>
        <span className="flex h-48 w-full items-center justify-center overflow-hidden">
          <img src={visual.image} alt={visual.alt} loading="lazy" className="max-h-48 w-full object-contain transition-transform duration-500 motion-safe:group-hover:scale-[1.06]" />
        </span>
        <span className="mt-3 max-w-[18rem] whitespace-normal font-research-display text-2xl font-semibold leading-tight text-research-navy">{title}</span>
        <span className="mt-2 flex items-center gap-1 font-research-body text-[10px] font-semibold uppercase text-primary/80 opacity-75 transition-opacity group-hover:opacity-100">Click to explore <ChevronRight className="size-3" aria-hidden="true" /></span>
      </Button>
    </article>;
  };

  return <Section id="research" eyebrow="Research" title="Connected research pillars" muted className="pb-4 sm:pb-6">
    <div className="research-honeycomb-frame mx-auto">
      <div className="research-honeycomb">
        {researchPillars.map(renderPillar)}
      </div>
    </div>
    <Dialog open={selectedPillar !== null} onOpenChange={(open) => { if (!open) setSelectedPillar(null); }}>
      {selected && selectedContent && <DialogContent className="max-h-[90vh] w-[calc(100%-2rem)] max-w-4xl overflow-y-auto border-primary/25 bg-background p-0 shadow-2xl sm:rounded-md">
        <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
          <div className="flex min-h-72 items-center justify-center bg-research-mist/70 p-8 lg:min-h-full">
            <img src={selected.image} alt={selected.alt} className="max-h-[25rem] w-full object-contain" />
          </div>
          <div className="p-6 sm:p-8">
            <span className="font-mono text-[11px] font-bold text-primary">PILLAR {String(researchPillarVisuals.indexOf(selected) + 1).padStart(2, "0")}</span>
            <DialogTitle className="mt-2 pr-8 font-research-display text-3xl font-semibold leading-tight text-research-navy">{selectedContent[0]}</DialogTitle>
            <DialogDescription className="mt-4 font-research-body text-sm leading-6 text-muted-foreground">{selectedContent[1]}</DialogDescription>
            <div className="mt-7 space-y-6">
              {[{ label: "Research keywords", values: selected.methods }, { label: "Key applications", values: selected.applications }, { label: "Tools and validation", values: selected.tools }].map((group) => <div key={group.label}>
                <p className="font-mono text-[10px] font-bold uppercase text-research-navy">{group.label}</p>
                <div className="mt-2 flex flex-wrap gap-2">{group.values.map((value) => <span key={value} className="rounded-full border border-primary/15 bg-primary/5 px-3 py-1.5 text-xs font-semibold text-foreground">{value}</span>)}</div>
              </div>)}
            </div>
            <div className="mt-7 border-t border-border pt-6">
              <p className="font-mono text-[10px] font-bold uppercase text-research-navy">Key Milestones &amp; Achievements</p>
              <ul className="mt-3 space-y-3">{selected.milestones.map((milestone) => <li key={milestone} className="flex gap-3 text-sm leading-6 text-muted-foreground"><CheckCircle2 className="mt-1 size-4 shrink-0 text-highlight" aria-hidden="true" /><span>{milestone}</span></li>)}</ul>
            </div>
            <div className="mt-7 border-t border-border pt-6">
              <p className="font-mono text-[10px] font-bold uppercase text-research-navy">Related publications</p>
              <ul className="mt-3 space-y-2">{selected.publications.map((publicationIndex) => {
                const publication = publications[publicationIndex];
                return publication ? <li key={`${publicationIndex}-${publication.title}`} className="text-xs leading-5 text-muted-foreground"><span className="font-semibold text-foreground">{publication.year}</span> · {publication.title}</li> : null;
              })}</ul>
              <Button className="mt-5" onClick={jumpToPublications}><BookOpen className="size-4" aria-hidden="true" />Explore related publications</Button>
            </div>
          </div>
        </div>
      </DialogContent>}
    </Dialog>
  </Section>;
}

const experiences = [
  { date:"03/2022 - 02/2026", role:"Postdoctoral Researcher - Maritime Control Systems", org:"Centre for Industrial Mechanics, University of Southern Denmark · Sønderborg", projects:[{name:"SAFEMARVEL",period:"01/03/2024 - 28/02/2026",url:"https://www.linkedin.com/in/project-safemarvel-4a5362304/",desc:"Safety-critical control framework for roll stabilisation of marine vessels. Project Manager and Research Lead; Den Danske Maritime Fond; SDU, Dacoma ApS and SDU Physics Odense."},{name:"AMCOSTAR",period:"01/03/2022 - 28/02/2024",url:"https://www.dacoma.dk/amcostar",desc:"Dynamic Airkeel stabiliser for increasing the capacity of smaller boats through active control. Researcher and Project Participant; Eurostars/Eureka Network and Innovation Fund Denmark."}]},
  { date:"06/2023", role:"Visiting Researcher (Secondment) - PUREWATER", org:"Control Systems Group, TU Ilmenau · Germany", projects:[{name:"MSCA secondment",desc:"Collaborative automation and systems engineering research with Prof. Johann Reger and industry partner KOMPASS GmbH."}]},
  { date:"08/2013 - 02/2022", role:"Research Fellow - Robotics & Electrohydraulic Control", org:"Hydraulics Laboratory, Jadavpur University · Kolkata", projects:[{name:"CARS",period:"08/12/2015 - 28/02/2022",desc:"Real-time multi-actuator control for an autonomous quadruped torso. Sponsored by CAIR, DRDO."},{name:"DARO",period:"02/08/2013 - 07/12/2015",desc:"High-frequency real-time tracking for linear servo actuation, including a 700 kg Stewart platform. Sponsored by AR&DB, DRDO."}]},
  { date:"07/2012 - 06/2013", role:"Masters GATE Fellow", org:"Instrumentation & Control Division, BARC · Mumbai", projects:[{name:"Nuclear reactor modelling",desc:"First-principles pressurised water reactor and regulating-system models in MATLAB/Simulink, with Lyapunov stability analysis."}]},
];
function Experience() { return <Section id="experience" eyebrow="From Theory to Implementation" title="Work Experience" className="pt-4 sm:pt-6"><div className="relative space-y-12 before:absolute before:bottom-2 before:left-[7px] before:top-2 before:w-px before:bg-border">{experiences.map(e=><article key={e.role} className="relative pl-10"><span className="absolute left-0 top-1.5 size-[15px] rounded-full border-4 border-background bg-primary" /><p className="font-mono text-xs font-bold text-primary">{e.date}</p><h3 className="mt-2 font-display text-2xl">{e.role}</h3><p className="mt-1 text-sm font-semibold text-muted-foreground">{e.org}</p><div className="mt-5 grid gap-3 md:grid-cols-2">{e.projects.map(p=>{const inner=<><p className="flex items-center gap-2 text-sm font-extrabold text-primary">{p.name}{"url" in p&&p.url?<ExternalLink className="size-3.5" aria-hidden="true" />:null}</p><p className="mt-2 text-sm leading-6 text-muted-foreground">{p.desc}</p>{"period" in p&&p.period?<p className="mt-3 flex items-center gap-1.5 font-mono text-xs font-bold text-primary"><CalendarRange className="size-3.5 shrink-0" aria-hidden="true" />{p.period}</p>:null}</>;return "url" in p&&p.url?<a key={p.name} href={p.url} target="_blank" rel="noreferrer" className="block rounded-md border border-border bg-card p-5 transition-all hover:-translate-y-0.5 hover:border-primary hover:shadow-portrait">{inner}</a>:<div key={p.name} className="rounded-md border border-border bg-card p-5">{inner}</div>;})}</div></article>)}</div></Section>; }

function Funding() {
  const funded = [
    ['SAFEMARVEL', 'Den Danske Maritime Fond · 2023-116 / 3410157 · 03/2024–02/2026', '1,489,000 DKK', 'Research Lead and Project Manager · Completed'],
    ['Advanced servo motor control system', 'Fabrikant Mads Clausen Fond · 3410254 · 01/2025–02/2026', '100,000 DKK', 'Principal Investigator · Completed'],
    ['RACHP training system', 'Fabrikant Mads Clausen Fond · 3410089 · 01/2024–12/2025', '100,000 DKK', 'Principal Investigator · Completed'],
    ['International mobility and travel', 'Otto Mønsteds Fond · INCOM 2026, India', '7,500 DKK', 'Main applicant'],
  ];
  const proposals = [
    ['MERLIN: Marine Environmental Remediation Learning Integrated Navigator', 'VILLUM Experiment', 'Lead applicant', 'Progressed to Phase 2'],
    ['SmartOPS: Smart Power Flow Optimization for Megawatt supercharging in Maritime Onshore Power Supplies', 'Energy Cluster Denmark Business Lighthouse', 'Co-developer', 'Waitlisted'],
    ['MOSSROOMS: MOtion-Stabilized Safe room for Reducing mOtiOn Sickness on Marine vesselS', 'Den Danske Maritime Fond (DDMF) 2025', 'Co-developer', 'Not funded'],
    ['DASH: Digital Architecture for Symbiotic Heatflows at GreenLab', 'Green Labs Skive Challenge C 2025', 'Co-developer', 'Not funded'],
    ['Development of an advanced Real-Time Driving Simulator Platform for Intelligent Vehicle Control and Hands-On Education at SDU Sønderborg', 'Fabrikant Mads Clausen Fond · Call 1 2025', 'Principal Investigator', 'Not funded'],
    ['SAFEAMP: SAFE Autonomous Maintenance for Ammonia Heat Pumps', 'SDU I4.0 Lab', 'Project Responsible', 'Not funded'],
  ];
  return <Section id="funding" eyebrow="Funding" title="Research Funding" muted>
    <div className="flex items-center gap-3"><span className="grid size-10 place-items-center rounded-full bg-primary text-primary-foreground"><BadgeCheck className="size-5" aria-hidden="true" /></span><div><h3 className="font-display text-2xl">Funded Research Grants</h3><p className="mt-1 text-sm text-muted-foreground">Awarded grants and mobility support.</p></div></div>
    <div className="mt-6 grid gap-4 md:grid-cols-2">{funded.map(([name, source, amount, role]) => <article className="rounded-md border border-primary/20 bg-background p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary hover:shadow-portrait" key={name}>
      <div className="flex flex-wrap items-center justify-between gap-2"><p className="text-xs font-bold uppercase text-primary">{amount}</p><span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-1 text-[11px] font-bold text-primary"><CheckCircle2 className="size-3" aria-hidden="true" />Awarded</span></div>
      <h4 className="mt-3 font-display text-xl">{name}</h4><p className="mt-2 text-sm leading-6 text-muted-foreground">{source}</p><p className="mt-4 text-xs font-semibold">{role}</p>
    </article>)}</div>
    <div className="mt-14 border-t border-border pt-9"><div className="flex items-center gap-3"><span className="grid size-10 place-items-center rounded-full border border-primary/30 bg-background text-primary"><Clock3 className="size-5" aria-hidden="true" /></span><div><h3 className="font-display text-2xl">Proposals in Pipeline / Not Funded</h3><p className="mt-1 text-sm text-muted-foreground">Submitted, developing, waitlisted, and concluded proposals.</p></div></div>
      <div className="mt-6 grid gap-4 md:grid-cols-2">{proposals.map(([name, funder, role, status]) => <article key={name} className="rounded-md border border-border bg-card/60 p-6 transition-colors hover:border-primary/50"><div className="flex items-start justify-between gap-4"><Clock3 className="mt-1 size-4 shrink-0 text-highlight" aria-hidden="true" /><span className="rounded-full border border-border bg-background px-2.5 py-1 text-[11px] font-bold text-muted-foreground">{status}</span></div><h4 className="mt-4 font-display text-xl leading-snug">{name}</h4><p className="mt-2 text-sm leading-6 text-muted-foreground">{funder}</p><p className="mt-3 text-xs font-semibold text-primary">{role}</p></article>)}</div>
    </div>
  </Section>;
}

type EducationEntry = { degree: string; date: string; school: string; detail: string; thesis?: { url: string; file: string; label: string } };
function Education() { const ed: EducationEntry[]=[{degree:'Ph.D. (Engineering)',date:'07/2015 - 11/2021',school:'Jadavpur University · CGPA 10.00/10.00 · EQF 8',detail:'Developing Electrohydraulic System Solutions using Adaptive-Neuro-Sliding Mode Control and Vision Sensing.',thesis:{url:phdThesisAsset.url,file:'PhD_Thesis_ShouvikChaudhuri_2021.pdf',label:'Download thesis'}},{degree:'M.E. in Nuclear Engineering',date:'08/2011 - 07/2013',school:'Jadavpur University · CGPA 9.02/10.00 (86.28%) · EQF 7',detail:'Compact Pressurized Water Reactor Modelling, carried out at BARC Mumbai.',thesis:{url:mastersThesisAsset.url,file:'Compact_Reactor_Modeling_2013_ShouvikChaudhuri.pdf',label:'Download thesis'}},{degree:'B.Tech in Electrical Engineering',date:'08/2007 - 06/2011',school:'Seacom Engineering College, WBUT · DGPA 8.73/10.00 · EQF 6',detail:'Control Systems, electrical machines, electromagnetic field theory, microprocessors and digital signal processing.'},{degree:'Higher Secondary (Class XII), CBSE',date:'April 2006',school:'Kendriya Vidyalaya Ballygunge · 87.20%',detail:'Physics, Chemistry, Mathematics, Biology and English.'},{degree:'Secondary (Class X), CBSE',date:'April 2004',school:'Kendriya Vidyalaya Ballygunge · 90.60%',detail:'Science, Mathematics, Social Science, English and Hindi.'}]; return <Section id="education" eyebrow="Education" title="Academic foundations"><div className="space-y-4">{ed.map((e)=><article key={e.degree} className="grid gap-4 border-b border-border py-6 md:grid-cols-[180px_1fr]"><p className="font-mono text-xs font-bold text-primary">{e.date}</p><div><h3 className="font-display text-2xl">{e.degree}</h3><p className="mt-1 text-sm font-semibold">{e.school}</p><p className="mt-3 text-sm leading-6 text-muted-foreground">{e.detail}</p>{e.thesis&&<a href={e.thesis.url} download={e.thesis.file} className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/5 px-3 py-1.5 text-xs font-bold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"><Download className="size-3.5" aria-hidden="true" />{e.thesis.label}</a>}</div></article>)}</div></Section>; }

const theses = [
  { title: "Developing Electrohydraulic System Solutions using Adaptive-Neuro-Sliding Mode Control and Vision Sensing", kind: "Ph.D. Dissertation · Jadavpur University", year: "2021", url: phdThesisAsset.url, file: "PhD_Thesis_ShouvikChaudhuri_2021.pdf" },
  { title: "Compact Pressurized Water Reactor Modelling", kind: "Master's Dissertation · Jadavpur University, carried out at BARC Mumbai", year: "2013", url: mastersThesisAsset.url, file: "Compact_Reactor_Modeling_2013_ShouvikChaudhuri.pdf" },
];
function Theses() { return <div className="grid gap-4 md:grid-cols-2">{theses.map(t=><article key={t.year} className="flex flex-col rounded-md border border-border bg-background p-6 transition-all hover:-translate-y-0.5 hover:border-primary hover:shadow-portrait"><p className="font-mono text-xs font-bold text-primary">{t.year}</p><h3 className="mt-3 font-display text-xl leading-snug">“{t.title}”</h3><p className="mt-3 flex-1 text-sm leading-6 text-muted-foreground">{t.kind}</p><div className="mt-5 flex flex-wrap gap-2"><Button asChild size="sm"><a href={t.url} download={t.file}><Download className="size-4" />Download</a></Button><Button asChild size="sm" variant="outline"><a href={t.url} target="_blank" rel="noreferrer"><ExternalLink className="size-4" />View</a></Button></div></article>)}</div>; }
function HighlightAuthors({ text }: { text: string }) { const parts=text.split("S. Chaudhuri"); return <>{parts.map((p,i)=><span key={`${p}-${i}`}>{p}{i<parts.length-1&&<strong className="text-primary">S. Chaudhuri</strong>}</span>)}</>; }
function Publications() {
  const { all: sitePublications } = useSitePublications();
  const { isOwner } = useSiteOwner();
  const categoryCounts=useMemo(()=>{ const c:Record<string,number>={All:sitePublications.length+theses.length,Journals:0,"Conference Proceedings":0,Books:0,"Book Chapters":0,Posters:0}; sitePublications.forEach(p=>{c[p.category]=(c[p.category]??0)+1}); c["Theses & Dissertations"]=theses.length; return c; },[sitePublications]);
  const [category,setCategory]=useState("All"); const [query,setQuery]=useState(""); const [year,setYear]=useState("All");
  const [topicFilter,setTopicFilter]=useState<{ label: string; keys: string[] } | null>(null);
  useEffect(() => {
    const applyTopicFilter = (event: Event) => {
      const detail = (event as CustomEvent<{ label: string; keys: string[] }>).detail;
      if (!detail) return;
      setCategory("All"); setYear("All"); setQuery(""); setTopicFilter(detail);
    };
    window.addEventListener(publicationFilterEvent, applyTopicFilter);
    return () => window.removeEventListener(publicationFilterEvent, applyTopicFilter);
  }, []);
  const years=useMemo(()=>Array.from(new Set(sitePublications.map(p=>p.year))).sort((a,b)=>b-a),[sitePublications]);
  const filtered=useMemo(()=>sitePublications.filter(p=>(!topicFilter||topicFilter.keys.includes(p.key))&&(category==="All"||p.category===category)&&(year==="All"||p.year===Number(year))&&`${p.authors} ${p.title} ${p.venue} ${p.doi??""} ${p.year}`.toLowerCase().includes(query.toLowerCase())),[category,query,topicFilter,year,sitePublications]);
  return <Section id="publications" eyebrow="Publications" title="Searchable body of work" muted><OwnerPanel isOwner={isOwner} /><div className="flex gap-2 overflow-x-auto pb-2" role="tablist" aria-label="Publication category">{Object.entries(categoryCounts).map(([c,n])=><Button key={c} size="sm" variant={category===c?"default":"outline"} onClick={()=>setCategory(c)} role="tab" aria-selected={category===c}>{c} <span className="opacity-60">{n}</span></Button>)}</div>{category==="Theses & Dissertations"?<div className="mt-6"><Theses /></div>:<><div className="mt-5 grid gap-3 sm:grid-cols-[1fr_150px_auto]"><label className="relative"><span className="sr-only">Search publications</span><Search className="absolute left-3 top-3 size-4 text-muted-foreground" /><input className="h-10 w-full rounded-md border border-input bg-background pl-10 pr-3 text-sm outline-none focus:ring-2 focus:ring-ring" value={query} onChange={e=>{setQuery(e.target.value);setTopicFilter(null)}} placeholder="Search title, author, venue or DOI" /></label><label><span className="sr-only">Filter by year</span><select className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm" value={year} onChange={e=>setYear(e.target.value)}><option>All</option>{years.map(y=><option key={y}>{y}</option>)}</select></label><Button variant="ghost" onClick={()=>{setQuery("");setYear("All");setCategory("All");setTopicFilter(null)}}><SlidersHorizontal className="size-4" />Clear</Button></div>{topicFilter&&<div className="mt-4 flex flex-wrap items-center gap-2"><span className="text-xs font-bold uppercase text-muted-foreground">Topic filter</span><Button variant="outline" size="sm" onClick={()=>setTopicFilter(null)} className="h-7 border-primary/30 bg-primary/5 text-primary hover:bg-primary hover:text-primary-foreground">{topicFilter.label}<X className="size-3" aria-hidden="true" /></Button></div>}<p className="mt-4 text-xs font-bold uppercase text-muted-foreground">{filtered.length} result{filtered.length===1?"":"s"}</p><div className="mt-4 space-y-3">{filtered.map((p,i)=><article className="rounded-md border border-border bg-background p-5 sm:p-6" key={`${p.title}-${p.year}`}><div className="grid gap-4 sm:grid-cols-[48px_1fr_auto]"><span className="font-mono text-xs text-muted-foreground">{String(i+1).padStart(2,'0')}</span><div className="min-w-0"><p className="text-sm leading-6 text-muted-foreground"><HighlightAuthors text={p.authors} /></p><h3 className="mt-2 font-display text-xl leading-snug">“{p.title}”</h3><p className="mt-3 text-sm font-semibold italic">{p.venue}</p><p className="mt-1 text-xs text-muted-foreground">{p.details}</p></div><div className="flex items-start sm:justify-end">{p.doi?<a href={`https://doi.org/${p.doi}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 rounded-full border border-primary/30 bg-primary/5 px-3 py-1.5 text-xs font-bold text-primary hover:bg-primary hover:text-primary-foreground">DOI <ExternalLink className="size-3" /></a>:p.url?<a href={p.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 rounded-full border border-primary/30 bg-primary/5 px-3 py-1.5 text-xs font-bold text-primary hover:bg-primary hover:text-primary-foreground">Link <ExternalLink className="size-3" /></a>:p.posterUrl?<a href={p.posterUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 rounded-full border border-primary/30 bg-primary/5 px-3 py-1.5 text-xs font-bold text-primary hover:bg-primary hover:text-primary-foreground"><FileText className="size-3" />Poster PDF</a>:<span className="rounded-full bg-muted px-3 py-1.5 text-xs text-muted-foreground">DOI not listed</span>}</div></div>{p.videos&&<div className="mt-4 flex flex-wrap gap-2 border-t border-border pt-4">{p.videos.map(v=><a key={v.label} href={v.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/5 px-3 py-1.5 text-xs font-bold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"><Youtube className="size-3.5" aria-hidden="true" />{v.label}</a>)}</div>}{p.galleryId&&<div className="mt-4 border-t border-border pt-4"><a href="#gallery" onClick={(e)=>{e.preventDefault();document.getElementById("gallery")?.scrollIntoView({behavior:"smooth",block:"start"});}} className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/5 px-3 py-1.5 text-xs font-bold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"><FileImage className="size-3.5" aria-hidden="true" />See the poster presentation photo in Career Moments</a></div>}</article>)}{filtered.length===0&&<div className="border border-dashed border-border py-16 text-center text-muted-foreground">No publications match these filters.</div>}</div></>}</Section>;
}

const masters=[['Flow-Controlled Underfloor Heating Using PCM-Assisted Flow Wall Systems','Bragi Sigurjónsson · 2026'],['Development of Trajectory Generation Algorithms for CNC Foam Cutting Machines','Arnas Serva · 2025'],['Autonomous Aerial Mapping and SLAM: A Drone-Based Approach for 3D Environmental Reconstruction','David Milošević · 2025'],['Design and Development of a Diesel Dosing Unit for Active Regeneration of DPF Filters in Exhaust After-Treatment Systems','Arfeen Ahmed Ali · 2025']];
const inCompanyProjects=[['Simulation of a Thermal Control System for a Greenhouse Integrated with a Sunwall','Bragi Sigurjónsson · 2026'],['Amfitrack EMF Data Fusion','Frej Karlinsky Scherfig · 2025'],['Stereo-vision using ESP32 boards','David Milošević · 2025'],['Verification and Validation of Custom Code Generation from Model-Based Design using Simulink','Jacob Thomas Puthukeril · 2023']];
const bachelors=[['Development of a Simulation-Based Sales Tool: Quantifying Efficiency Gains of PVG Nova vs. PVG 32','Jana Aly and Jakub Edward Brodzinski · 2026'],['Modelling and Control of a Time-Pressure Membrane Valve System for Pharmaceutical Filling','Einar Benjamin Jensen · 2026'],['Modelling and Control of Propeller-Drive Systems with Nonlinear Dynamics for Marine Applications','Laura Zanón Barney · 2026'],['Orientation Estimation and Control for Thruster-Assisted Wind Turbine Installation','Henrik Maarten Bongers · 2026'],['Active Yaw Control for Vehicle Handling and Stability with Torque Vectoring','Zofia Roza Gniewosz · 2025'],['Design and Development of a Semi-Active Magnetorheological Suspension for Automotive and Motorsport Applications','Lucas Fernández Schelstraete · 2024']];
const individualStudies=[['Active Disturbance Rejection Control for Attitude Stabilization of Aerodynamically Unstable Re-entry Capsules','Benjamin André Freij · 2026'],['Study on Magnetorheological Damper Design Optimization','Máximo Jitchi · 2026']];
function ThesisList({title,items}:{title:string;items:string[][]}) { return <div><h3 className="font-display text-2xl">{title} <span className="font-sans text-sm text-primary">{String(items.length).padStart(2,"0")}</span></h3><ol className="mt-5 space-y-4">{items.map(([name,person],i)=><li key={name} className="grid grid-cols-[24px_1fr] gap-3 text-sm"><span className="font-mono text-xs text-primary">{i+1}.</span><span><strong>{name}</strong><span className="mt-1 block text-muted-foreground">{person}</span></span></li>)}</ol></div>; }
const controlMiniprojectPhotos = [
  ["/assets/control-miniproject-02-title.jpg", "The Control Miniproject film title and wrist-mounted camera"],
  ["/assets/control-miniproject-03-manipulator.jpg", "Robotic manipulator during a visual servoing test"],
  ["/assets/control-miniproject-04-grasp.jpg", "Robot gripper grasping the target ball"],
  ["/assets/control-miniproject-08-ball-pickup.jpg", "Target ball positioned beneath the robot gripper"],
  ["/assets/control-miniproject-05-camera-check.jpg", "Matias checking the wrist-mounted camera"],
  ["/assets/control-miniproject-07-control-architecture.jpg", "Control-system architecture with robot experiment stills"],
  ["/assets/control-miniproject-06-vision-test.jpg", "Live computer-vision test with the target ball by David"],
  ["/assets/control-miniproject-01-team-work.jpg", "Robotic arm testing (in frame - Tarek and Shouvik)"],
] as const;
const controlMiniprojectMembers = [
  { name: "Matías Ramiro Cusicanqui Bejarano", url: "https://www.linkedin.com/in/mat%C3%ADas-ramiro-cusicanqui-bejarano-6a6707385/", role: "Project coordination, management, and documentation" },
  { name: "Tarek Zidan", url: "https://www.linkedin.com/in/tarek-zidan-tenz/", role: "AI-based impedance control and controller deployment" },
  { name: "Levi Fechete", url: "https://www.linkedin.com/in/levi-fechete-516415163/", role: "Digital twin development on Gazebo and robot setup" },
  { name: "David Torres", url: "https://www.linkedin.com/in/davidtorres-ethz/", role: "Model-based position control and manipulator kinematics" },
];

function ControlMiniproject() {
  const [selectedPhoto, setSelectedPhoto] = useState<number | null>(null);
  const selected = selectedPhoto === null ? null : controlMiniprojectPhotos[selectedPhoto];
  const swipe = useSwipeNav(
    () => setSelectedPhoto((current) => (current === null ? null : (current - 1 + controlMiniprojectPhotos.length) % controlMiniprojectPhotos.length)),
    () => setSelectedPhoto((current) => (current === null ? null : (current + 1) % controlMiniprojectPhotos.length)),
  );
  return <article id="control-miniproject" className="mt-12 scroll-mt-24 border-t border-border pt-8">
    <p className="font-mono text-xs font-bold uppercase text-primary">Extracurricular Project · Spring 2025</p>
    <h3 className="mt-2 font-display text-3xl font-bold">The Control Miniproject</h3>
    <p className="mt-1 text-sm font-semibold">Eye-in-hand visual servoing of a serial robotic manipulator</p>
    <p className="mt-4 max-w-4xl text-sm leading-7 text-muted-foreground">Four MSc Mechatronics students designed and built a camera-guided control system for a four-degree-of-freedom robot. Using live wrist-camera feedback and MATLAB/Simulink, the robot located, approached, grasped and lifted a coloured ball.</p>
    <dl className="mt-5 grid gap-6 text-sm sm:grid-cols-2">
      <div>
        <dt className="font-bold text-primary">Project members</dt>
        <ol className="mt-2 space-y-1.5">
          {controlMiniprojectMembers.map((member, i) => <li key={member.name} className="text-muted-foreground">
            <span className="flex gap-2"><span className="font-mono text-xs font-bold text-primary">{i + 1}.</span><a href={member.url} target="_blank" rel="noreferrer" className="font-bold text-foreground hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{member.name}</a></span>
            {member.role && <span className="mt-0.5 block pl-5 text-xs text-muted-foreground">{member.role}</span>}
          </li>)}
        </ol>
      </div>
      <div>
        <dt className="font-bold text-primary">Production &amp; Support</dt>
        <ol className="mt-2 space-y-1.5">
          <li className="text-muted-foreground"><span className="flex gap-2"><span className="font-mono text-xs font-bold text-primary">1.</span><span>Project Supervisor: <span className="font-bold text-foreground">Shouvik Chaudhuri</span></span></span><span className="mt-0.5 block pl-5 text-xs text-muted-foreground">Project conception and progress supervision</span></li>
          <li className="text-muted-foreground"><span className="flex gap-2"><span className="font-mono text-xs font-bold text-primary">2.</span><span>Video Production: <a href="https://www.linkedin.com/in/oliverjorgensen/" target="_blank" rel="noreferrer" className="font-bold text-foreground hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Oliver Vedby Jørgensen</a> with <a href="https://www.linkedin.com/in/mat%C3%ADas-ramiro-cusicanqui-bejarano-6a6707385/" target="_blank" rel="noreferrer" className="font-bold text-foreground hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Matías Ramiro Cusicanqui Bejarano</a></span></span><span className="mt-0.5 block pl-5 text-xs text-muted-foreground">Video conception, scripting, shooting and editing</span></li>
          <li className="text-muted-foreground"><span className="flex gap-2"><span className="font-mono text-xs font-bold text-primary">3.</span><span>Project Supporter: <a href="https://www.linkedin.com/in/hossein-ramezani-a07a2672/" target="_blank" rel="noreferrer" className="font-bold text-foreground hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Hossein Ramezani</a></span></span><span className="mt-0.5 block pl-5 text-xs text-muted-foreground">Lab-in-charge (Cyber Physical Lab)</span></li>
        </ol>
      </div>
    </dl>
    <div className="mt-5 flex flex-wrap gap-2">
      <Button asChild variant="outline" size="sm"><a href="https://www.youtube.com/watch?app=desktop&v=_I938Jcwo8s" target="_blank" rel="noreferrer"><Youtube className="size-4" />Project Video 1</a></Button>
      <Button asChild variant="outline" size="sm"><a href="https://www.youtube.com/watch?v=hUcPqrfgWH4" target="_blank" rel="noreferrer"><Youtube className="size-4" />Project Video 2</a></Button>
      <Button asChild variant="outline" size="sm"><a href="https://lnkd.in/p/dCdxTw6V" target="_blank" rel="noreferrer"><Linkedin className="size-4" />LinkedIn Post 1</a></Button>
      <Button asChild variant="outline" size="sm"><a href="https://lnkd.in/p/d75UzJ4U" target="_blank" rel="noreferrer"><Linkedin className="size-4" />LinkedIn Post 2</a></Button>
    </div>
    <p className="mt-3 text-xs text-muted-foreground">Matías appears in both project videos.</p>
    <div className="mt-6 flex snap-x gap-3 overflow-x-auto pb-3" aria-label="Control Miniproject photographs">
      {controlMiniprojectPhotos.map(([src, alt], index) => <button key={src} type="button" onClick={() => setSelectedPhoto(index)} className="group relative w-[17rem] shrink-0 snap-start overflow-hidden rounded-md border border-border bg-card text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:w-[21rem]" aria-label={`Enlarge photo ${index + 1}: ${alt}`}>
        <img src={src} alt={alt} className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
        <span className="absolute bottom-2 right-2 rounded-md bg-background/90 px-2 py-1 font-mono text-[10px] font-bold text-foreground shadow-sm">View {String(index + 1).padStart(2, "0")}</span>
      </button>)}
    </div>
    <Dialog open={selectedPhoto !== null} onOpenChange={(open) => { if (!open) setSelectedPhoto(null); }}>
      {selected && <DialogContent className="max-h-[92vh] w-[calc(100%-2rem)] max-w-6xl overflow-y-auto bg-background p-3 sm:p-5">
        <DialogTitle className="pr-10 font-display text-xl">The Control Miniproject</DialogTitle>
        <DialogDescription>{selected[1]}</DialogDescription>
        <div className="relative mt-2 touch-pan-y" {...swipe}>
          <img src={selected[0]} alt={selected[1]} className="max-h-[72vh] w-full rounded-md object-contain" />
          <Button type="button" variant="outline" size="icon" aria-label="Previous photo" onClick={() => setSelectedPhoto((selectedPhoto! - 1 + controlMiniprojectPhotos.length) % controlMiniprojectPhotos.length)} className="absolute left-2 top-1/2 -translate-y-1/2 bg-background/90 shadow-md"><ChevronLeft className="size-5" /></Button>
          <Button type="button" variant="outline" size="icon" aria-label="Next photo" onClick={() => setSelectedPhoto((selectedPhoto! + 1) % controlMiniprojectPhotos.length)} className="absolute right-2 top-1/2 -translate-y-1/2 bg-background/90 shadow-md"><ChevronRight className="size-5" /></Button>
          <p className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-md bg-background/90 px-2.5 py-1 font-mono text-xs font-bold text-foreground shadow-md">View {String(selectedPhoto! + 1).padStart(2, "0")} of {String(controlMiniprojectPhotos.length).padStart(2, "0")}</p>
        </div>
      </DialogContent>}
    </Dialog>
  </article>;
}
const courses: { code: string; text: string; url?: string; evalUrl?: string }[] = [
  { code: 'XCOS', text: 'Experimental Control Systems · MSc Mechatronics · 5 ECTS · Spring 2023–2025 · Lecturer', url: 'https://odin.sdu.dk/sitecore/index.php?a=fagbesk&id=115633&lang=en', evalUrl: '/assets/Experimental_Control_Systems_-_Teaching_Evaluations_F23-F25.pdf' },
  { code: 'EXT', text: 'Expert in Teams · BSc · 10 ECTS · Fall 2023–2025 · Teacher and Supervisor', evalUrl: '/assets/Expert_in_Teams_-_Teaching_Evaluations_E23-E25.pdf' },
  { code: 'SPRO4ME', text: 'Mechanical Semester Project, Hydraulic Power Systems · BSc · 10 ECTS · Spring 2025 · Co-lecturer' },
  { code: 'CoE1', text: 'Control Engineering 1 · BSc · 5 ECTS · Spring 2024 · Co-lecturer' },
];
const examRoles = [
  { role: "Examiner", subtitle: "Examiner for courses under own instruction", Icon: BadgeCheck, groups: [
    { level: "Bachelor's courses", Icon: GraduationCap, items: ["Expert in Teams (EXT)", "Semester Project in Mechanical Engineering (SPRO4ME)", "Control Engineering 1 (CoE1)"] },
    { level: "Master's courses", Icon: BookOpen, items: ["Experimental Control Systems (XCOS)"] },
  ]},
  { role: "Internal\nco-Examiner", subtitle: "Co\u2011examination of courses taught by fellow faculty", Icon: Users2, groups: [
    { level: "Master's courses", Icon: BookOpen, items: ["Statistical Signal Processing (SSP)", "Adaptive and Nonlinear Control (ANC)", "Fault-Tolerant Control (FTC)", "Multi-body Dynamics (MBD)"] },
  ]},
  { role: "Internal Assessor", subtitle: "Assessment of student projects and theses", Icon: ClipboardList, groups: [
    { level: "Evaluated work", Icon: FileText, items: ["In-company projects", "Final bachelor's projects", "Master's theses"] },
  ]},
];

function Teaching() { return <Section id="teaching" eyebrow="Teaching" title="Teaching & Supervision"><a href="#control-miniproject" className="group mb-8 flex flex-wrap items-center justify-between gap-3 rounded-md border border-primary/30 bg-primary/5 px-4 py-3 transition-colors hover:bg-primary hover:text-primary-foreground"><span className="flex items-center gap-2 text-sm font-bold text-primary group-hover:text-primary-foreground"><Sparkles className="size-4 shrink-0" aria-hidden="true" />Featured: The Control Miniproject</span><span className="flex items-center gap-1.5 text-xs font-semibold text-primary group-hover:text-primary-foreground">Jump to project <ChevronRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" /></span></a><div><div className="flex flex-wrap items-center justify-between gap-3"><h3 className="font-display text-2xl">Course Teaching</h3><Button asChild variant="outline" size="sm"><a href={teachingCertAsset.url} target="_blank" rel="noreferrer"><ExternalLink className="size-4" />View Certificate</a></Button></div><div className="mt-5 grid gap-4 md:grid-cols-2">{courses.map(c=>(<div key={c.code} className="rounded-md border border-border bg-background p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary hover:shadow-portrait"><p className="flex items-center gap-1.5 font-mono text-xs font-bold text-primary">{c.url?<a href={c.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:underline">{c.code}<ExternalLink className="size-3.5" aria-hidden="true" /></a>:c.code}</p><p className="mt-2 text-sm leading-6">{c.text}</p>{c.evalUrl&&<a href={c.evalUrl} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-1.5 rounded-md border border-primary/30 bg-primary/5 px-2.5 py-1 text-xs font-bold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"><FileText className="size-3.5" aria-hidden="true" />Teaching Evaluations</a>}</div>))}</div><p className="mt-5 text-sm text-muted-foreground">Teaching assistant: Control of Autonomous Systems (Autumn 2022) and Construct Mechatronics (Spring 2022).</p></div><div className="mt-14 border-t border-border pt-8"><h3 className="font-display text-3xl">Student Supervision</h3><p className="mt-2 text-sm text-muted-foreground">Four Master's dissertations, four In-Company projects, six Bachelor's projects and two Individual Studies.</p><div className="mt-8 grid gap-12 lg:grid-cols-2"><div><ThesisList title="Master's dissertations" items={masters}/><div className="mt-10"><ThesisList title="In Company Projects" items={inCompanyProjects}/></div></div><div><ThesisList title="Bachelor's projects" items={bachelors}/><div className="mt-10"><ThesisList title="Individual Studies" items={individualStudies}/></div></div></div><ControlMiniproject /></div><div className="mt-14 border-t border-border pt-8"><h3 className="font-display text-3xl">Examination &amp; Assessment</h3><p className="mt-2 text-sm text-muted-foreground">Examination and assessment duties at the University of Southern Denmark, as examiner for taught courses, internal co-examiner, and internal assessor for projects and theses.</p><div className="mt-8 grid gap-5 lg:grid-cols-3">{examRoles.map(r=>(<article key={r.role} className="flex flex-col rounded-md border border-border bg-card p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary hover:shadow-portrait"><div className="flex items-center gap-3"><span className="grid size-10 shrink-0 place-items-center rounded-full bg-primary/10 text-primary"><r.Icon className="size-5" aria-hidden="true" /></span><div><h4 className="whitespace-pre-line font-display text-lg font-bold leading-tight">{r.role}</h4><p className="text-xs text-muted-foreground">{r.subtitle}</p></div></div><div className="mt-5 space-y-4">{r.groups.map(g=>(<div key={g.level}><p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-primary/80"><g.Icon className="size-3.5 shrink-0" aria-hidden="true" />{g.level}</p><ul className="mt-2 space-y-1.5">{g.items.map((item)=>(<li key={item} className="flex items-start gap-1.5 text-sm leading-6"><span className="mt-2.5 size-1 shrink-0 rounded-full bg-primary/60" aria-hidden="true" />{item}</li>))}</ul></div>))}</div></article>))}</div></div></Section>; }

function Skills() { return <Section id="skills" eyebrow="Skills" title="Core Competencies" muted>
  <div>
    <h3 className="font-display text-2xl">Engineering &amp; Technical Competencies</h3>
    <div className="mt-5 grid gap-px overflow-hidden rounded-md border border-border bg-border md:grid-cols-2">{skills.map(([t,d])=><article className="bg-background p-6" key={t}><h3 className="text-sm font-extrabold text-primary">{t}</h3><p className="mt-3 text-sm leading-6 text-muted-foreground">{d}</p></article>)}</div>
  </div>
  <div className="mt-12 border-t border-border pt-8">
    <h3 className="font-display text-2xl">Languages &amp; Communication</h3>
    <div className="mt-6 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5">{languages.map((l)=>(<div key={l.name} className="group flex flex-col items-center rounded-xl border border-border bg-card/60 p-4 text-center transition-all hover:-translate-y-1 hover:border-primary hover:shadow-portrait"><div className="flex size-16 items-center justify-center rounded-full border-2 border-primary/40 bg-primary/5 font-display text-xl text-primary transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">{l.level}</div><p className="mt-3 text-sm font-semibold"><span className="mr-1.5" aria-hidden="true">{l.flag}</span>{l.name}</p><p className="mt-1 text-xs leading-5 text-muted-foreground">{l.note}</p>{l.certUrl && <a href={l.certUrl} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-1 rounded-md border border-primary/30 bg-primary/5 px-2.5 py-1 text-xs font-bold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"><ExternalLink className="size-3" aria-hidden="true" /> View Certificate</a>}</div>))}</div>
  </div>
</Section>; }

const reviews: [string, string][] = [['IEEE/ASME Transactions on Mechatronics','14'],['IEEE Transactions on Instrumentation and Measurement','10'],['IEEE Transactions on Vehicular Technology','9'],['IEEE I2MTC','6'],['IEEE Sensors Journal','3'],['Control Engineering Practice','3'],['Proc. IMechE, Part C','2'],['Computers and Electronics in Agriculture','2'],['IEEE JESTIE','2'],['Sādhanā','1'],['Journal of the Brazilian Society of Mechanical Sciences and Engineering','1'],['IEEE Open Journal of Instrumentation and Measurement','1'],['IEEE IAS Publications','1']];

type Language = { level: string; flag: string; name: string; note: string; certUrl?: string; certFile?: string };
const languages: readonly Language[] = [
  { level: "C1", flag: "\u{1F1EC}\u{1F1E7}", name: "English", note: "Professional (British Council certified)", certUrl: englishCertAsset.url, certFile: "British_Council_Certificate_2020.pdf" },
  { level: "C2", flag: "\u{1F1EE}\u{1F1F3}", name: "Hindi", note: "Native" },
  { level: "C2", flag: "\u{1F1EE}\u{1F1F3}", name: "Bengali", note: "Native" },
  { level: "A1", flag: "\u{1F1E9}\u{1F1F0}", name: "Danish", note: "Basic", certUrl: danishCertAsset.url, certFile: "Shouvik_Chaudvik_modultestbevis_3.1.pdf" },
  { level: "A0", flag: "\u{1F1E9}\u{1F1EA}", name: "German", note: "Beginner (Just started / In progress)" },
];


function Service() { return <Section id="service" eyebrow="Service" title="Professional standing and peer review"><div className="grid gap-10 lg:grid-cols-2"><div><h3 className="font-display text-2xl">Memberships & honours</h3><div className="mt-5 space-y-4">{[['Senior Member, IEEE','Elevated 2026 · member since 2016 · ID 90902393'],['Member, IET','ID 1101020475 · pursuing CEng status'],['Member & Chartered Engineer (India), IE(I)','ID M-1848040'],['Associate Member, INAE','Application under review, 2026'],['IEEE COVID-19 App Development Contest','Winner, 2020 · CovCov mobile application']].map(([a,b])=><div key={a} className="border-l-2 border-highlight pl-4"><p className="font-semibold">{a}</p><p className="text-sm text-muted-foreground">{b}</p></div>)}</div></div><PeerReviewPanel /></div></Section>; }
type PeerReviewData = { total: string; manuscripts: string; period: string; journals: [string, string][] };
const defaultPeerReview: PeerReviewData = { total: "55", manuscripts: "42", period: "September 2015–September 2026", journals: reviews };
function PeerReviewPanel() {
  const { isOwner } = useSiteOwner();
  const [data, setData] = useState<PeerReviewData>(defaultPeerReview);
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState({ total: "", manuscripts: "", period: "", journals: "" });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => { loadSiteSetting<PeerReviewData>("peer_review").then((v) => { if (v) setData(v); }); }, []);
  const startEdit = () => { setDraft({ total: data.total, manuscripts: data.manuscripts, period: data.period, journals: data.journals.map(([a, n]) => `${a} | ${n}`).join("\n") }); setError(""); setOpen(true); };
  const save = async () => {
    const journals = draft.journals.split("\n").map((l) => l.split("|").map((x) => x.trim())).filter((x) => x[0]).map((x) => [x[0], x[1] ?? ""] as [string, string]);
    const next = { total: draft.total.trim(), manuscripts: draft.manuscripts.trim(), period: draft.period.trim(), journals };
    setSaving(true); setError("");
    try { await saveSiteSetting("peer_review", next); setData(next); setOpen(false); } catch (e) { setError(e instanceof Error ? e.message : "Could not save"); } finally { setSaving(false); }
  };
  const field = "mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm";
  return <div>
    <div className="flex items-end justify-between gap-3"><h3 className="font-display text-2xl">Verified peer review</h3><p className="font-display text-4xl text-primary">{data.total}</p></div>
    <p className="mt-2 text-sm text-muted-foreground">Reviews of {data.manuscripts} manuscripts · {data.period}</p>
    {isOwner && <Button size="sm" variant="outline" className="mt-3" onClick={startEdit}>Edit peer review numbers</Button>}
    <div className="mt-5 divide-y divide-border border-y border-border">{data.journals.map(([a, n]) => <div key={a} className="grid grid-cols-[1fr_auto] gap-3 py-2.5 text-xs"><span>{a}</span><strong className="text-primary">{n}</strong></div>)}</div>
    <Dialog open={open} onOpenChange={setOpen}><DialogContent className="max-h-[90vh] overflow-y-auto">
      <DialogTitle>Edit verified peer review</DialogTitle>
      <DialogDescription>Changes are saved online and shown to all visitors.</DialogDescription>
      <div className="grid gap-3">
        <div className="grid grid-cols-2 gap-3"><label className="text-sm">Total reviews<input className={field} value={draft.total} onChange={(e) => setDraft({ ...draft, total: e.target.value })} /></label><label className="text-sm">Manuscripts<input className={field} value={draft.manuscripts} onChange={(e) => setDraft({ ...draft, manuscripts: e.target.value })} /></label></div>
        <label className="text-sm">Period<input className={field} value={draft.period} onChange={(e) => setDraft({ ...draft, period: e.target.value })} /></label>
        <label className="text-sm">Journals (one per line: Journal name | count)<textarea rows={10} className={field} value={draft.journals} onChange={(e) => setDraft({ ...draft, journals: e.target.value })} /></label>
        {error && <p className="text-sm text-destructive">{error}</p>}
        <div className="flex justify-end gap-2"><Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button><Button onClick={save} disabled={saving}>{saving ? "Saving…" : "Save"}</Button></div>
      </div>
    </DialogContent></Dialog>
  </div>;
}

type CareerMoment = { id: string; title: string; tag: string; src: string; alt: string; featured?: boolean; caption?: string; posterUrl?: string };
type MomentOverride = { title?: string; tag?: string; caption?: string };
const builtInCareerMoments: CareerMoment[] = [
  { id: "sdu-sonderborg", title: "SDU Sønderborg", tag: "Campus and Als Fjord · Maritime control research", src: sduBg.url, alt: "University of Southern Denmark campus beside Als Fjord", featured: true },
  { id: "tower-crane-demo", title: "Tower Crane Demo to Danfoss CEO Kim Fausing", tag: "Industrial demo · Danfoss leadership visit", src: craneDemoAsset.url, alt: "Live tower crane control demonstration presented to Danfoss CEO Kim Fausing" },
  { id: "cyber-physical-lab-2023", title: "Cyber Physical Lab", tag: "2023 · Teaching and research testbeds", src: cyberLabAsset.url, alt: "Cyber Physical Lab with control experiment testbeds at SDU" },
  { id: "boat-ride-svendborg-2022", title: "Demo Boat Ride at Svendborg", tag: "2022 · Maritime trials", src: boatRideAsset.url, alt: "Instrumented demonstration boat moored at Svendborg harbour during maritime trials" },
  { id: "student-defense-david-2025", title: "Masters Thesis Defense (David)", tag: "2025 · Supervision and mentorship", src: studentDefenseAsset.url, alt: "Master's thesis defense with supervisors and a drone platform" },
  { id: "sdu-farewell-2026", title: "SDU Farewell", tag: "February 2026 · Colleagues and research group", src: sduFarewellAsset.url, alt: "Farewell gathering with SDU colleagues and research group members" },
  { id: "phd-convocation-2023", title: "PhD Convocation, Degree Awarding Ceremony", tag: "2023 · Jadavpur University", src: phdConvocationAsset.url, alt: "PhD degree awarding ceremony at Jadavpur University" },
  { id: "masters-convocation-2013", title: "Master's Convocation, 58th Annual Convocation", tag: "2013 · Jadavpur University", src: mastersConvocationAsset.url, alt: "Receiving the master's degree at the 58th Annual Convocation of Jadavpur University" },
  { id: "section-dinner-2022", title: "1st Section Dinner", tag: "2022 · Section colleagues", src: sectionDinner2022Asset.url, alt: "First section dinner with department colleagues" },
  { id: "section-dinner-2024", title: "Section Dinner", tag: "2024 · Section colleagues", src: sectionDinner2024Asset.url, alt: "Section dinner with department colleagues in 2024" },
  { id: "section-lunch-2024", title: "Section Lunch", tag: "2024 · Section colleagues", src: sectionLunch2024Asset.url, alt: "Section lunch gathering with department colleagues in 2024" },
  { id: "systems-setup-lab-2026", title: "Systems Setup at Cyber Physical Lab", tag: "2026 · Lab infrastructure", src: systemsSetupLabAsset.url, alt: "Experimental systems set up inside the Cyber Physical Lab" },
  { id: "dinner-with-students", title: "Dinner with Students", tag: "Mentorship and student community", src: dinnerStudentsAsset.url, alt: "Dinner gathering with supervised students" },
  { id: "new-lab-setup-2026", title: "New Setup of Cyber Physical Lab", tag: "2026 · Research testbed expansion", src: newLabSetupAsset.url, alt: "New research testbed setup in the Cyber Physical Lab with colleagues" },
  { id: "poster-odense-2025", title: "Poster Presentation at Mini-Conference in Odense", tag: "2025 · SAFEMARVEL and AMCOSTAR presentation", src: posterOdenseAsset.url, alt: "Poster presentation of SAFEMARVEL and AMCOSTAR projects in Odense", posterUrl: "/assets/IMEDay_Poster_SAFEMARVEL_AMCOSTAR.pdf" },
  { id: "safemarvel-first-2024", title: "SAFEMARVEL 1st Biannual Meeting", tag: "2024 · Consortium milestone meeting", src: safemarvelFirstAsset.url, alt: "SAFEMARVEL consortium members at the first biannual meeting" },
  { id: "safemarvel-second-2025", title: "SAFEMARVEL 2nd Biannual Meeting", tag: "2025 · Consortium milestone meeting", src: safemarvelSecondAsset.url, alt: "SAFEMARVEL consortium members at the second biannual meeting" },
  { id: "scholars-bbq", title: "Scholars BBQ", tag: "Community and campus gathering", src: scholarsBbqAsset.url, alt: "Scholars barbecue gathering beside the campus waterfront" },
  { id: "defense-jana-jakub-2026", title: "Bachelor Project Presentation (Jana and Jakub)", tag: "2026 · Supervision and thesis defense", src: defenseJanaJakubAsset.url, alt: "Bachelor project presentation of Jana and Jakub with supervisors and industry partners" },
  { id: "defense-zofia-henrik-2025", title: "Bachelor Project Presentation (Zofia and Henrik)", tag: "2025 · Supervision and thesis defense", src: defenseZofiaHenrikAsset.url, alt: "Bachelor project presentation of Zofia and Henrik with the supervision panel" },
  { id: "ilmenau-supper", title: "Supper with Professors and Colleagues, TU Ilmenau", tag: "MSCA secondment and academic exchange", src: ilmenauSupperAsset.url, alt: "Supper with professors and colleagues during the TU Ilmenau secondment" },
];
const adminStorageKey = "shouvik-gallery-admin";
const maxPinned = 5;
// Permanent default pins, shown first for every visitor until an admin overrides them.
const defaultPinnedIds = ["sdu-sonderborg", "tower-crane-demo", "phd-convocation-2023", "cyber-physical-lab-2023", "sdu-farewell-2026"];

function CareerGallery() {
  const [moments, setMoments] = useState<CareerMoment[]>([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [imageData, setImageData] = useState("");
  const [imageName, setImageName] = useState("");
  const [title, setTitle] = useState("");
  const [tag, setTag] = useState("");
  const [error, setError] = useState("");
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [overrides, setOverrides] = useState<Record<string, MomentOverride>>({});
  const [pinnedIds, setPinnedIds] = useState<string[]>(defaultPinnedIds);
  const [pinNotice, setPinNotice] = useState("");
  const [shuffleSeed, setShuffleSeed] = useState(0);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editTag, setEditTag] = useState("");
  const [editCaption, setEditCaption] = useState("");

  useEffect(() => {
    void loadSiteSetting<Record<string, MomentOverride>>("career_overrides").then((v) => { if (v) setOverrides(v); });
    void loadSiteSetting<string[]>("career_pins").then((v) => { if (Array.isArray(v)) setPinnedIds(v.slice(0, maxPinned)); });
  }, []);

  useEffect(() => { setShuffleSeed(Math.floor(Math.random() * 4294967295) + 1); }, []);



  const togglePin = (id: string) => {
    setPinNotice("");
    const isPinned = pinnedIds.includes(id);
    if (!isPinned && pinnedIds.length >= maxPinned) {
      setPinNotice(`You can pin up to ${maxPinned} photos. Unpin one first.`);
      return;
    }
    const next = isPinned ? pinnedIds.filter((item) => item !== id) : [...pinnedIds, id];
    setPinnedIds(next);
    saveSiteSetting("career_pins", next).catch((e: Error) => setPinNotice(`Could not save pins: ${e.message}`));
  };

  useEffect(() => {
    const sync = () => setIsAdmin(window.localStorage.getItem(adminStorageKey) === "true");
    sync();
    window.addEventListener("shouvik-admin-changed", sync);
    return () => window.removeEventListener("shouvik-admin-changed", sync);
  }, []);

  const lockAdmin = () => { setDialogOpen(false); void ownerDb.auth.signOut(); };

  const loadOnlineMoments = async () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { data } = await (ownerDb as any).from("custom_career_moments").select("id, title, tag, src").order("created_at");
    if (data) setMoments((data as { id: string; title: string; tag: string; src: string }[]).map((m) => ({ ...m, alt: m.title })));
  };
  useEffect(() => { void loadOnlineMoments(); }, []);

  // One-time rescue: move photos saved in this browser (older local-only uploads) to the shared online gallery.
  useEffect(() => {
    if (!isAdmin) return;
    const legacyKey = "shouvik-career-moments";
    let legacy: { id?: string; title?: string; tag?: string; src?: string }[] = [];
    try { legacy = JSON.parse(window.localStorage.getItem(legacyKey) ?? "[]"); } catch { return; }
    const rows = legacy.filter((m) => m?.src && m.src.startsWith("data:")).map((m, i) => ({ id: m.id || `${Date.now()}-legacy-${i}`, title: m.title || "Career moment", tag: m.tag || "", src: m.src!, is_public: true }));
    if (!rows.length) return;
    void (async () => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const { error: upErr } = await (ownerDb as any).from("custom_career_moments").upsert(rows, { onConflict: "id", ignoreDuplicates: true });
      if (!upErr) { window.localStorage.removeItem(legacyKey); await loadOnlineMoments(); }
    })();
  }, [isAdmin]);


  useEffect(() => {
    if (!dialogOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") setDialogOpen(false); };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [dialogOpen]);


  const addPhoto = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleanTitle = title.trim();
    const cleanTag = tag.trim();
    if (!imageData) {
      setError("Choose a photo file to upload.");
      return;
    }
    if (!cleanTitle) {
      setError("Add a title or caption for this photo.");
      return;
    }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { error: saveError } = await (ownerDb as any).from("custom_career_moments").insert({ id: `${Date.now()}-${cleanTitle.slice(0, 20)}`, title: cleanTitle, tag: cleanTag, src: imageData, is_public: true });
    if (saveError) { setError(`Could not save the photo: ${saveError.message}`); return; }
    await loadOnlineMoments();
    setImageData(""); setImageName(""); setTitle(""); setTag(""); setError(""); setDialogOpen(false);
  };

  const allMoments = [...builtInCareerMoments, ...moments].map((moment) => {
    const override = overrides[moment.id];
    if (!override) return moment;
    return {
      ...moment,
      title: override.title ?? moment.title,
      tag: override.tag ?? moment.tag,
      caption: override.caption ?? moment.caption,
    };
  });

  const orderedMoments = useMemo(() => {
    const pinned = pinnedIds.map((id) => allMoments.find((moment) => moment.id === id)).filter((moment): moment is CareerMoment => Boolean(moment));
    const rest = allMoments.filter((moment) => !pinnedIds.includes(moment.id));
    if (shuffleSeed === 0) return [...pinned, ...rest];
    let seed = shuffleSeed;
    const random = () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; };
    for (let index = rest.length - 1; index > 0; index -= 1) {
      const swap = Math.floor(random() * (index + 1));
      const current = rest[index]!;
      rest[index] = rest[swap]!;
      rest[swap] = current;
    }
    return [...pinned, ...rest];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify(allMoments), pinnedIds, shuffleSeed]);

  const activeMoment = lightbox !== null ? orderedMoments[lightbox] : null;
  const swipe = useSwipeNav(
    () => setLightbox((current) => (current === null ? null : (current - 1 + orderedMoments.length) % orderedMoments.length)),
    () => setLightbox((current) => (current === null ? null : (current + 1) % orderedMoments.length)),
  );

  useEffect(() => {
    if (lightbox === null) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightbox(null);
      else if (event.key === "ArrowLeft") setLightbox((current) => (current === null ? null : (current - 1 + orderedMoments.length) % orderedMoments.length));
      else if (event.key === "ArrowRight") setLightbox((current) => (current === null ? null : (current + 1) % orderedMoments.length));
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [lightbox, orderedMoments.length]);

  const editingMoment = editingId ? orderedMoments.find((moment) => moment.id === editingId) ?? null : null;

  const openEditor = (moment: { id: string; title: string; tag?: string | undefined; caption?: string | undefined }) => {
    setLightbox(null);
    setEditingId(moment.id);
    setEditTitle(moment.title);
    setEditTag(moment.tag ?? "");
    setEditCaption(moment.caption ?? "");
  };

  const saveEdit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!editingId) return;
    const next = { ...overrides, [editingId]: { title: editTitle.trim(), tag: editTag.trim(), caption: editCaption.trim() } };
    setOverrides(next);
    saveSiteSetting("career_overrides", next).catch((e: Error) => window.alert(`Could not save: ${e.message}`));
    setEditingId(null);
  };

  const resetEdit = () => {
    if (!editingId) return;
    const next = { ...overrides };
    delete next[editingId];
    setOverrides(next);
    saveSiteSetting("career_overrides", next).catch((e: Error) => window.alert(`Could not save: ${e.message}`));
    setEditingId(null);
  };

  return <Section id="gallery" eyebrow="Career Gallery" title="Career Moments" muted>
    <div className="mb-6 flex flex-wrap items-center justify-end gap-2">
      {isAdmin ? <>
        <Button onClick={() => { setLightbox(null); setError(""); setDialogOpen(true); }}><ImagePlus className="size-4" aria-hidden="true" />Add Photo</Button>
        <Button variant="outline" size="sm" onClick={() => window.dispatchEvent(new Event(scholarSyncEvent))}><RefreshCw className="size-4" aria-hidden="true" />Sync Scholar</Button>
        <span role="status" className="inline-flex items-center gap-2 rounded-full border-2 border-primary bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary"><LockOpen className="size-3.5" aria-hidden="true" />Admin Mode Active</span>
        <Button variant="ghost" size="sm" className="text-muted-foreground" onClick={lockAdmin}><Lock className="size-4" aria-hidden="true" />Sign out</Button>
      </> : null}
    </div>
    {isAdmin && <p className="mb-4 text-right text-xs text-muted-foreground">{pinnedIds.length} of {maxPinned} photos pinned to the top.{pinNotice && <span className="ml-2 font-semibold text-destructive">{pinNotice}</span>}</p>}
    <div className="grid auto-rows-[220px] gap-4 md:grid-cols-3">
      {orderedMoments.map((moment, index) => (
        <figure
          key={moment.id}
          role="button"
          tabIndex={0}
          aria-label={`Open ${moment.title} in lightbox`}
          className={cn("group relative overflow-hidden rounded-2xl border border-border bg-card cursor-zoom-in transition-shadow hover:ring-2 hover:ring-primary/40 focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none", moment.featured ? "md:col-span-2 md:row-span-2" : index % 3 === 1 ? "md:row-span-2" : "")}
          onClick={() => setLightbox(index)}
          onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); setLightbox(index); } }}
        >
          <img src={moment.src} alt={moment.alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
          {isAdmin && <div className="absolute right-3 top-3 z-20 flex flex-wrap justify-end gap-2">
            <Button variant="outline" size="sm" aria-pressed={pinnedIds.includes(moment.id)} aria-label={pinnedIds.includes(moment.id) ? `Unpin ${moment.title}` : `Pin ${moment.title}`} className={cn("border-2 shadow-drawer", pinnedIds.includes(moment.id) ? "border-primary bg-primary text-primary-foreground hover:bg-primary" : "border-primary bg-card text-foreground hover:bg-card")} onClick={(event) => { event.stopPropagation(); togglePin(moment.id); }}>{pinnedIds.includes(moment.id) ? <PinOff className="size-4" aria-hidden="true" /> : <Pin className="size-4" aria-hidden="true" />}{pinnedIds.includes(moment.id) ? "Unpin" : "Pin"}</Button>
            <Button variant="outline" size="sm" aria-label={`Edit details for ${moment.title}`} className="border-2 border-primary bg-card text-foreground shadow-drawer hover:bg-card" onClick={(event) => { event.stopPropagation(); openEditor(moment); }}><Pencil className="size-4" aria-hidden="true" />Edit</Button>
          </div>}
          {!isAdmin && pinnedIds.includes(moment.id) && <span className="absolute right-3 top-3 z-20 inline-flex items-center gap-1 rounded-full bg-overlay px-2.5 py-1 text-xs font-semibold text-primary-foreground"><Pin className="size-3" aria-hidden="true" />Pinned</span>}
          <figcaption className="absolute inset-x-0 bottom-0 bg-overlay px-5 py-4 text-primary-foreground backdrop-blur-sm"><p className="font-display text-xl">{moment.title}</p>{moment.tag && <p className="mt-1 text-xs opacity-80">{moment.tag}</p>}{moment.caption && <p className="mt-1 text-xs opacity-70">{moment.caption}</p>}{moment.posterUrl && <a href={moment.posterUrl} target="_blank" rel="noreferrer" onClick={(event)=>event.stopPropagation()} className="mt-2.5 inline-flex items-center gap-1.5 rounded-full border border-white/40 bg-white/10 px-2.5 py-1 text-xs font-bold text-primary-foreground transition-colors hover:bg-white/25"><FileText className="size-3" aria-hidden="true" />View poster (PDF)</a>}</figcaption>
        </figure>
      ))}
    </div>

    {dialogOpen && <div className="fixed inset-0 z-[70] grid place-items-center p-4">
      <Button variant="ghost" aria-label="Close add photo dialog" className="absolute inset-0 h-auto w-full rounded-none bg-overlay hover:bg-overlay" onClick={() => setDialogOpen(false)} />
      <div role="dialog" aria-modal="true" aria-labelledby="add-photo-title" className="relative z-10 w-full max-w-lg rounded-xl border border-border bg-background p-6 shadow-drawer">
        <div className="flex items-start justify-between gap-4"><div><h3 id="add-photo-title" className="font-display text-2xl">Add a career photo</h3><p className="mt-1 text-sm text-muted-foreground">Upload a photo from your device to this gallery.</p></div><Button variant="ghost" size="icon" onClick={() => setDialogOpen(false)} aria-label="Close dialog"><X className="size-5" /></Button></div>
        <form className="mt-6 space-y-4" onSubmit={addPhoto}>
          <label className="block text-sm font-semibold">Photo file<input type="file" required accept="image/*" onChange={(event) => {
            const file = event.target.files?.[0];
            if (!file) { setImageData(""); setImageName(""); return; }
            setError("");
            const reader = new FileReader();
            reader.onload = () => {
              const result = typeof reader.result === "string" ? reader.result : "";
              const img = new Image();
              img.onload = () => {
                const maxSide = 1600;
                const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
                const canvas = document.createElement("canvas");
                canvas.width = Math.round(img.width * scale);
                canvas.height = Math.round(img.height * scale);
                const ctx = canvas.getContext("2d");
                if (!ctx) { setImageData(result); setImageName(file.name); return; }
                ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
                setImageData(canvas.toDataURL("image/jpeg", 0.82));
                setImageName(file.name);
              };
              img.onerror = () => setError("That file could not be read as an image.");
              img.src = result;
            };
            reader.onerror = () => setError("That file could not be read.");
            reader.readAsDataURL(file);
          }} className="mt-2 block w-full cursor-pointer rounded-md border border-input bg-background px-3 py-2 text-sm file:mr-3 file:rounded-md file:border-0 file:bg-primary file:px-3 file:py-1.5 file:text-sm file:font-semibold file:text-primary-foreground" /></label>
          {imageName && <p className="text-xs text-muted-foreground">Selected: {imageName}</p>}
          <label className="block text-sm font-semibold">Title or caption<input required maxLength={100} value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Research testbed demonstration" className="mt-2 h-10 w-full rounded-md border border-input bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring" /></label>
          <label className="block text-sm font-semibold">Year or tag <span className="font-normal text-muted-foreground">(optional)</span><input maxLength={60} value={tag} onChange={(event) => setTag(event.target.value)} placeholder="2025 · SDU Laboratory" className="mt-2 h-10 w-full rounded-md border border-input bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring" /></label>
          {error && <p role="alert" className="text-sm font-semibold text-destructive">{error}</p>}
          <div className="flex justify-end gap-2 pt-2"><Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button><Button type="submit"><ImagePlus className="size-4" />Add Photo</Button></div>
        </form>
      </div>
    </div>}
    {activeMoment && (
      <div
        className="fixed inset-0 z-[80] grid touch-pan-y place-items-center bg-black/92 p-4 pt-20 backdrop-blur-sm lg:pt-4"
        onClick={(event) => { if (event.target === event.currentTarget) setLightbox(null); }}
        {...swipe}
        role="dialog"
        aria-modal="true"
        aria-label={`${activeMoment.title} lightbox`}
      >
        <Button variant="ghost" size="icon" className="absolute right-4 top-20 z-10 text-white hover:bg-white/10 lg:top-4" onClick={() => setLightbox(null)} aria-label="Close lightbox"><X className="size-7" /></Button>
        {orderedMoments.length > 1 && <>
          <Button type="button" variant="outline" size="icon" aria-label="Previous photo" className="absolute left-2 top-1/2 z-10 -translate-y-1/2 bg-background/90 shadow-md lg:left-4" onClick={() => setLightbox((current) => (current === null ? null : (current - 1 + orderedMoments.length) % orderedMoments.length))}><ChevronLeft className="size-5" /></Button>
          <Button type="button" variant="outline" size="icon" aria-label="Next photo" className="absolute right-2 top-1/2 z-10 -translate-y-1/2 bg-background/90 shadow-md lg:right-4" onClick={() => setLightbox((current) => (current === null ? null : (current + 1) % orderedMoments.length))}><ChevronRight className="size-5" /></Button>
        </>}
        <div className="flex max-h-full w-full max-w-6xl flex-col items-center gap-5">
          <img src={activeMoment.src} alt={activeMoment.alt} className="max-h-[70vh] w-auto max-w-full rounded-xl object-contain shadow-2xl lg:max-h-[78vh]" />
          <div className="max-w-2xl text-center text-white">
            <p className="text-xs font-bold uppercase tracking-widest opacity-70">{(lightbox ?? 0) + 1} / {orderedMoments.length}</p>
            <p className="font-display text-2xl">{activeMoment.title}</p>
            {activeMoment.tag && <p className="mt-1.5 text-sm font-medium opacity-80">{activeMoment.tag}</p>}
            {activeMoment.caption && <p className="mt-2 text-sm opacity-75">{activeMoment.caption}</p>}{activeMoment.posterUrl && <a href={activeMoment.posterUrl} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-white/40 bg-white/10 px-3 py-1.5 text-xs font-bold text-white transition-colors hover:bg-white/25"><FileText className="size-3.5" aria-hidden="true" />View poster (PDF)</a>}
            {isAdmin && <Button variant="outline" size="sm" className="mt-4 bg-background/90" onClick={() => openEditor(activeMoment)}><Pencil className="size-4" aria-hidden="true" />Edit details</Button>}
          </div>
        </div>
      </div>
    )}
    {editingMoment && <div className="fixed inset-0 z-[90] grid place-items-center p-4">
      <Button variant="ghost" aria-label="Close edit photo dialog" className="absolute inset-0 h-auto w-full rounded-none bg-overlay hover:bg-overlay" onClick={() => setEditingId(null)} />
      <div role="dialog" aria-modal="true" aria-labelledby="edit-photo-title" className="relative z-10 w-full max-w-lg rounded-xl border border-border bg-background p-6 shadow-drawer">
        <div className="flex items-start justify-between gap-4"><div><h3 id="edit-photo-title" className="font-display text-2xl">Edit Photo Details</h3><p className="mt-1 text-sm text-muted-foreground">Update the text shown on this moment.</p></div><Button variant="ghost" size="icon" onClick={() => setEditingId(null)} aria-label="Close dialog"><X className="size-5" /></Button></div>
        <form className="mt-6 space-y-4" onSubmit={saveEdit}>
          <label className="block text-sm font-semibold">Title<input required maxLength={120} value={editTitle} onChange={(event) => setEditTitle(event.target.value)} className="mt-2 h-10 w-full rounded-md border border-input bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring" /></label>
          <label className="block text-sm font-semibold">Year or tag<input maxLength={80} value={editTag} onChange={(event) => setEditTag(event.target.value)} className="mt-2 h-10 w-full rounded-md border border-input bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring" /></label>
          <label className="block text-sm font-semibold">Caption<textarea maxLength={280} rows={3} value={editCaption} onChange={(event) => setEditCaption(event.target.value)} className="mt-2 w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring" /></label>
          <div className="flex flex-wrap justify-end gap-2 pt-2"><Button type="button" variant="ghost" onClick={resetEdit}>Reset to default</Button><Button type="button" variant="outline" onClick={() => setEditingId(null)}>Cancel</Button><Button type="submit">Save changes</Button></div>
        </form>
      </div>
    </div>}
  </Section>;
}

const downloadCards = [
  { title: "Academic CV", note: "Complete academic record", meta: "Updated 28 September 2026 · PDF", url: cvAsset.url, file: "Shouvik_Chaudhuri_Academic_CV.pdf" },
  { title: "Complete List of Publications", note: "All journal, conference, book and chapter entries ·", meta: "Updated 27 September 2026 · PDF", url: pubListAsset.url, file: "Shouvik_Chaudhuri_Publication_List.pdf" },
];

function Downloads() {
  const [isAdmin, setIsAdmin] = useState(false);
  const [docOverrides, setDocOverrides] = useState<Record<string, string>>({});
  const [uploadError, setUploadError] = useState("");

  const loadDocs = async () => {
    const stored = await loadSiteSetting<Record<string, string>>("document_paths");
    const next: Record<string, string> = {};
    for (const [title, path] of Object.entries(stored ?? {})) { const url = await siteDocumentUrl(path); if (url) next[title] = url; }
    setDocOverrides(next);
  };

  useEffect(() => {
    const sync = () => setIsAdmin(window.localStorage.getItem(adminStorageKey) === "true");
    sync(); void loadDocs();
    window.addEventListener("shouvik-admin-changed", sync);
    return () => window.removeEventListener("shouvik-admin-changed", sync);
  }, []);

  const handleUpload = async (title: string, file: File | undefined) => {
    setUploadError("");
    if (!file) return;
    if (file.type !== "application/pdf") { setUploadError("Please choose a PDF file."); return; }
    try {
      const path = await uploadSiteDocument(file, title === "Academic CV" ? "cv" : "publication-list");
      const stored = (await loadSiteSetting<Record<string, string>>("document_paths")) ?? {};
      await saveSiteSetting("document_paths", { ...stored, [title]: path });
      await loadDocs();
    } catch (error) { setUploadError(error instanceof Error ? `Upload failed: ${error.message}` : "Upload failed."); }
  };

  const resetDoc = async (title: string) => {
    const stored = (await loadSiteSetting<Record<string, string>>("document_paths")) ?? {};
    delete stored[title];
    await saveSiteSetting("document_paths", stored);
    await loadDocs();
  };

  return <Section id="downloads" eyebrow="Downloads" title="Documents" muted>
    {isAdmin && <p className="mb-4 text-right text-xs text-muted-foreground">Admin mode: upload a replacement PDF for either document.{uploadError && <span className="ml-2 font-semibold text-destructive">{uploadError}</span>}</p>}
    <div className="grid gap-4 md:grid-cols-2">{downloadCards.map(d => {
      const url = docOverrides[d.title] ?? d.url;
      return <article key={d.title} className="flex flex-col rounded-md border border-border bg-background p-7 transition-all hover:-translate-y-0.5 hover:border-primary hover:shadow-portrait">
        <FileText className="size-7 text-primary" aria-hidden="true" />
        <h3 className="mt-4 font-display text-2xl">{d.title}</h3>
        <p className="mt-2 flex-1 text-sm leading-6 text-muted-foreground">{d.note}{docOverrides[d.title] && <span className="ml-1 font-semibold text-primary">(updated upload)</span>}<br /><span className="block">{d.meta}</span></p>
        <div className="mt-6 flex flex-wrap items-center gap-2">
          <Button asChild className="w-fit"><a href={url} download={d.file}><Download className="size-4" />Download PDF</a></Button>
          {isAdmin && <>
            <Button asChild variant="outline" size="sm" className="w-fit cursor-pointer">
              <label>Upload new PDF<input type="file" accept="application/pdf" className="sr-only" onChange={(e) => { handleUpload(d.title, e.target.files?.[0]); e.target.value = ""; }} /></label>
            </Button>
            {docOverrides[d.title] && <Button variant="ghost" size="sm" onClick={() => resetDoc(d.title)}>Reset to default</Button>}
          </>}
        </div>
      </article>;
    })}</div>
  </Section>;
}

function Contact() { return <Section id="contact" eyebrow="Contact" title="Connect and collaborate"><div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr]"><div><p className="max-w-md text-lg leading-8 text-muted-foreground">For research collaboration, academic opportunities and technical discussions in dynamics and control.</p><Button asChild className="mt-7"><a href="mailto:svk.chaudhuri@gmail.com"><Mail className="size-4" />Send an email</a></Button><div className="mt-7 space-y-2 text-sm"><p>+91 90380 43252</p><p>Kolkata, India</p></div></div><div className="grid gap-3 sm:grid-cols-2">{brandLinks.map(link=>{const inner=<><span className="grid size-11 shrink-0 place-items-center rounded-md border border-border bg-card"><BrandMark link={link} className="size-6" /></span><span className="min-w-0"><span className="flex items-center gap-1.5 text-sm font-bold">{link.label}{link.url&&<ExternalLink className="size-3.5 text-muted-foreground group-hover:text-primary" />}</span><span className="mt-0.5 block break-all text-xs text-muted-foreground">{link.value}</span></span></>;return link.url?<a key={link.label} href={link.url} target="_blank" rel="noreferrer" className="group flex items-center gap-3 rounded-md border border-border p-4 transition-all hover:-translate-y-0.5 hover:border-primary hover:shadow-portrait">{inner}</a>:<div key={link.label} className="flex items-center gap-3 rounded-md border border-border p-4">{inner}</div>;})}</div></div><footer className="mt-20 border-t border-border pt-6 text-xs text-muted-foreground">© 2026 Shouvik Chaudhuri, Ph.D. · Academic portfolio</footer></Section>; }