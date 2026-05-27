// import React from "react";
// import { Link } from "react-router-dom";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/utils/cn";
import { Link } from "react-router-dom";

// export const Landing: React.FC = () => {
//   return (
//     <div className="font-geist-sans bg-kumo-base text-kumo-contrast selection:bg-kumo-contrast selection:text-kumo-base min-h-screen">
//       {/* Navigation */}
//       <nav className="border-kumo-interact bg-kumo-interact/20 sticky top-0 z-50 flex h-16 items-center justify-between border-b px-6 backdrop-blur-md md:px-12">
//         <Link
//           to={"/"}
//           className="flex items-center gap-0.5 text-xl font-medium"
//         >
//           <PhosphorIconsSSR.RocketIcon size={22} />
//           Quikploy.
//         </Link>
//         <div>
//           <Link
//             to={"/sign-up"}
//             className={cn(
//               Button.buttonVariants({
//                 variant: "primary",
//               }),
//             )}
//           >
//             Get Started
//           </Link>
//         </div>
//       </nav>

//       {/* Hero Section */}
//       <main className="px-6">
//         <section className="mx-auto max-w-7xl py-32 md:py-48">
//           <h1 className="text-6xl font-medium tracking-tighter md:text-9xl">
//             Deploy instantly. <br className="hidden md:block" />
//             <span className="text-kumo-contrast/30">Scale eternally.</span>
//           </h1>
//           <p className="text-kumo-contrast/50 mt-10 max-w-2xl text-xl leading-relaxed tracking-tight md:text-2xl">
//             Quikploy isn't just a host. It's a deployment engine. Connect your
//             repository and push to the global edge network instantly with zero
//             configuration.
//           </p>
//           <div className="mt-14 flex flex-col items-center gap-4 sm:flex-row">
//             <Link
//               to={"/sign-up"}
//               className={cn(
//                 Button.buttonVariants({
//                   size: "lg",
//                   variant: "primary",
//                 }),
//               )}
//             >
//               <PhosphorIconsSSR.RocketLaunchIcon size={18} />
//               Start Deployment
//             </Link>
//             <Link
//               to={"https://github.com/sanketghosh/quikploy"}
//               target="_blank"
//               className={cn(
//                 Button.buttonVariants({
//                   variant: "secondary",
//                   size: "lg",
//                 }),
//               )}
//             >
//               <PhosphorIconsSSR.GithubLogoIcon size={18} />
//               Source Code
//             </Link>
//           </div>
//         </section>

//         {/* Minimal Bento Grid / Features */}
//         <section
//           className="mx-auto max-w-7xl border-t border-black/10 py-32"
//           id="features"
//         >
//           <div className="mb-16">
//             <h2 className="text-4xl font-medium tracking-tighter text-black md:text-5xl">
//               Built for extreme speed.
//             </h2>
//           </div>

//           {/* 1px grid effect using background and gap */}
//           <div className="grid grid-cols-1 gap-px border border-black/10 bg-black/10 md:grid-cols-3">
//             {/* Feature 1 */}
//             <div className="group bg-white p-12 transition-colors duration-500 hover:bg-zinc-50">
//               <div className="mb-10 flex h-12 w-12 items-center justify-center rounded-full border border-black/20 transition-colors group-hover:border-black/60">
//                 <svg
//                   className="h-5 w-5 text-black"
//                   fill="none"
//                   stroke="currentColor"
//                   viewBox="0 0 24 24"
//                 >
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth="1.5"
//                     d="M13 10V3L4 14h7v7l9-11h-7z"
//                   />
//                 </svg>
//               </div>
//               <h3 className="mb-4 text-2xl font-medium tracking-tight text-black">
//                 Instant Builds
//               </h3>
//               <p className="text-base leading-relaxed text-black/50">
//                 Every push triggers a hyper-optimized build process. Go from a
//                 git commit to a live, scalable URL in under 3 seconds.
//               </p>
//             </div>

//             {/* Feature 2 */}
//             <div className="group bg-white p-12 transition-colors duration-500 hover:bg-zinc-50">
//               <div className="mb-10 flex h-12 w-12 items-center justify-center rounded-full border border-black/20 transition-colors group-hover:border-black/60">
//                 <svg
//                   className="h-5 w-5 text-black"
//                   fill="none"
//                   stroke="currentColor"
//                   viewBox="0 0 24 24"
//                 >
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth="1.5"
//                     d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"
//                   />
//                 </svg>
//               </div>
//               <h3 className="mb-4 text-2xl font-medium tracking-tight text-black">
//                 Global Edge
//               </h3>
//               <p className="text-base leading-relaxed text-black/50">
//                 Your static assets are distributed across 150+ edge nodes
//                 globally. Consistently fast latency, no matter where your users
//                 are.
//               </p>
//             </div>

