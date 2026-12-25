import Image from "next/image";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/Button";
import { HeroGallery, HeroShowcase } from "@/components/home/HeroMedia";
import { site } from "@/content/site";
import { stagger } from "@/lib/style";

const IMG = "/images/hero";

/**
 * Same-day teeth hero — dark "obsidian" split layout.
 * Left: headline + CTAs (CSS load-in). Right: lab video and patient results in an arched
 * stage with thumbnails. Below: a drifting, draggable strip of results.
 */
export function Hero() {
  const t = useTranslations("home.hero");
  const tUi = useTranslations("ui");
  const result = t("resultAlt");

  const slides = [
    { src: "/videos/hero-milling-poster.webp", video: "/videos/hero-milling.mp4", alt: t("videoAlt") },
    { src: `${IMG}/patient-smile-1.webp`, alt: result },
    { src: `${IMG}/patient-with-doctor.webp`, alt: t("imageAlt") },
    { src: `${IMG}/patient-smile-2.webp`, alt: result },
    { src: `${IMG}/patient-smile-3.webp`, alt: result },
    { src: `${IMG}/zirconia-arch.webp`, alt: t("labAlt") },
  ].map((slide, i) => ({ ...slide, label: t("showSlide", { n: i + 1 }) }));

  const gallery = [
    "smile-closeup-1",
    "patient-smile-1",
    "smile-closeup-2",
    "zirconia-arch",
    "patient-smile-2",
    "smile-closeup-3",
    "patient-with-doctor",
    "patient-smile-3",
  ].map((name) => ({ src: `${IMG}/${name}.webp`, alt: result }));

  return (
    <section className="obsidian relative isolate overflow-clip">
      {/* Soft glow */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute right-[2%] top-1/2 size-208 -translate-y-1/2 bg-[radial-gradient(closest-side,rgb(15_106_76/0.3),transparent)]" />
      </div>

      <div className="container-luxe grid items-center gap-16 pb-16 pt-16 lg:grid-cols-[1.05fr_0.95fr] lg:pb-20 lg:pt-20">
        <div>
          <p className="eyebrow rise text-brand-leaf" style={stagger(0)}>
            {t("eyebrow")}
          </p>
          <h1 className="display mt-8 text-[3.3rem] text-brand-white sm:text-7xl lg:text-[6.2rem]">
            <span className="rise block" style={stagger(1)}>
              {t("title")}
            </span>
            <span
              className="rise block bg-linear-to-r from-brand-leaf to-brand-azure bg-clip-text pb-2 italic text-transparent"
              style={stagger(2)}
            >
              {t("accent")}
            </span>
          </h1>
          <p
            className="rise mt-8 max-w-xl text-lg leading-relaxed text-brand-white/65"
            style={stagger(3)}
          >
            {t("text")}
          </p>
          <div
            className="rise mt-12 flex flex-wrap items-center gap-4"
            style={stagger(4)}
          >
            <Button href="/book">{t("primary")}</Button>
            <Button
              href="/same-day-teeth/how-it-works"
              variant="outline-light"
              icon="arrow"
            >
              {t("secondary")}
            </Button>
            <Button
              external={site.social.instagram}
              variant="outline-light"
              leadingIcon="instagram"
              icon={null}
            >
              {tUi("instagram")}
            </Button>
          </div>

          {/* Quiet credential line (replaces the floating badge) */}
          <div
            className="rise mt-14 flex items-center gap-4 border-t border-white/8 pt-8"
            style={stagger(5)}
          >
            <Image
              src="/images/brand/logo-mark.png"
              alt=""
              width={36}
              height={36}
              className="size-9"
            />
            <p className="font-heading text-xl font-light italic text-brand-white/80">
              {t("badge")}
            </p>
          </div>
        </div>

        <div className="unveil mx-auto w-full max-w-xl lg:mr-0" style={stagger(3)}>
          <HeroShowcase slides={slides} />
        </div>
      </div>

      <div className="rise border-t border-white/8 pb-14 pt-8" style={stagger(6)}>
        <HeroGallery items={gallery} label={t("gallery")} />
      </div>
    </section>
  );
}
