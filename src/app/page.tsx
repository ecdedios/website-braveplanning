import Image from "next/image";
import Link from "next/link";
import { SignupForm } from "@/components/SignupForm";
import { SocialLinks } from "@/components/SocialLinks";

const coming = [
  {
    title: "Their life, their kind of party",
    body: "Start with their stories, their favorite foods, their worst jokes. We'll help you turn what you already know into a gathering people talk about for years.",
    image: "/images/san_antonio_texas_celebration_of_life_card1.jpg",
    alt: "Friends raising their drinks together in a toast, laughing",
  },
  {
    title: "Clear steps, no guesswork",
    body: "You're doing this on a hard week. Brave X breaks it into small, doable steps so you always know what's next and what can wait.",
    image: "/images/san_antonio_texas_celebration_of_life_card2.jpg",
    alt: "A glowing neon sign reading Bar, Cocktails, Dreams, Disco, Party",
  },
  {
    title: "Rooted in San Antonio",
    body: "Local ideas, local flavors, local ways of coming together. We're starting here because this city knows how to throw a party with heart.",
    image: "/images/san_antonio_texas_celebration_of_life_card3.jpg",
    alt: "Diners gathered along the San Antonio River Walk at night, lights reflecting on the water",
  },
];

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="absolute left-4 top-4 z-50 -translate-y-24 rounded-full bg-cocoa px-5 py-3 font-semibold text-cream focus:translate-y-0"
      >
        Skip to content
      </a>

      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-6 sm:px-8">
        {/* Text wordmark placeholder until a logo file is supplied. */}
        <Link href="/" className="font-display text-2xl font-black tracking-tight text-terracotta-deep">
          Brave X
        </Link>
        <a
          href="#signup"
          className="rounded-full border-2 border-cocoa px-5 py-2 text-sm font-bold text-cocoa transition hover:bg-marigold"
        >
          Get on the list
        </a>
      </header>

      <main id="main" className="flex-1">
        {/* 1. Hero */}
        <section className="mx-auto grid w-full max-w-6xl items-center gap-10 px-5 pb-16 pt-6 sm:px-8 md:grid-cols-2 md:gap-14 md:pb-24 md:pt-12">
          <div>
            <p className="mb-4 inline-block rounded-full bg-marigold px-4 py-1 text-sm font-bold uppercase tracking-wider text-cocoa">
              Coming soon · San Antonio
            </p>
            <h1 className="font-display text-5xl font-black leading-[1.05] tracking-tight text-cocoa sm:text-6xl lg:text-7xl">
              A real party for a real&nbsp;life.
            </h1>
            <p className="mt-6 max-w-lg text-xl text-cocoa-soft">
              This is hard. Here&rsquo;s how to make it beautiful.
            </p>
            <div className="mt-8">
              <SignupForm />
            </div>
          </div>
          <Image
            src="/images/san_antonio_texas_celebration_of_life_hero.jpg"
            alt="A crowd gathered together in warm red light at a celebration in San Antonio"
            width={1200}
            height={1440}
            preload
            sizes="(min-width: 768px) 50vw, 100vw"
            className="aspect-[4/5] w-full rounded-3xl object-cover md:aspect-[5/6]"
          />
        </section>

        {/* 2. What's coming */}
        <section aria-labelledby="coming-heading" className="bg-sand py-16 md:py-24">
          <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
            <h2
              id="coming-heading"
              className="font-display max-w-2xl text-4xl font-black leading-tight tracking-tight sm:text-5xl"
            >
              What&rsquo;s coming to San Antonio
            </h2>
            <p className="mt-4 max-w-2xl text-lg text-cocoa-soft">
              A planning companion for people who want to celebrate a life out loud, and
              don&rsquo;t have time or energy to figure it all out alone.
            </p>

            <ul className="mt-12 grid gap-8 md:grid-cols-3">
              {coming.map((item) => (
                <li key={item.title} className="flex flex-col gap-5">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    width={1000}
                    height={750}
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="aspect-[4/3] w-full rounded-3xl object-cover"
                  />
                  <h3 className="font-display text-2xl font-extrabold leading-snug">{item.title}</h3>
                  <p className="text-cocoa-soft">{item.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 3. CTA */}
        <section id="signup" aria-labelledby="cta-heading" className="bg-terracotta py-16 md:py-24">
          <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
            <h2
              id="cta-heading"
              className="font-display max-w-3xl text-4xl font-black leading-tight tracking-tight text-cream sm:text-5xl"
            >
              Be the first to plan a real celebration of life
            </h2>
            <p className="mt-4 max-w-xl text-lg text-cream/95">
              Leave your email and we&rsquo;ll send one note the day we open the doors in San Antonio.
            </p>
            <div className="mt-8">
              <SignupForm variant="dark" buttonLabel="Count me in" />
            </div>
          </div>
        </section>
      </main>

      {/* 4. Footer */}
      <footer className="bg-cream">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-display text-xl font-black text-terracotta-deep">Brave X</p>
            <p className="mt-1 text-sm text-cocoa-soft">
              &copy; Brave Planning LLC. San Antonio, Texas.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <SocialLinks />
            <Link
              href="/privacy"
              className="text-sm font-semibold text-cocoa underline underline-offset-4 hover:text-terracotta-deep"
            >
              Privacy
            </Link>
          </div>
        </div>
      </footer>
    </>
  );
}
