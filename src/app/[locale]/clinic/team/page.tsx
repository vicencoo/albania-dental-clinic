import { getTranslations, setRequestLocale } from "next-intl/server";
import { TeamCard } from "@/components/clinic/TeamCard";
import { CTABand } from "@/components/ui/CTABand";
import { PageHero } from "@/components/ui/PageHero";
import { team } from "@/content/team";
import { asLocale } from "@/lib/locale";
import { pageMetadata } from "@/lib/metadata";
import { stagger } from "@/lib/style";

const KEY = "team";
const PATH = "/clinic/team";

type Props = PageProps<"/[locale]/clinic/team">;

export async function generateMetadata({ params }: Props) {
  return pageMetadata(asLocale((await params).locale), KEY, PATH);
}

export default async function ClinicTeamPage({ params }: Props) {
  const locale = asLocale((await params).locale);
  setRequestLocale(locale);
  const t = await getTranslations();

  return (
    <>
      <PageHero
        title={t(`pages.${KEY}.title`)}
        eyebrow={t("nav.groups.people")}
        intro={t("teamPage.intro")}
        breadcrumbs={[
          { label: t("nav.clinic"), href: "/clinic" },
          { label: t("nav.team") },
        ]}
      />
      <section className="py-20 lg:py-24">
        <div className="container-luxe">
          <ul className="reveal-stagger grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member, i) => (
              <li key={member.name} className="reveal" style={stagger(i)}>
                <TeamCard member={member} />
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CTABand title={t("ui.bookCta")} text={t("ui.announcement")} />
    </>
  );
}
