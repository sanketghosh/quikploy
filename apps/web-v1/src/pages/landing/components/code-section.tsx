import { PhosphorIconsSSR } from "@quikploy/ui/kumo";

export function CodeSection() {
  return (
    <section className="border-border border-b px-6 py-32">
      <div className="mx-auto grid max-w-[1400px] items-center gap-16 md:grid-cols-2">
        <div>
          <h2 className="mb-6 text-3xl font-medium tracking-tighter md:text-5xl">
            Deploy in seconds,
            <br />
            <span className="text-muted-foreground">no config needed.</span>
          </h2>
          <p className="mb-8 text-lg font-light text-neutral-400">
            Quikploy is designed for simplicity. Just push your static files,
            and we take care of the rest—no complex setups, no YAML, no hassle.
          </p>

          <ul className="space-y-4">
            {[
              "Automatic asset optimization",
              "Custom domains with free SSL",
              "Instant rollbacks with versioning",
              "DDoS protection and global CDN",
            ].map((item) => (
              <li
                key={item}
                className="text-foreground flex items-center gap-3"
              >
                <div className="border-border flex h-5 w-5 items-center justify-center rounded-full border">
                  <PhosphorIconsSSR.CheckIcon
                    size={10}
                    className="text-foreground"
                  />
                </div>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="border-border bg-background overflow-hidden rounded-lg border shadow-2xl">
          <div className="border-border bg-secondary flex items-center gap-2 border-b px-4 py-3">
            <div className="flex gap-1.5">
              <div className="bg-muted h-3 w-3 rounded-full"></div>
              <div className="bg-muted h-3 w-3 rounded-full"></div>
              <div className="bg-muted h-3 w-3 rounded-full"></div>
            </div>
            <div className="border-border text-foreground bg-background ml-4 rounded border px-3 py-1 font-mono text-[10px]">
              index.html
            </div>
          </div>
          <div className="overflow-x-auto p-6 font-mono">
            <pre className="text-sm leading-relaxed">
              <span className="text-purple-400">&lt;!</span>
              <span className="text-purple-400">DOCTYPE</span>{" "}
              <span className="text-white">html</span>
              <span className="text-purple-400">&gt;</span>
              {"\n"}
              <span className="text-purple-400">&lt;</span>
              <span className="text-white">html</span>{" "}
              <span className="text-purple-400">lang=</span>
              <span className="text-green-400">"en"</span>
              <span className="text-purple-400">&gt;</span>
              {"\n"}
              <span className="text-purple-400">&lt;</span>
              <span className="text-white">head</span>
              <span className="text-purple-400">&gt;</span>
              {"\n"}
              <span className="text-neutral-500">
                {"  "}&lt;meta <span className="text-blue-400">charset</span>=
                <span className="text-green-400">"UTF-8"</span>
                /&gt;
              </span>
              {"\n"}
              <span className="text-neutral-500">
                {"  "}&lt;title&gt;My Static Site&lt;/title&gt;
              </span>
              {"\n"}
              <span className="text-purple-400">&lt;/</span>
              <span className="text-white">head</span>
              <span className="text-purple-400">&gt;</span>
              {"\n"}
              <span className="text-purple-400">&lt;</span>
              <span className="text-white">body</span>
              <span className="text-purple-400">&gt;</span>
              {"\n"}
              <span className="text-neutral-500">
                {"  "}&lt;h1&gt;Hello World&lt;/h1&gt;
              </span>
              {"\n"}
              <span className="text-purple-400">&lt;/</span>
              <span className="text-white">body</span>
              <span className="text-purple-400">&gt;</span>
              {"\n"}
              <span className="text-purple-400">&lt;/</span>
              <span className="text-white">html</span>
              <span className="text-purple-400">&gt;</span>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
