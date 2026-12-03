import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  Laptop,
  Printer,
  Cable,
  Droplets,
  PenTool,
  Truck,
  BadgePercent,
  PackageCheck,
  Headphones,
  Clock,
  ShieldCheck,
  Building2,
  Phone,
  Mail,
  MessageCircle,
  MapPin,
  Check,
  ChevronDown,
} from "lucide-react";
import heroImg from "@/assets/hero-materiel.jpg";
import bureauImg from "@/assets/bureau-entreprise.jpg";

const WHATSAPP = "https://wa.me/212600000000";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Hpnet — Matériel informatique & fournitures de bureau au Maroc" },
      {
        name: "description",
        content:
          "PC, imprimantes, consommables et fournitures de bureau au Maroc. Prix compétitifs, stock disponible, livraison nationale. Devis rapide par WhatsApp.",
      },
      {
        property: "og:title",
        content: "Hpnet — Matériel informatique & fournitures de bureau au Maroc",
      },
      {
        property: "og:description",
        content:
          "Équipez votre entreprise : ordinateurs, imprimantes, consommables et fournitures. Devis en moins de 24h, livraison partout au Maroc.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Landing,
});

const categories = [
  {
    icon: Laptop,
    title: "Ordinateurs",
    desc: "PC de bureau, laptops pro, stations de travail et écrans.",
  },
  {
    icon: Cable,
    title: "Accessoires",
    desc: "Claviers, souris, sacoches, câbles, disques et réseau.",
  },
  {
    icon: Printer,
    title: "Imprimantes",
    desc: "Jet d'encre, laser, multifonctions et scanners.",
  },
  {
    icon: Droplets,
    title: "Consommables",
    desc: "Cartouches, toners, papier et pièces d'origine.",
  },
  {
    icon: PenTool,
    title: "Fournitures de bureau",
    desc: "Papeterie, classement, archivage et petit matériel.",
  },
  {
    icon: PackageCheck,
    title: "Packs équipement",
    desc: "Solutions clé en main pour un poste ou un open space.",
  },
];

const avantages = [
  { icon: BadgePercent, title: "Prix compétitifs", desc: "Tarifs négociés et remises dégressives sur les volumes." },
  { icon: Truck, title: "Livraison rapide", desc: "Expédition partout au Maroc, souvent sous 24 à 72h." },
  { icon: PackageCheck, title: "Produits en stock", desc: "Un large catalogue disponible immédiatement." },
  { icon: Headphones, title: "Conseil client", desc: "On vous aide à choisir le matériel adapté à votre budget." },
];

const benefices = [
  { icon: Clock, title: "Gain de temps", desc: "Un seul interlocuteur pour tout votre matériel et vos fournitures." },
  { icon: Check, title: "Simplicité", desc: "Devis clair, commande rapide, facture conforme." },
  { icon: ShieldCheck, title: "Fiabilité", desc: "Marques reconnues, produits garantis, suivi de commande." },
];

const packs = [
  {
    name: "Pack Bureau Complet",
    pitch: "Idéal nouveau poste de travail",
    items: ["PC ou laptop pro", "Écran + clavier + souris", "Onduleur", "Kit papeterie de démarrage"],
  },
  {
    name: "Pack Impression",
    pitch: "Pour les équipes qui impriment beaucoup",
    items: ["Imprimante multifonction", "Toners de rechange", "Papier A4 (5 ramettes)", "Installation & conseils"],
  },
  {
    name: "Pack Entreprise 10 postes",
    pitch: "Équipement d'un open space",
    items: ["10 postes complets", "Imprimante réseau", "Consommables 6 mois", "Tarif dégressif négocié"],
  },
];

