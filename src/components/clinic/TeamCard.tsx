import type { CSSProperties } from "react";
import Image from "next/image";
import { useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { TeamMember } from "@/content/types";
import type { AppLocale } from "@/i18n/routing";
import { Icon } from "@/components/ui/Icon";

export interface TeamCardProps {
  member: TeamMember;
}

/** Photo, name and role. Only members with a detail page (href) are clickable. */
export function TeamCard({ member }: TeamCardProps) {
  const locale = useLocale() as AppLocale;

  const content = (
    <>
      <div
        className="arch relative aspect-4/5 bg-brand-porcelain"
        style={{ "--arch-v": "40%" } as CSSProperties}
      >
        <Image
          src={member.photo}
          alt={member.name}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="reveal-img-zoom zoom-target object-cover object-top"
        />
        {member.href && (
          <span className="absolute bottom-4 right-4 grid size-11 place-items-center rounded-full bg-brand-white text-brand-green">
            <Icon name="arrow" className="size-5" />
          </span>
        )}
      </div>
      <div className="p-6 text-center">
        <p className="font-heading text-2xl transition-colors group-hover:text-brand-green">
          {member.name}
        </p>
        <p className="mt-1 text-xs uppercase tracking-widest text-brand-muted">
          {member.role[locale]}
        </p>
      </div>
    </>
  );

  const className = "block h-full overflow-clip rounded-4xl bg-brand-white";

  return member.href ? (
    <Link href={member.href} className={`lift group ${className}`}>
      {content}
    </Link>
  ) : (
    <div className={className}>{content}</div>
  );
}
