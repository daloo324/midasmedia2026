import type { Metadata } from "next";
import Image from "next/image";
import { ContactCTA } from "@/components/ContactCTA";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Client work by Midas Media: the Munchie Munchie brand identity and launch, and the Heritage Horizons 14-day social launch campaign.",
};

// Munchie Munchie: files live in public/images/work/munchie/
const MM = "/images/work/munchie";

const mmPalette = [
  { name: "Orange", hex: "#CC4E14", bg: "#CC4E14", fg: "#FFFFFF" },
  { name: "Cocoa", hex: "#5E331E", bg: "#5E331E", fg: "#F8E9D2" },
  { name: "Cream", hex: "#F8E9D2", bg: "#F8E9D2", fg: "#5E331E" },
  { name: "Saffron", hex: "#F0B20B", bg: "#F0B20B", fg: "#16100E" },
];

const mmInUse = [
  { src: `${MM}/mm-bag.webp`, alt: "Munchie Munchie logo on a white takeaway bag on a restaurant counter" },
  { src: `${MM}/mm-box.webp`, alt: "Munchie Munchie logo on a white food box next to an iced drink" },
  { src: `${MM}/mm-phone.webp`, alt: "A phone showing the Munchie Munchie app icon and an Order on WhatsApp button" },
];

// Launch run, in the order it went out.
const mmPosts = [
  { src: `${MM}/mm-post-queue.webp`, w: 1080, h: 1350, alt: "Teaser post: Sale ke eme!! Drive there, queue, wait, drive back. Something's coming to Mochudi and Pilane." },
  { src: `${MM}/mm-post-taxi.webp`, w: 1080, h: 1350, alt: "Driver post: Got a taxi? Deliver with us." },
  { src: `${MM}/mm-post-rank.webp`, w: 1080, h: 1080, alt: "Driver sign-up post: Waiting at the rank? Get paid to deliver." },
  { src: `${MM}/mm-post-hungry.webp`, w: 1080, h: 1620, alt: "Customer post: Hungry? Just WhatsApp us. No app needed, local taxi to your door, pay with Orange Money." },
];

const mmDeliverables = [
  "Logo and app icon",
  "Colour palette and type",
  "Brand guide",
  "Logo animation",
  "Launch video",
  "Launch social posts",
  "Customer and restaurant flyers",
  "Business cards",
];

// Heritage Horizons: the 14-day launch run, in the order it went out.
const hhPosts = [
  { src: "/images/work/hh/hh-01.webp", alt: "180+ places that tell our story" },
  { src: "/images/work/hh/hh-02.webp", alt: "1,000+ km from Gaborone. Distance shouldn't decide who gets to see it." },
  { src: "/images/work/hh/hh-05.webp", alt: "Botswana's heritage in your hands: a learner in a VR headset" },
  { src: "/images/work/hh/hh-07.webp", alt: "Our first tour: the Three Dikgosi, up close" },
  { src: "/images/work/hh/hh-09.webp", alt: "Six virtues. One tour." },
  { src: "/images/work/hh/hh-10.webp", alt: "Every tour starts here: a camera rig behind the scenes" },
  { src: "/images/work/hh/hh-12.webp", alt: "A field trip without the bus" },
  { src: "/images/work/hh/hh-14.webp", alt: "Explore. Learn. Belong. Anywhere." },
];
const hhCarousel = ["s1", "s2", "s3", "s4", "s5"].map((k, i) => ({
  src: `/images/work/hh/hh-${k}.webp`,
  alt: `What is Heritage Horizons? Carousel slide ${i + 1} of 5`,
}));

