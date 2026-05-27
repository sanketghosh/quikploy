export function Footer() {
  return (
    <footer className="bg-background px-6 py-20">
      <div className="mx-auto grid max-w-[1400px] grid-cols-2 gap-8 md:grid-cols-6">
        <div className="col-span-2">
          <div className="mb-6 flex items-center gap-2">
            <div className="bg-foreground text-background flex size-7 items-center justify-center text-xl font-extrabold">
              Q
            </div>
            <span className="font-medium tracking-tight">quikploy</span>
          </div>
          <p className="text-muted-foreground max-w-xs text-sm">
            Deploy static sites in seconds. <br />
            Copyright © 2026 Quikploy Inc.
          </p>
        </div>

        {[
          {
            header: "Product",
            links: ["Features", "Pricing", "Docs", "Status"],
          },
          {
            header: "Company",
            links: ["About", "Blog", "Careers", "Contact"],
          },
          {
            header: "Resources",
            links: ["Community", "Support", "Privacy", "Terms"],
          },
          {
            header: "Social",
            links: ["Twitter", "GitHub", "Discord", "LinkedIn"],
          },
        ].map((col) => (
          <div key={col.header} className="col-span-1">
            <h4 className="text-foreground mb-4 text-sm font-medium">
              {col.header}
            </h4>
            <ul className="space-y-2">
              {col.links.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-muted-foreground hover:text-foreground text-sm transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </footer>
  );
}
