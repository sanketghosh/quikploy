// packages
import { Link } from "react-router-dom";
import {
  IconRocket,
  IconUser,
  IconSquareRoundedPlus,
} from "@tabler/icons-react";
import { cn } from "@/lib/utils";
import { buttonVariants } from "../ui/button";
import { ThemeToggle } from "./theme-toggle";

// local modules

export function Header() {
  return (
    <header className="border-kumo-interact bg-kumo-base sticky top-0 h-16 w-full border-b">
      <div className="mx-auto flex h-full max-w-450 items-center justify-between px-6">
        <Link
          to={"/dashboard"}
          className="flex items-center gap-0.5 font-medium"
        >
          <IconRocket className="size-5" />
          Quikploy
        </Link>

        <div className="flex items-center gap-2">
          <Link
            to={"/create"}
            className={cn(
              buttonVariants({
                size: "sm",
              }),
            )}
          >
            Create
            <IconSquareRoundedPlus className="size-4" />
          </Link>
          <Link
            to={"/profile"}
            className={cn(
              buttonVariants({
                size: "icon-sm",
              }),
            )}
          >
            <IconUser className="size-5" />
          </Link>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
