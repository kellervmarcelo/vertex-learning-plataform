import { Show, SignInButton, SignUpButton, UserButton } from "@clerk/nextjs";
import { Suspense } from "react";
import { buttonStyles } from "@/components/ui/button";

const avatarSize = "size-10 md:size-13";

/** Sign-in and sign-up for visitors, account menu for signed-in learners. */
export function AccountControls() {
  return (
    // The session is only known at request time; the rest of the header stays static.
    <Suspense fallback={<span aria-hidden className={avatarSize} />}>
      <Show when="signed-out">
        <SignInButton>
          <button type="button" className={buttonStyles({ variant: "text" })}>
            Sign in
          </button>
        </SignInButton>
        <SignUpButton>
          <button type="button" className={buttonStyles({ variant: "primary" })}>
            Sign up
          </button>
        </SignUpButton>
      </Show>
      <Show when="signed-in">
        <span className={`flex items-center justify-center rounded-full ${avatarSize}`}>
          <UserButton
            appearance={{
              elements: {
                // "!" is needed to win over Clerk's own unlayered styles.
                userButtonAvatarBox:
                  "size-10! rounded-full border-[3px]! border-solid! border-white! shadow-md! md:size-13!",
              },
            }}
          />
        </span>
      </Show>
    </Suspense>
  );
}
