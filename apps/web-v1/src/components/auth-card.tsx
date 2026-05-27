import { LayerCard, PhosphorIconsSSR } from "@quikploy/ui/kumo";
import { Link } from "react-router-dom";
import React from "react";

export function AuthCard({ children }: { children: React.ReactNode }) {
  return (
    <LayerCard.LayerCard className="w-full sm:w-98 md:w-120">
      <LayerCard.LayerCard.Secondary>
        <div className="flex flex-col space-y-1">
          <Link to={"/"} className="flex items-center gap-0.5">
            <PhosphorIconsSSR.RocketIcon size={22} />
            <h2 className="text-lg">Quikploy</h2>
          </Link>
          <p>Deploy your first static site in minutes if not seconds.</p>
        </div>
      </LayerCard.LayerCard.Secondary>
      <LayerCard.LayerCard.Primary>{children}</LayerCard.LayerCard.Primary>
    </LayerCard.LayerCard>
  );
}
