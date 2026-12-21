import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy",
  description: "What Brave Planning collects when you join the list, why, and how to have it removed.",
  alternates: { canonical: "/privacy" },
};

const h2 = "font-display mt-12 text-2xl font-extrabold tracking-tight";

export default function PrivacyPage() {
  return (
    <>
      <header className="mx-auto flex w-full max-w-3xl items-center justify-between px-5 py-6 sm:px-8">
        <Link href="/" className="font-display text-2xl font-black tracking-tight text-terracotta-deep">
          Brave Planning
        </Link>
      </header>

      <main className="mx-auto w-full max-w-3xl flex-1 px-5 pb-20 pt-6 sm:px-8">
        <h1 className="font-display text-4xl font-black leading-tight tracking-tight sm:text-5xl">
          Privacy, in plain words
        </h1>
        <p className="mt-4 text-lg text-cocoa-soft">Last updated December 21, 2026.</p>
        <p className="mt-6">
          You&rsquo;re trusting us with something small but real: your email address. Here&rsquo;s exactly what we
          do with it.
        </p>

        <h2 className={h2}>What we collect</h2>
        <ul className="mt-3 list-disc space-y-2 pl-6">
          <li>
            <strong>Your email address</strong>, only if you type it into our signup form.
          </li>
          <li>
            <strong>The date and time you signed up.</strong>
          </li>
        </ul>
        <p className="mt-3">
          To keep bots from flooding the form, the server briefly looks at your IP address to count how many times
          it has been used. That count is held in memory only. We don&rsquo;t save your IP address with your signup.
        </p>

        <h2 className={h2}>Why we collect it</h2>
        <p className="mt-3">
          One reason: to send you a note when Brave Planning opens in San Antonio. We won&rsquo;t sell your email,
          rent it, or share it for anyone else&rsquo;s marketing.
        </p>

        <h2 className={h2}>Cookies and tracking</h2>
        <p className="mt-3">
          This page sets no cookies and runs no analytics or advertising trackers.
        </p>

        <h2 className={h2}>Who handles your data</h2>
        <p className="mt-3">
          Our website runs behind Cloudflare, which routes and protects web traffic, so it sees visits to the site as
          they pass through. Signups are stored in a database on a server we control. We use a hosting provider
          for that server, and we keep backups of the list.
        </p>

        <h2 className={h2}>How long we keep it</h2>
        <p className="mt-3">
          Until we&rsquo;ve sent your launch note and you no longer want to hear from us, or until you ask us to
          remove it, whichever comes first. Backups roll off within about 14 days of a removal.
        </p>

        <h2 className={h2}>Your choices</h2>
        <p className="mt-3">
          You can ask us at any time to remove your email or tell you what we have.{" "}
          {CONTACT_EMAIL ? (
            <>
              Write to{" "}
              <a className="font-semibold underline underline-offset-4 hover:text-terracotta-deep" href={`mailto:${CONTACT_EMAIL}`}>
                {CONTACT_EMAIL}
              </a>{" "}
              and we&rsquo;ll take care of it.
            </>
          ) : (
            <>Contact details will be listed here before launch.</>
          )}
        </p>

        <h2 className={h2}>Changes</h2>
        <p className="mt-3">
          If this changes in a way that matters, we&rsquo;ll update this page and the date at the top.
        </p>

        <p className="mt-12">
          <Link href="/" className="font-semibold underline underline-offset-4 hover:text-terracotta-deep">
            &larr; Back to Brave Planning
          </Link>
        </p>
      </main>
    </>
  );
}
