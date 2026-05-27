import { cn } from "@/utils/cn";
import { Link } from "react-router-dom";

// components
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";

type AuthCardProps = {
  children: React.ReactNode;
  cardTitle: string;
  cardDesc: string;
  linkText: string;
  url: string;
};

export function AuthCard({
  children,
  cardDesc,
  cardTitle,
  linkText,
  url,
}: AuthCardProps) {
  return (
    <Card className="w-full sm:w-80 md:w-120">
      <CardHeader>
        <CardTitle>{cardTitle}</CardTitle>
        <CardDescription>{cardDesc}</CardDescription>
      </CardHeader>
      <CardContent>{children}</CardContent>
      <CardFooter>
        <Link
          to={url}
          className={cn(
            buttonVariants({
              size: "sm",
              variant: "link",
            }),
            "w-full",
          )}
        >
          {linkText}
        </Link>
      </CardFooter>
    </Card>
  );
}