export default function WorkPage() {
  return (
    <>
      <PageHeader
        figure="goldKing"
        title={
          <>
            Businesses we&apos;ve helped <span className="text-gold">look the part.</span>
          </>
        }
        intro="Real brands for real Botswana businesses. Here's what we made, and why."
      >
        <div className="rise mt-10 flex flex-wrap gap-3" style={{ animationDelay: "300ms" }}>
          <a href="#munchie-munchie" className="btn btn--gold">Munchie Munchie</a>
          <a href="#heritage-horizons" className="btn btn--cream">Heritage Horizons</a>
        </div>
      </PageHeader>

      {/* ───────── CLIENT: MUNCHIE MUNCHIE ───────── */}
      <section id="munchie-munchie" className="scroll-mt-24 bg-mist pb-24 pt-20 text-navy sm:pb-32 sm:pt-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-7">
              <h2 className="font-display text-4xl leading-[1.05] sm:text-5xl">
                Munchie Munchie: <span className="text-gold-deep">a brand you can order from.</span>
              </h2>
              <p className="mt-8 max-w-xl text-lg leading-relaxed">
                Munchie Munchie is food delivery on WhatsApp in Gaborone and Kgatleng. Say hi,
                pick a restaurant, pay by card, and a local taxi brings it over. We built the
                brand from the first sketch to launch.
              </p>
              <dl className="mt-8 grid gap-x-10 gap-y-3 text-[15px] sm:grid-cols-[auto_1fr]">
                <dt className="font-bold text-gold-deep">Client</dt>
                <dd>Munchie Munchie</dd>
                <dt className="font-bold text-gold-deep">Services</dt>
                <dd>Brand identity, motion, social content, print</dd>
                <dt className="font-bold text-gold-deep">Line</dt>
                <dd>Food delivery on WhatsApp.</dd>
              </dl>
            </Reveal>
            <Reveal delay={120} className="lg:col-span-5">
              <figure className="overflow-hidden rounded-[2rem]">
                <Image
                  src={`${MM}/mm-taxi.webp`}
                  alt="An orange taxi with its boot open and a Munchie Munchie delivery bag inside, at sunset"
                  width={928}
                  height={1152}
                  className="w-full"
                  priority
                />
              </figure>
            </Reveal>
          </div>

          <div className="mt-20 grid gap-12 lg:grid-cols-2 lg:gap-20">
            <Reveal>
              <h3 className="font-display text-3xl leading-[1.08] sm:text-4xl">
                The brief: fast, local, impossible to miss.
              </h3>
              <p className="mt-6 text-lg font-medium leading-relaxed">
                The whole business runs inside a chat. So the brand had to work as a tiny
                WhatsApp picture first, then on bags, boxes and the boot of a taxi.
                Playful and bold, warm reds and oranges, for everyone.
              </p>
            </Reveal>
            <Reveal delay={120}>
              <h3 className="font-display text-3xl leading-[1.08] sm:text-4xl">
                The idea: an order with a bite out of it.
              </h3>
              <p className="mt-6 text-lg font-medium leading-relaxed">
                The logo is a chat bubble with a bite taken out of the corner. Chat, then
                munch. Custom stacked lettering sits inside it, and the bubble shrinks down to
                a single M for the app icon and WhatsApp profile.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ───────── MUNCHIE: IDENTITY ───────── */}
      <section className="bg-navy py-24 text-starlight sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <h2 className="max-w-3xl font-display text-4xl leading-[1.05] sm:text-5xl">
              The logo, the icon, <span className="text-gold">the warm kitchen.</span>
            </h2>
          </Reveal>

          <div className="mt-14 grid gap-5 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <div className="flex h-full items-center justify-center rounded-[2rem] p-12 sm:p-16" style={{ background: "#F8E9D2" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`${MM}/mm-logo.svg`} alt="The Munchie Munchie logo: a bitten orange chat bubble with stacked lettering" className="w-full max-w-md" />
              </div>
            </Reveal>
            <div className="grid grid-cols-2 gap-5 lg:col-span-5">
              <Reveal delay={100}>
                <div className="flex aspect-square items-center justify-center rounded-[2rem] p-10" style={{ background: "#CC4E14" }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`${MM}/mm-logo-white.svg`} alt="The Munchie Munchie logo in white on orange" className="w-full" />
                </div>
              </Reveal>
              <Reveal delay={160}>
                <div className="flex aspect-square items-center justify-center rounded-[2rem] p-10" style={{ background: "#5E331E" }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`${MM}/mm-icon.svg`} alt="The Munchie Munchie app icon: the bitten bubble with a single M" className="w-3/5" />
                </div>
              </Reveal>
            </div>
          </div>

          <Reveal delay={200}>
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {mmPalette.map((c) => (
                <div key={c.hex} className="flex h-36 flex-col justify-end rounded-[1.5rem] p-5" style={{ background: c.bg, color: c.fg }}>
                  <p className="text-lg font-bold">{c.name}</p>
                  <p className="text-[15px] font-semibold">{c.hex}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ───────── MUNCHIE: IN USE ───────── */}
      <section className="bg-mist py-24 text-navy sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="grid gap-6 lg:grid-cols-2 lg:items-end">
            <h2 className="font-display text-4xl leading-[1.05] sm:text-5xl">Built for the bag and the chat.</h2>
            <p className="max-w-md text-lg font-medium leading-relaxed lg:justify-self-end">
              One bubble on every surface: takeaway bags, food boxes and the phone where every
              order starts.
            </p>
          </Reveal>
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {mmInUse.map((p, i) => (
              <Reveal key={p.src} delay={i * 80}>
                <figure className="overflow-hidden rounded-[1.5rem]">
                  <Image src={p.src} alt={p.alt} width={1131} height={588} className="aspect-[4/3] w-full object-cover" />
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── MUNCHIE: LAUNCH ───────── */}
      <section className="bg-gold py-24 text-navy sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
            <Reveal>
              <figure className="overflow-hidden rounded-[2rem] bg-navy">
                <video
                  src={`${MM}/mm-launch.mp4`}
                  poster={`${MM}/mm-launch-poster.webp`}
                  className="aspect-square w-full"
                  autoPlay
                  muted
                  loop
                  playsInline
                  aria-label="Munchie Munchie launch video: Hungry? Food delivery on WhatsApp."
                />
              </figure>
            </Reveal>
            <Reveal delay={120}>
              <h2 className="font-display text-4xl leading-[1.05] sm:text-5xl">A launch video that ends in a chat.</h2>
              <p className="mt-6 text-lg font-medium leading-relaxed">
                Twenty seconds, one question: Hungry? The answer is a WhatsApp chat with your
                favourite spots inside it, and the number to send hi to.
              </p>
              <div className="mt-10 rounded-[2rem] bg-navy p-8 text-starlight sm:p-10">
                <h3 className="font-display text-2xl text-gold">What we delivered</h3>
                <ul className="mt-6 grid gap-x-6 gap-y-3 text-[15px] sm:grid-cols-2">
                  {mmDeliverables.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

        </div>
      </section>

      {/* ───────── MUNCHIE: LAUNCH POSTS ───────── */}
      <section className="bg-navy py-24 text-starlight sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="grid gap-6 lg:grid-cols-2 lg:items-end">
            <h2 className="font-display text-4xl leading-[1.05] sm:text-5xl">
              Tease, recruit, <span className="text-gold">then feed.</span>
            </h2>
            <p className="max-w-md text-lg leading-relaxed lg:justify-self-end">
              The launch run in order: a teaser about the queue, two posts to sign up taxi
              drivers, then the one that tells customers to say hi.
            </p>
          </Reveal>
          <div className="mt-14 columns-2 gap-5 lg:columns-4">
            {mmPosts.map((p, i) => (
              <Reveal key={p.src} delay={i * 80} className="mb-5 break-inside-avoid">
                <figure className="overflow-hidden rounded-[1.5rem]">
                  <Image src={p.src} alt={p.alt} width={p.w} height={p.h} className="w-full" />
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── MUNCHIE: PRINT ───────── */}
      <section className="bg-mist py-24 text-navy sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="grid gap-6 lg:grid-cols-2 lg:items-end">
            <h2 className="font-display text-4xl leading-[1.05] sm:text-5xl">On paper, too.</h2>
            <p className="max-w-md text-lg font-medium leading-relaxed lg:justify-self-end">
              A5 flyers for customers and restaurants, and business cards with a QR code that
              opens the chat.
            </p>
          </Reveal>
          <div className="mt-14 grid gap-5 lg:grid-cols-2">
            <Reveal>
              <figure className="overflow-hidden rounded-[2rem]">
                <Image
                  src={`${MM}/mm-flyers.webp`}
                  alt="Two Munchie Munchie A5 flyers: Hungry? Just WhatsApp us, and More orders. Zero drivers."
                  width={1600}
                  height={1280}
                  className="aspect-[4/3] w-full object-cover"
                />
              </figure>
            </Reveal>
            <Reveal delay={120}>
              <figure className="overflow-hidden rounded-[2rem]">
                <Image
                  src={`${MM}/mm-cards.webp`}
                  alt="Munchie Munchie business cards, front and back, on a wooden table"
                  width={1600}
                  height={1067}
                  className="aspect-[4/3] w-full object-cover"
                />
              </figure>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ───────── CLIENT: HERITAGE HORIZONS ───────── */}
      <section id="heritage-horizons" className="scroll-mt-24 bg-navy py-24 text-starlight sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="grid gap-10 lg:grid-cols-2 lg:items-end">
            <h2 className="font-display text-4xl leading-[1.05] sm:text-5xl">
              Heritage Horizons: <span className="text-gold">a launch, day by day.</span>
            </h2>
            <div>
              <p className="max-w-xl text-lg leading-relaxed">
                Heritage Horizons takes Botswana&apos;s heritage sites online as 360° and VR
                tours. We built its launch run: fourteen days of posts, two how-it-works
                carousels and matching stories, all in one system, so the feed reads as a
                single story.
              </p>
              <dl className="mt-8 grid gap-x-10 gap-y-3 text-[15px] sm:grid-cols-[auto_1fr]">
                <dt className="font-bold text-gold">Client</dt>
                <dd>Heritage Horizons</dd>
                <dt className="font-bold text-gold">Services</dt>
                <dd>Social content, launch campaign</dd>
                <dt className="font-bold text-gold">Line</dt>
                <dd>Every site, within reach.</dd>
              </dl>
            </div>
          </Reveal>

          <Reveal>
            <figure className="mt-14 overflow-hidden rounded-[2rem]">
              <Image
                src="/images/work/hh/hh-board.webp"
                alt="Six Heritage Horizons launch posts shown together"
                width={2100}
                height={1400}
                className="w-full"
              />
            </figure>
          </Reveal>

          <div className="mt-5 grid grid-cols-2 gap-5 lg:grid-cols-4">
            {hhPosts.map((p, i) => (
              <Reveal key={p.src} delay={(i % 4) * 80}>
                <figure className="overflow-hidden rounded-[1.5rem]">
                  <Image src={p.src} alt={p.alt} width={1080} height={1080} className="w-full" />
                </figure>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-20">
            <h3 className="font-display text-2xl text-gold sm:text-3xl">The carousel: what is it?</h3>
            <p className="mt-3 max-w-xl text-[15px] leading-relaxed">
              Five slides that explain the platform in three ideas: a virtual tour, a national
              record and a classroom tool.
            </p>
          </Reveal>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {hhCarousel.map((p, i) => (
              <Reveal key={p.src} delay={i * 60}>
                <figure className="overflow-hidden rounded-[1.25rem]">
                  <Image src={p.src} alt={p.alt} width={1080} height={1080} className="w-full" />
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
