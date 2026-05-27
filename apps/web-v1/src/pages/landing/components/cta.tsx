import { Button } from "@quikploy/ui/kumo";
import { cn } from "@quikploy/ui/cn";
import { Link } from "react-router-dom";

export function CTA() {
  return (
    <section className="border-b bg-white px-6 py-32 text-center dark:bg-black">
      <h2 className="mb-6 text-4xl font-medium tracking-tighter md:text-5xl">
        Ready to deploy your static site?
      </h2>
      <p className="text-muted-foreground mx-auto max-w-3xl text-center">
        Create an account or login, push your code to your repository, give your
        repository URL and click deploy, its that easy.
      </p>
      <div className="mt-8 flex items-center justify-center gap-4">
        <Link
          to={"/auth/sign-up"}
          className={cn(
            Button.buttonVariants({
              size: "lg",
            })
          )}
        >
          Lets Freaking Go
        </Link>
      </div>
    </section>
  );
}
