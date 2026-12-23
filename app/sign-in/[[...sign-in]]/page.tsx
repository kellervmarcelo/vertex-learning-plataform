import { SignIn } from "@clerk/nextjs";
import { Suspense } from "react";

export default function SignInPage() {
  return (
    <main className="flex flex-1 items-center justify-center bg-canvas px-4 py-12">
      {/* The component reads the URL, which is only known at request time. */}
      <Suspense>
        <SignIn />
      </Suspense>
    </main>
  );
}
