import { CreateForm } from "@/pages/create/components/create-form";
import { useState } from "react";

export default function Create() {
  return (
    <div className="flex w-full flex-col gap-10">
      <div className="mx-auto w-full max-w-3xl space-y-4">
        <div className="flex min-h-[calc(100vh-100px)] items-center justify-center">
          <CreateForm />
        </div>
      </div>
    </div>
  );
}
