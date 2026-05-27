// packages
import { toast } from "sonner";
import { useState } from "react";
import { IconBookmark } from "@tabler/icons-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";

// local modules
import { toggleBookmark } from "@/pages/dashboard/dashboard.action";

// components
import { Button } from "@/components/ui/button";

type BookmarkButtonProps = {
  projectId: string;
  initialBookmarked: boolean;
};

export function BookmarkButton({
  projectId,
  initialBookmarked,
}: BookmarkButtonProps) {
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
      toast.success(data.message);
      await queryClient.invalidateQueries({
        queryKey: ["get-projects"],
      });
    },

    onError: () => {
      // rollback
      setIsBookmarked((prev) => !prev);
      toast.error("Failed to perform this action.");
    },
  });

  const handleToggleBookmark = () => {
    if (mutation.isPending) return;

    mutation.mutate(projectId);
  };

  return (
    <Button
      onClick={handleToggleBookmark}
      disabled={mutation.isPending}
      aria-label="bookmark-project-btn"
      variant={isBookmarked ? "secondary" : "outline"}
      size={"icon"}
    >
      <IconBookmark className="size-5" />
    </Button>
  );
}