//             {/* Feature 3 */}
//             <div className="group bg-white p-12 transition-colors duration-500 hover:bg-zinc-50">
//               <div className="mb-10 flex h-12 w-12 items-center justify-center rounded-full border border-black/20 transition-colors group-hover:border-black/60">
//                 <svg
//                   className="h-5 w-5 text-black"
//                   fill="none"
//                   stroke="currentColor"
//                   viewBox="0 0 24 24"
//                 >
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth="1.5"
//                     d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
//                   />
//                 </svg>
//               </div>
//               <h3 className="mb-4 text-2xl font-medium tracking-tight text-black">
//                 Immutable SSL
//               </h3>
//               <p className="text-base leading-relaxed text-black/50">
//                 Every domain attached to your project is automatically secured
//                 with an auto-renewing TLS certificate from Let's Encrypt.
//               </p>
//             </div>
//           </div>
//         </section>

//         {/* Developer Experience / Code Section */}
//         {/*   <section
//           className="mx-auto max-w-7xl border-t border-black/10 py-32"
//           id="cli"
//         >
//           <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2 lg:gap-24">
//             <div>
//               <h2 className="mb-8 text-4xl font-medium tracking-tighter text-black md:text-6xl">
//                 The terminal is your canvas.
//               </h2>
//               <p className="mb-10 text-xl leading-relaxed tracking-tight text-black/50">
//                 Install our lightweight, rust-based CLI tool to deploy directly
//                 from your local machine. No dashboards needed unless you
//                 absolutely want them.
//               </p>
//               <a
//                 href="#"
//                 className="group inline-flex items-center text-lg font-medium text-black transition-colors hover:text-black/70"
//               >
//                 View CLI Reference
//                 <span className="ml-2 transition-transform group-hover:translate-x-1">
//                   →
//                 </span>
//               </a>
//             </div>

//             <div className="group relative overflow-hidden rounded-2xl border border-black/10 bg-zinc-50 p-8 shadow-[0_0_40px_rgba(0,0,0,0.02)] transition-colors duration-500 hover:border-black/20">
//               <div className="mb-8 flex gap-2.5">
//                 <div className="h-3 w-3 rounded-full bg-black/20"></div>
//                 <div className="h-3 w-3 rounded-full bg-black/20"></div>
//                 <div className="h-3 w-3 rounded-full bg-black/20"></div>
//               </div>
//               <pre className="font-mono text-[15px] leading-loose md:text-base">
//                 <div className="text-black/80">
//                   <span className="mr-4 text-zinc-400">~</span>
//                   <span className="font-semibold text-black">npm</span> install
//                   -g quikploy
//                 </div>
//                 <div className="mb-4 text-black/40">
//                   + quikploy@2.0.4 added in 0.8s
//                 </div>

//                 <div className="text-black/80">
//                   <span className="mr-4 text-zinc-400">~/project</span>
//                   <span className="font-semibold text-black">
//                     quikploy
//                   </span>{" "}
//                   deploy --prod
//                 </div>

//                 <div className="mt-4 flex items-center gap-3 text-black/60">
//                   <div className="h-1.5 w-1.5 animate-pulse rounded-full bg-black"></div>
//                   Analyzing directory...
//                 </div>
//                 <div className="flex items-center gap-3 text-black/60">
//                   <div className="h-1.5 w-1.5 rounded-full bg-black"></div>
//                   Uploading 142 assets to edge network
//                 </div>

//                 <div className="mt-6 border-t border-black/10 pt-6 text-black">
//                   <span className="font-bold text-black">✓</span> Success!
//                   Deployed in 1.2s
//                   <br />
//                   <a
//                     href="#"
//                     className="text-black underline decoration-black/30 underline-offset-4 transition-colors hover:decoration-black"
//                   >
//                     https://myapp.quikploy.app
//                   </a>
//                 </div>
//               </pre>
//             </div>
//           </div>
//         </section> */}
//       </main>

//       {/* Footer */}
//       <footer className="mx-auto mt-12 flex max-w-7xl flex-col items-center justify-between gap-8 border-t border-black/10 px-6 py-12 md:flex-row md:px-12">
//         <div className="text-sm tracking-tight text-black/40">
//           © {new Date().getFullYear()} Quikploy Inc. All rights reserved.
//         </div>
//         <div className="flex gap-8 text-sm font-medium text-black/40">
//           <a
//             href="#"
//             className="transition-colors duration-300 hover:text-black"
//           >
//             Twitter / X
//           </a>
//           <a
//             href="#"
//             className="transition-colors duration-300 hover:text-black"
//           >
//             GitHub
//           </a>
//           <a
//             href="#"
//             className="transition-colors duration-300 hover:text-black"
//           >
//             System Status
//           </a>
//         </div>
//       </footer>
//     </div>
//   );
// };

export function Landing() {
  return (
    <div>
      <h1>Landing Page</h1>
      <Link
        to={"/sign-in"}
        className={cn(
          buttonVariants({
            size: "sm",
          }),
        )}
      >
        Sign In
      </Link>
    </div>
  );
}
