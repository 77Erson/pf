import Link from "next/link";
import { ArrowRight, Linkedin } from "lucide-react";
import { buildInPublic, proofSlots } from "@/data/agency";
import { SectionHeader } from "@/components/ui/section-header";

/** Links to the LinkedIn account where the method is tested in public. */
export function BuildInPublic() {
  return (
    <section className="py-12 md:py-16">
      <div className="container-custom">
        <div className="grid md:grid-cols-[auto_1fr_auto] gap-6 items-center rounded-lg border border-border bg-card p-7 md:p-9">
          <span className="flex h-14 w-14 items-center justify-center rounded-md bg-[#0A66C2] text-white">
            <Linkedin className="h-6 w-6" />
          </span>
          <div>
            <p className="label-mono">Build in public</p>
            <p className="mt-2 font-display text-2xl font-bold">{buildInPublic.title}</p>
            <p className="mt-2 text-muted-foreground max-w-2xl">{buildInPublic.body}</p>
          </div>
          <a href={buildInPublic.linkedin} target="_blank" rel="noopener noreferrer" className="btn-outline whitespace-nowrap">
            Follow on LinkedIn
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}

/** An example audit video. Renders nothing until a YouTube ID is set in proofSlots. */
export function AuditExample({ index = "02" }: { index?: string }) {
  const { youtubeId, title } = proofSlots.auditExample;
  if (!youtubeId) return null;
  return (
    <section className="section">
      <div className="container-custom grid lg:grid-cols-[1fr_1.3fr] gap-10 items-center">
        <div>
          <SectionHeader
            index={index}
            label="See how I think"
            title={<>Watch a real audit, <span className="text-accent">start to finish.</span></>}
            description="This is exactly what you get with the free brand audit: what's working, what's costing you clients, and the hooks I'd write."
            className="mb-6 md:mb-8"
          />
          <Link href="/contact?type=audit" className="btn-accent">
            Get yours free
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <div className="relative aspect-video rounded-lg overflow-hidden border border-border bg-black">
          <iframe
            className="absolute inset-0 h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${youtubeId}?rel=0`}
            title={title}
            loading="lazy"
            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}

/** Vertical short-form samples. Renders nothing until samples are added. */
export function VerticalSamples({ index = "03" }: { index?: string }) {
  const samples = proofSlots.verticalSamples;
  if (!samples.length) return null;
  return (
    <section className="section">
      <div className="container-custom">
        <SectionHeader index={index} label="Short-form samples" title={<>Built for the feed, <span className="text-accent">vertical first.</span></>} />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {samples.map((s) => (
            <div key={s.youtubeId} className="relative aspect-[9/16] rounded-lg overflow-hidden border border-border bg-black">
              <iframe
                className="absolute inset-0 h-full w-full"
                src={`https://www.youtube-nocookie.com/embed/${s.youtubeId}?rel=0`}
                title={s.title}
                loading="lazy"
                allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
