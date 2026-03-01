import { PhosphorIconsSSR } from "@quikploy/ui/kumo";

export function BentoGrid() {
  return (
    <section className="border-border border-b bg-white px-6 py-24 dark:bg-black">
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-16 flex items-end justify-between border-b border-neutral-800 pb-8">
          <h2 className="text-foreground max-w-xl text-4xl font-medium tracking-tight">
            Simple. Fast. Reliable.
            <br />
            <span className="text-muted-foreground">
              Just like static sites should be.
            </span>
          </h2>
          <div className="text-muted-foreground hidden text-right font-mono text-xs md:block">
            QUIKPLOY NETWORK <br />
            STATUS: ONLINE
          </div>
        </div>

        <div className="border-border bg-muted grid grid-cols-1 gap-px border md:grid-cols-3">
          {[
            {
              title: "Global CDN",
              desc: "Your site is instantly available worldwide, with minimal latency.",
              icon: <PhosphorIconsSSR.GlobeIcon size={24} />,
              stats: "<50ms latency",
            },
            {
              title: "One-Click Deploy",
              desc: "Connect your repo, push your code, and we deploy it in seconds.",
              icon: <PhosphorIconsSSR.UploadIcon size={24} />,
              stats: "2s avg. deploy",
            },
            {
              title: "Built for Scale",
              desc: "From personal blogs to enterprise sites, we handle it all.",
              icon: <PhosphorIconsSSR.RocketLaunchIcon size={24} />,
              stats: "99.99% uptime",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="group bg-background hover:bg-muted relative p-8 transition-colors md:p-12"
            >
              <div className="text-muted-foreground group-hover:text-foreground absolute top-8 right-8 transition-colors">
                {item.icon}
              </div>
              <div className="flex h-40 items-end">
                <h3 className="text-foreground mb-2 text-2xl font-medium">
                  {item.title}
                </h3>
              </div>
              <p className="mb-8 h-12 text-sm leading-relaxed text-neutral-500">
                {item.desc}
              </p>
              <div className="border-border flex items-center justify-between border-t pt-8">
                <span className="font-mono text-xs text-green-500">
                  {item.stats}
                </span>
                <PhosphorIconsSSR.ArrowArcRightIcon
                  size={16}
                  className="text-muted-foreground group-hover:text-foreground transition-colors"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
