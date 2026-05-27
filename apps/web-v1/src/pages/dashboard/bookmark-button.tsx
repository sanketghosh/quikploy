import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toggleBookmark } from "./dashboard.action";
import { Button, PhosphorIconsSSR, Toast } from "@quikploy/ui/kumo";
import { useState } from "react";

type BookmarkButtonProps = {
  projectId: string;
  initialBookmarked: boolean;
};

export function BookmarkButton({
  projectId,
  initialBookmarked,
}: BookmarkButtonProps) {
  const toast = Toast.useKumoToastManager();
  const queryClient = useQueryClient();

  const [isBookmarked, setIsBookmarked] = useState(initialBookmarked);

  const mutation = useMutation({
    mutationFn: toggleBookmark,

    // optimistic update
    onMutate: async () => {
      setIsBookmarked((prev) => !prev);
    },

    onSuccess: async (data) => {
      // sync with backend truth
      setIsBookmarked(data.bookmarked);

      toast.add({
        title: "SUCCESS!",
        description: data.message,
      });

      await queryClient.invalidateQueries({
        queryKey: ["get-projects"],
      });
    },

    onError: () => {
      // rollback
      setIsBookmarked((prev) => !prev);

      toast.add({
        title: "FAILED!",
        description: "Failed to perform this action.",
      });
    },
  });

  const handleToggleBookmark = () => {
    if (mutation.isPending) return;

    mutation.mutate(projectId);
  };

  return (
    <Button.Button
      onClick={handleToggleBookmark}
      disabled={mutation.isPending}
      shape="square"
      variant={isBookmarked ? "destructive" : "secondary"}
      aria-label="bookmark-project-btn"
      icon={
        <PhosphorIconsSSR.BookmarkIcon
          size={20}
          weight={isBookmarked ? "fill" : "regular"}
        />
      }
    />
  );
}
