"use client";

import { useState } from "react";
import {
  Button,
  Input,
  LayerCard,
  PhosphorIconsSSR,
  Toast,
} from "@quikploy/ui/kumo";

export function DeployedURLCard() {
  const url = "http://staticapp.localhost:3000";
  const [copied, setCopied] = useState(false);
  const toast = Toast.useKumoToastManager();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);

      toast.add({
        title: "Success!",
        description: "URL has been copied.",
      });

      // Reset after 2 seconds
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      toast.add({
        title: "Failed!",
        description: "Could not copy URL.",
      });
      console.error("Failed to copy:", err);
    }
  };

  return (
    <LayerCard.LayerCard>
      <LayerCard.LayerCard.Secondary>
        <div className="space-y-1">
          <h1 className="text-lg font-semibold">Yaay, Success!</h1>
          <p>The project has been deployed go to the URL to check your app.</p>
        </div>
      </LayerCard.LayerCard.Secondary>

      <LayerCard.LayerCard.Primary>
        <div className="flex w-full items-center gap-1">
          <Input.Input value={url} readOnly className="w-full" />

          <Button.Button
            aria-label="copy-btn"
            icon={
              copied ? (
                <PhosphorIconsSSR.CheckIcon size={20} />
              ) : (
                <PhosphorIconsSSR.CopyIcon size={20} />
              )
            }
            shape="square"
            variant="primary"
            onClick={handleCopy}
          />
        </div>
      </LayerCard.LayerCard.Primary>
    </LayerCard.LayerCard>
  );
}
