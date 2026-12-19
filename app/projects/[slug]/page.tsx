import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowUpRight, Check } from 'lucide-react';
import MeshBackground from '@/components/mesh';
import ProjectCard, { ProjectMark, StatusPill } from '@/components/project-card';
import { ButtonLink, Container, PageHero, SectionHead } from '@/components/ui';
import { getProject, projects, type ProjectDetail } from '@/lib/projects';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProject((await params).slug);
  return p ? { title: p.name, description: p.tagline } : {};
}

export default async function ProjectPage({ params }: Props) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  const others = projects.filter((o) => o.slug !== p.slug).slice(0, 3);

  return (
    <>
      <PageHero eyebrow={p.kind} title={p.name} lead={p.tagline} />

      <section className="theme-light bg-bg py-16 text-fg sm:py-24 relative isolate">
        <MeshBackground opacity={0.4} />
        <Container className="grid gap-14 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
          <div className="space-y-6">
            <ProjectMark project={p} size={64} />
            <SectionHead eyebrow="Overview" title={`What ${p.name} is.`} />
            {p.summary.map((t) => (
              <p key={t} className="text-lg leading-relaxed text-muted">
                {t}
              </p>
            ))}
            <div className="flex flex-wrap gap-3 pt-2">
              {p.href ? (
                <a
                  href={p.href}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-accent px-5 text-sm font-medium text-white transition hover:brightness-110"
                >
                  Visit {p.name} <ArrowUpRight size={16} />
                </a>
              ) : (
                <Link
                  href="/contact"
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-accent px-5 text-sm font-medium text-white transition hover:brightness-110"
                >
                  Ask about {p.name} <ArrowUpRight size={16} />
                </Link>
              )}
            </div>
          </div>

          <aside className="space-y-8 self-start rounded-2xl border border-line bg-raised p-7">
            <div className="flex items-center justify-between">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">Status</p>
              <StatusPill status={p.status} />
            </div>
            <div>
              <p className="mb-4 font-mono text-xs uppercase tracking-[0.14em] text-muted">
                Highlights
              </p>
              <ul className="space-y-3">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-3">
                    <Check size={18} className="mt-0.5 shrink-0 text-accent" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
            <ul className="flex flex-wrap gap-2">
              {p.tags.map((t) => (
                <li key={t} className="rounded-md bg-fg/[0.06] px-2 py-1 text-xs text-muted">
                  {t}
                </li>
              ))}
            </ul>
          </aside>
        </Container>
      </section>

      {p.detail && <Detail name={p.name} detail={p.detail} />}

      {others.length > 0 && (
        <section className="relative isolate py-20 sm:py-28">
          <MeshBackground opacity={0.4} />
          <Container className="space-y-10">
            <div className="flex items-end justify-between">
              <SectionHead eyebrow="More" title="Other projects." />
              <Link href="/projects" className="hidden text-sm text-accent-soft sm:block">
                All projects &rarr;
              </Link>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((o) => (
                <ProjectCard key={o.slug} project={o} />
              ))}
            </div>
          </Container>
        </section>
      )}

      <section className="py-20 text-center">
        <Container>
          <ButtonLink href="/contact">Talk to us</ButtonLink>
        </Container>
      </section>
    </>
  );
}

function Detail({ name, detail: d }: { name: string; detail: ProjectDetail }) {
  return (
    <section className="theme-light relative isolate bg-bg py-16 text-fg sm:py-24">
      <MeshBackground opacity={0.4} />
      <Container className="space-y-20">
        {d.deployments && (
          <div className="space-y-8">
            <SectionHead eyebrow="Deployment" title="Cloud or on premise." />
            <div className="grid gap-5 md:grid-cols-2">
              {d.deployments.map((x) => (
                <div key={x.name} className="rounded-2xl border border-line bg-raised p-7">
                  <h3 className="text-xl font-semibold tracking-tight">{x.name}</h3>
                  <p className="mt-3 leading-relaxed text-muted">{x.text}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {d.packages && (
          <div className="space-y-8">
            <SectionHead eyebrow="Packages" title={`Choose the right ${name} package.`} />
            <div className="grid gap-5 lg:grid-cols-3">
              {d.packages.map((pk) => (
                <div
                  key={pk.name}
                  className="flex flex-col gap-6 rounded-2xl border border-line bg-raised p-7"
                >
                  <div className="space-y-2">
                    <h3 className="text-2xl font-semibold tracking-[-0.03em]">{pk.name}</h3>
                    <p className="text-sm leading-relaxed text-muted">{pk.audience}</p>
                  </div>
                  <dl className="space-y-4 text-sm">
                    <div className="space-y-1 rounded-xl bg-fg/[0.04] p-4">
                      <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                        Cloud
                      </dt>
                      <dd className="text-xl font-semibold tracking-tight">{pk.cloud.price}</dd>
                      <dd className="text-muted">One-time onboarding {pk.cloud.onboarding}</dd>
                    </div>
                    <div className="space-y-1 rounded-xl bg-fg/[0.04] p-4">
                      <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                        On-premise licence
                      </dt>
                      <dd className="text-xl font-semibold tracking-tight">{pk.onPremise.licence}</dd>
                      <dd className="text-muted">Implementation {pk.onPremise.implementation}</dd>
                      <dd className="text-muted">
                        Maintenance {pk.onPremise.maintenance}/year from year two
                      </dd>
                    </div>
                  </dl>
                  <div>
                    <p className="mb-3 text-sm font-semibold">{pk.intro}</p>
                    <ul className="space-y-2.5 text-sm">
                      {pk.includes.map((f) => (
                        <li key={f} className="flex gap-3">
                          <Check size={16} className="mt-0.5 shrink-0 text-accent" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
            {d.packageNotes?.map((n) => (
              <p key={n} className="text-sm text-muted">
                {n}
              </p>
            ))}
          </div>
        )}

        {d.implementation && (
          <div className="grid gap-8 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
            <SectionHead eyebrow="Implementation" title="From installation to go-live." />
            <div className="space-y-5">
              <ul className="space-y-3">
                {d.implementation.map((f) => (
                  <li key={f} className="flex gap-3">
                    <Check size={18} className="mt-0.5 shrink-0 text-accent" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              {d.implementationNote && (
                <p className="text-sm text-muted">{d.implementationNote}</p>
              )}
            </div>
          </div>
        )}

        {d.addons && (
          <div className="space-y-8">
            <SectionHead eyebrow="Add-ons" title="Optional services." />
            <ul className="grid gap-x-10 gap-y-3 rounded-2xl border border-line bg-raised p-7 sm:grid-cols-2">
              {d.addons.map((a) => (
                <li key={a.name} className="flex gap-3">
                  <Check size={18} className="mt-0.5 shrink-0 text-accent" />
                  <span>{a.name}</span>
                </li>
              ))}
            </ul>
            {d.addonNote && <p className="text-sm text-muted">{d.addonNote}</p>}
          </div>
        )}
      </Container>
    </section>
  );
}
