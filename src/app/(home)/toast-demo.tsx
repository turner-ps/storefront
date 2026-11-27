"use client";

import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";

export function ToastDemo() {
  return (
    <div className="flex flex-wrap gap-4">
      <Button
        variant="elevated"
        onClick={() =>
          toast.add({
            type: "success",
            title: "I am a toast",
            description: "Your changes have been saved.",
          })
        }
      >
        Success toast
      </Button>
      <Button
        variant="elevated"
        onClick={() =>
          toast.add({
            type: "info",
            title: "Heads up",
            description: "A new version is available.",
            actionProps: { children: "Update" },
          })
        }
      >
        Info toast
      </Button>
      <Button
        variant="elevated"
        onClick={() =>
          toast.add({
            type: "warning",
            title: "Careful",
            description: "Your session expires in 5 minutes.",
          })
        }
      >
        Warning toast
      </Button>
      <Button
        variant="elevated"
        onClick={() =>
          toast.add({
            type: "error",
            title: "Something went wrong",
            description: "Please try again later.",
          })
        }
      >
        Error toast
      </Button>
      <Button
        variant="elevated"
        onClick={() =>
          toast.promise(new Promise((resolve) => setTimeout(resolve, 2000)), {
            loading: {
              title: "Loading...",
              description: "Hang tight, this takes a moment.",
            },
            success: {
              title: "All done",
              description: "Everything loaded successfully.",
            },
            error: {
              title: "Loading failed",
              description: "Please try again later.",
            },
          })
        }
      >
        Loading toast
      </Button>
    </div>
  );
}