const faqs = [
  {
    q: "Livrez-vous partout au Maroc ?",
    a: "Oui, nous livrons dans toutes les villes du Maroc. Les délais habituels sont de 24 à 72h selon la destination et la disponibilité du produit.",
  },
  {
    q: "Les produits sont-ils en stock ?",
    a: "La majorité de notre catalogue est disponible immédiatement. Pour les commandes spécifiques ou en grande quantité, nous vous confirmons le délai exact avec le devis.",
  },
  {
    q: "Comment obtenir un devis ?",
    a: "Envoyez-nous votre liste de besoins par WhatsApp, par email ou via le formulaire. Vous recevez un devis chiffré en moins de 24h ouvrées.",
  },
  {
    q: "Quels moyens de paiement acceptez-vous ?",
    a: "Espèces, virement bancaire et chèque. Pour les entreprises et administrations, nous établissons devis, bon de livraison et facture.",
  },
  {
    q: "Travaillez-vous avec les écoles et administrations ?",
    a: "Oui. Nous répondons aux demandes de devis administratifs et gérons le réapprovisionnement régulier des établissements.",
  },
];

function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        <Hero />
        <Categories />
        <Avantages />
        <Entreprises />
        <Packs />
        <Benefices />
        <CtaBand />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <a href="#top" className="font-display text-xl font-extrabold tracking-tight">
          Hp<span className="text-primary">net</span>
        </a>
        <nav className="hidden items-center gap-7 text-sm text-muted-foreground md:flex">
          <a href="#produits" className="transition-colors hover:text-primary">Produits</a>
          <a href="#entreprises" className="transition-colors hover:text-primary">Entreprises</a>
          <a href="#packs" className="transition-colors hover:text-primary">Packs</a>
          <a href="#faq" className="transition-colors hover:text-primary">FAQ</a>
          <a href="#contact" className="transition-colors hover:text-primary">Contact</a>
        </nav>
        <div className="flex items-center gap-2">
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90 sm:inline-flex"
          >
            <MessageCircle className="size-4" /> WhatsApp
          </a>
          <a
            href="#contact"
            className="inline-flex items-center rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            Demander un devis
          </a>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="bg-hero-gradient text-primary-foreground">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:py-24 lg:grid-cols-2">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-primary-foreground/15 px-3 py-1 text-xs font-semibold uppercase tracking-wide">
            <Truck className="size-3.5" /> Livraison partout au Maroc
          </span>
          <h1 className="mt-5 text-4xl font-extrabold leading-tight md:text-5xl">
            Tout votre matériel informatique et bureau, au meilleur prix.
          </h1>
          <p className="mt-4 max-w-xl text-base text-primary-foreground/85 md:text-lg">
            PC, imprimantes, consommables et fournitures — en stock, livrés rapidement partout au
            Maroc. Devis en moins de 24h.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#contact"
              className="inline-flex items-center rounded-xl bg-primary-foreground px-6 py-3 text-sm font-semibold text-primary shadow-lift transition-transform hover:-translate-y-0.5"
            >
              Demander un devis
            </a>
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground transition-transform hover:-translate-y-0.5"
            >
              <MessageCircle className="size-4" /> Contact WhatsApp
            </a>
          </div>
          <ul className="mt-8 grid gap-2 text-sm text-primary-foreground/85 sm:grid-cols-3">
            {["Prix compétitifs", "Produits en stock", "Conseil gratuit"].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <Check className="size-4" /> {t}
              </li>
            ))}
          </ul>
        </div>
        <div className="overflow-hidden rounded-2xl shadow-lift">
          <img
            src={heroImg}
            alt="Ordinateurs, imprimante et fournitures de bureau"
            width={1536}
            height={1024}
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}

function SectionTitle({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="text-xs font-semibold uppercase tracking-widest text-primary">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-bold md:text-4xl">{title}</h2>
      {sub ? <p className="mt-3 text-muted-foreground">{sub}</p> : null}
    </div>
  );
}

