import { PhosphorIconsSSR, Button } from "@quikploy/ui/kumo";

const GridBackground = () => (
  <div className="pointer-events-none absolute inset-0 z-0">
    <div className="absolute inset-0 bg-[linear-gradient(to_right,#c1c1c1_1px,transparent_1px),linear-gradient(to_bottom,#c1c1c1_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] bg-[size:4rem_4rem] dark:bg-[linear-gradient(to_right,#202020_1px,transparent_1px),linear-gradient(to_bottom,#202020_1px,transparent_1px)]" />
  </div>
);

export function Hero() {
  /*   const [copied, setCopied] = useState(false);

  const copyCommand = () => {
    navigator.clipboard.writeText("git push quikploy main");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }; */

  return (
    <section className="relative flex min-h-screen flex-col justify-center border-b border-neutral-800 px-6 pt-32 pb-20">
      <GridBackground />
      <div className="relative z-10 mx-auto w-full max-w-[1400px]">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-0 lg:border-r-0">
          {/* Left Content */}
          <div className="border-border flex flex-col items-center justify-center py-12 pr-6 pl-0 lg:col-span-7 lg:items-start">
            <div className="mb-8 inline-flex items-center gap-2">
              <span className="h-2 w-2 animate-pulse rounded-full bg-green-500"></span>
              <span className="text-muted-foreground font-mono text-xs tracking-widest uppercase">
                All Systems Operational
              </span>
            </div>

            <h1 className="mb-8 text-center text-5xl leading-[0.9] font-medium tracking-tighter md:text-7xl lg:text-left lg:text-8xl">
              Static sites,
              <br />
              <span className="text-muted-foreground">deployed fast.</span>
            </h1>

            <p className="text-muted-foreground mb-12 max-w-lg text-center text-lg leading-relaxed font-light lg:text-left lg:text-xl">
              Quikploy is the fastest way to deploy static websites. Just push
              your code, and we handle the rest—globally, securely, and
              instantly.
            </p>

            <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              {/* <button className="group flex h-12 items-center gap-2 bg-white px-8 text-sm font-medium text-black transition-all hover:bg-neutral-200">
                Start Deploying
                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </button> */}
              <Button.Button className="group" size={"lg"}>
                Start Deploying
                <PhosphorIconsSSR.ArrowArcRightIcon
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Button.Button>

              <Button.Button size={"lg"} variant={"outline"} className="group">
                Star On Github
                <PhosphorIconsSSR.GithubLogoIcon
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Button.Button>
            </div>
          </div>

          {/* Right Content / Visual */}
          <div className="relative flex min-h-[400px] items-center justify-center backdrop-blur-sm lg:col-span-5 lg:min-h-auto">
            {/* Abstract Technical Visual */}
            <div className="border-border relative h-72 w-72 border md:h-96 md:w-96">
              <div className="bg-foreground absolute top-0 left-0 h-2 w-2 -translate-x-1 -translate-y-1"></div>
              <div className="bg-foreground absolute top-0 right-0 h-2 w-2 translate-x-1 -translate-y-1"></div>
              <div className="bg-foreground absolute bottom-0 left-0 h-2 w-2 -translate-x-1 translate-y-1"></div>
              <div className="bg-foreground absolute right-0 bottom-0 h-2 w-2 translate-x-1 translate-y-1"></div>

              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-muted border-border h-36 w-36 rotate-45 animate-[spin_10s_linear_infinite] border"></div>
                <div className="border-border bg-primary/20 absolute h-28 w-28 rotate-12 border"></div>
              </div>

              {/* Terminal overlay */}
              <div className="border-border bg-background absolute -right-12 -bottom-12 w-64 border p-4 font-mono text-xs shadow-2xl">
                <div className="mb-3 flex gap-1.5">
                  <div className="bg-muted h-2.5 w-2.5 rounded-full"></div>
                  <div className="bg-muted h-2.5 w-2.5 rounded-full"></div>
                </div>
                <div className="space-y-1 text-neutral-500">
                  <p>
                    <span className="text-foreground">~</span> uploading
                    files...
                  </p>
                  <p>
                    <span className="text-foreground">~</span> optimizing
                    assets...
                  </p>
                  <p className="text-green-400">✓ deployed in 2.3s</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
