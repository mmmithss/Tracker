import { SignUp } from "@clerk/nextjs";
import Link from "next/link";
import { Suspense } from "react";

export default function SignUpPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 px-4 py-10">
      <Link
        href="/"
        className="border-2 border-black bg-[#ccff00] px-4 py-1.5 font-mono text-xs font-black uppercase tracking-widest text-black brutal-shadow-cyan"
      >
        ← BACK TO TRACKER
      </Link>
      <div className="border-2 border-[#ff2e93] bg-[#111116] p-4 brutal-shadow-lime">
        <Suspense
          fallback={
            <div className="p-8 font-mono text-xs uppercase text-zinc-400">
              LOADING SIGN-UP...
            </div>
          }
        >
          <SignUp />
        </Suspense>
      </div>
    </main>
  );
}
