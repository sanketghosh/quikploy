// packages
import { cn } from "@quikploy/ui/cn";
import { Link } from "react-router-dom";

// local modules
import { Button, PhosphorIconsSSR } from "@quikploy/ui/kumo";

// components
import { ThemeToggle } from "@/components/shared/theme-toggle";

export function Header() {
  return (
    <header className="border-kumo-interact bg-kumo-base sticky top-0 h-16 w-full border-b">
      <div className="mx-auto flex h-full max-w-450 items-center justify-between px-6">
        <Link
          to={"/dashboard"}
          className="flex items-center gap-0.5 font-medium"
        >
          <PhosphorIconsSSR.RocketIcon size={20} />
          Quikploy
        </Link>

        <div className="flex items-center gap-2">
          <Link
            to={"/create"}
            className={cn(
              Button.buttonVariants({
                variant: "primary",
                // size: "sm",
              }),
            )}
          >
            Create
            <PhosphorIconsSSR.ArrowUpRightIcon />
          </Link>
          <Link
            to={"/profile"}
            className={cn(
              Button.buttonVariants({
                variant: "secondary",
                shape: "square",
                // size: "sm",
              }),
            )}
          >
            <PhosphorIconsSSR.UserIcon size={20} />
          </Link>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
