import { cn } from "@quikploy/ui/cn";
import { Button } from "@quikploy/ui/kumo";
import { Link } from "react-router-dom";

export function LandingNav() {
  return (
    <nav className="border-border fixed z-50 w-full border-b backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-[1400px] items-center justify-between px-6">
        <div className="flex items-center gap-2">
          <div className="bg-foreground text-background flex size-6 items-center justify-center text-lg font-semibold">
            Q
          </div>
          <span className="text-foreground font-medium tracking-tight">
            Quikploy
          </span>
        </div>

        <div className="hidden items-center space-x-8 text-sm text-neutral-400 md:flex">
          <a href="#" className="hover:text-foreground transition-colors">
            Features
          </a>
          <a href="#" className="hover:text-foreground transition-colors">
            Pricing
          </a>
          <a href="#" className="hover:text-foreground transition-colors">
            Docs
          </a>
        </div>

        <div className="flex items-center gap-4">
          <Link
            to={"/auth/sign-in"}
            className={cn(
              Button.buttonVariants({
                size: "sm",
                variant: "outline",
              }),
              "hidden sm:flex"
            )}
          >
            Sign In
          </Link>
          <Link
            to={"/auth/sign-up"}
            className={cn(
              Button.buttonVariants({
                size: "sm",
              })
            )}
          >
            Deploy Now
          </Link>
        </div>
      </div>
    </nav>
  );
}