function Categories() {
  return (
    <section id="produits" className="bg-soft-gradient py-20">
      <div className="mx-auto max-w-6xl px-5">
        <SectionTitle
          eyebrow="Nos produits"
          title="Un catalogue complet pour équiper vos bureaux"
          sub="Du poste de travail à la papeterie, tout au même endroit."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="group rounded-2xl border border-border bg-card p-6 shadow-card transition-transform hover:-translate-y-1"
            >
              <div className="inline-flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon className="size-5" />
              </div>
              <h3 className="mt-4 text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
              <a
                href="#contact"
                className="mt-4 inline-block text-sm font-semibold text-primary hover:underline"
              >
                Demander les prix →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Avantages() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-6xl px-5">
        <SectionTitle eyebrow="Nos offres" title="Pourquoi acheter chez Hpnet" />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {avantages.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="rounded-2xl bg-secondary p-6">
              <Icon className="size-6 text-primary" />
              <h3 className="mt-4 font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Entreprises() {
  return (
    <section id="entreprises" className="bg-secondary/60 py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 lg:grid-cols-2">
        <div className="overflow-hidden rounded-2xl shadow-card">
          <img
            src={bureauImg}
            alt="Bureau d'entreprise équipé"
            loading="lazy"
            width={1280}
            height={960}
            className="h-full w-full object-cover"
          />
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">Solutions B2B</p>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">
            Entreprises, PME, écoles et administrations
          </h2>
          <p className="mt-4 text-muted-foreground">
            Nous équipons vos locaux et assurons votre réapprovisionnement régulier, avec des tarifs
            adaptés au volume et une facturation conforme.
          </p>
          <ul className="mt-6 space-y-3 text-sm">
            {[
              "Équipement complet de bureaux et open spaces",
              "Contrat de réapprovisionnement (consommables & papeterie)",
              "Devis administratifs, bons de livraison et factures",
              "Remises dégressives sur les commandes en volume",
            ].map((t) => (
              <li key={t} className="flex gap-3">
                <Building2 className="mt-0.5 size-4 shrink-0 text-primary" />
                <span>{t}</span>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            className="mt-8 inline-flex items-center rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            Demander une offre entreprise
          </a>
        </div>
      </div>
    </section>
  );
}

function Packs() {
  return (
    <section id="packs" className="py-20">
      <div className="mx-auto max-w-6xl px-5">
        <SectionTitle
          eyebrow="Packs prêts à commander"
          title="Gagnez du temps avec nos packs"
          sub="Des ensembles pensés pour équiper vite et bien, ajustables à votre budget."
        />
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {packs.map((p, i) => (
            <div
              key={p.name}
              className={`rounded-2xl border p-7 transition-transform hover:-translate-y-1 ${
                i === 1
                  ? "border-primary bg-card shadow-lift"
                  : "border-border bg-card shadow-card"
              }`}
            >
              <h3 className="text-lg font-semibold">{p.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{p.pitch}</p>
              <ul className="mt-5 space-y-2 text-sm">
                {p.items.map((it) => (
                  <li key={it} className="flex gap-2">
                    <Check className="mt-0.5 size-4 shrink-0 text-accent" />
                    {it}
                  </li>
                ))}
              </ul>
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
              >
                <MessageCircle className="size-4" /> Demander le prix
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Benefices() {
  return (
    <section className="bg-soft-gradient py-20">
      <div className="mx-auto max-w-6xl px-5">
        <SectionTitle eyebrow="Vos bénéfices" title="Un fournisseur simple et fiable" />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {benefices.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="rounded-2xl border border-border bg-card p-7 shadow-card">
              <Icon className="size-6 text-primary" />
              <h3 className="mt-4 font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 grid gap-4 rounded-2xl border border-border bg-card p-8 text-center sm:grid-cols-3">
          {[
            ["+1000", "références disponibles"],
            ["24h", "pour recevoir votre devis"],
            ["Maroc", "livraison nationale"],
          ].map(([k, v]) => (
            <div key={v}>
              <p className="text-3xl font-extrabold text-primary">{k}</p>
              <p className="mt-1 text-sm text-muted-foreground">{v}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CtaBand() {
  return (
    <section className="bg-hero-gradient py-16 text-primary-foreground">
      <div className="mx-auto flex max-w-4xl flex-col items-center px-5 text-center">
        <h2 className="text-3xl font-bold md:text-4xl">Besoin d'un prix aujourd'hui ?</h2>
        <p className="mt-3 max-w-xl text-primary-foreground/85">
          Envoyez votre liste de besoins sur WhatsApp : réponse rapide, prix clairs, stock confirmé.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-accent px-7 py-3.5 text-sm font-semibold text-accent-foreground transition-transform hover:-translate-y-0.5"
          >
            <MessageCircle className="size-4" /> Écrire sur WhatsApp
          </a>
          <a
            href="#contact"
            className="inline-flex items-center rounded-xl bg-primary-foreground px-7 py-3.5 text-sm font-semibold text-primary transition-transform hover:-translate-y-0.5"
          >
            Demande de devis
          </a>
        </div>
      </div>
    </section>
  );
}

function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="py-20">
      <div className="mx-auto max-w-3xl px-5">
        <SectionTitle eyebrow="FAQ" title="Questions fréquentes" />
        <div className="mt-10 divide-y divide-border rounded-2xl border border-border bg-card">
          {faqs.map((f, i) => (
            <div key={f.q}>
              <button
                type="button"
                onClick={() => setOpen(open === i ? null : i)}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-semibold"
              >
                {f.q}
                <ChevronDown
                  className={`size-4 shrink-0 text-primary transition-transform ${open === i ? "rotate-180" : ""}`}
                />
              </button>
              {open === i ? (
                <p className="px-6 pb-5 text-sm text-muted-foreground">{f.a}</p>
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <section id="contact" className="bg-secondary/60 py-20">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">Contact</p>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">Demandez votre devis</h2>
          <p className="mt-4 text-muted-foreground">
            Dites-nous ce dont vous avez besoin, on revient vers vous avec un prix et un délai.
          </p>
          <div className="mt-8 space-y-4 text-sm">
            <a href="tel:+212600000000" className="flex items-center gap-3 hover:text-primary">
              <Phone className="size-5 text-primary" /> +212 6 00 00 00 00
            </a>
            <a href={WHATSAPP} target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-primary">
              <MessageCircle className="size-5 text-primary" /> WhatsApp : +212 6 00 00 00 00
            </a>
            <a href="mailto:contact@hpnet.ma" className="flex items-center gap-3 hover:text-primary">
              <Mail className="size-5 text-primary" /> contact@hpnet.ma
            </a>
            <p className="flex items-center gap-3">
              <MapPin className="size-5 text-primary" /> Livraison dans tout le Maroc
            </p>
          </div>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
          className="rounded-2xl border border-border bg-card p-7 shadow-card"
        >
          <div className="grid gap-4">
            <input
              required
              placeholder="Nom et prénom"
              className="rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:border-primary"
            />
            <input
              required
              placeholder="Téléphone / WhatsApp"
              className="rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:border-primary"
            />
            <input
              type="email"
              placeholder="Email (optionnel)"
              className="rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:border-primary"
            />
            <input
              placeholder="Entreprise / organisme (optionnel)"
              className="rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:border-primary"
            />
            <textarea
              required
              rows={4}
              placeholder="Votre besoin : produits, quantités, ville de livraison…"
              className="rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:border-primary"
            />
            <button
              type="submit"
              className="rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              Envoyer ma demande de devis
            </button>
            {sent ? (
              <p className="text-sm font-medium text-accent">
                Merci ! Votre demande est notée, nous vous rappelons rapidement.
              </p>
            ) : (
              <p className="text-xs text-muted-foreground">
                Réponse sous 24h ouvrées. Pour une réponse immédiate, écrivez-nous sur WhatsApp.
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 text-sm text-muted-foreground sm:flex-row">
        <p className="font-display font-bold text-foreground">
          Hp<span className="text-primary">net</span>
        </p>
        <p>Matériel informatique & fournitures de bureau — Maroc</p>
        <p>© {new Date().getFullYear()} Hpnet</p>
      </div>
    </footer>
  );
}

function FloatingWhatsApp() {
  return (
    <a
      href={WHATSAPP}
      target="_blank"
      rel="noreferrer"
      aria-label="Contacter Hpnet sur WhatsApp"
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3.5 text-sm font-semibold text-accent-foreground shadow-lift transition-transform hover:-translate-y-0.5"
    >
      <MessageCircle className="size-5" /> WhatsApp
    </a>
  );
}
