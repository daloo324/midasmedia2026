import type { Metadata } from "next";
import Image from "next/image";
import { ContactCTA } from "@/components/ContactCTA";
import { GreekKey } from "@/components/GreekKey";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Work",
  description:
    "How we built the Midas Media Solutions brand, and the Heritage Horizons launch campaign: crest, wordmark, posters, banners, device rollout and a 14-day social launch.",
};

const deliverables = [
  "Crest and king mark",
  "Custom Greek-style wordmark",
  "Navy and gold colour palette",
  "Greek key pattern system",
  "Campaign poster",
  "Cover banners",
  "Laptop, tablet and phone mockups",
  "Social media templates",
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

const palette = [
  { name: "Midnight Navy", hex: "#0B1E46", className: "bg-navy text-starlight" },
  { name: "Midas Gold", hex: "#E4BC6A", className: "bg-gold text-navy" },
  { name: "Silver Mist", hex: "#E9EDF3", className: "bg-mist text-navy" },
];

export default function WorkPage() {
  return (
    <>
      <PageHeader
        figure="goldKing"
        title={
          <>
            Our own brand, <span className="text-gold">start to finish.</span>
          </>
        }
        intro="Before we design for anyone else, we put ourselves through the same process. Here's how the Midas brand came together, from the first sketch of the crest to the full rollout."
      >
        <dl className="rise mt-10 grid max-w-3xl gap-x-10 gap-y-3 text-[15px] sm:grid-cols-[auto_1fr]" style={{ animationDelay: "300ms" }}>
          <dt className="font-bold text-gold">Client</dt>
          <dd className="text-starlight">Midas Media Solutions</dd>
          <dt className="font-bold text-gold">Services</dt>
          <dd className="text-starlight">Identity, content, web</dd>
          <dt className="font-bold text-gold">Line</dt>
          <dd className="text-starlight">Consistent content. Stronger brands.</dd>
        </dl>
      </PageHeader>

      {/* ───────── HERO IMAGE ───────── */}
      <section className="bg-gold pb-24 pt-4 sm:pb-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <figure className="overflow-hidden rounded-[2rem]">
              <Image
                src="/images/cover.webp"
                alt="Midas cover banner reading Your Brand Partner, split diagonally in navy and gold"
                width={2000}
                height={754}
                className="w-full"
                priority
              />
            </figure>
          </Reveal>

          <div className="mt-20 grid gap-12 text-navy lg:grid-cols-2 lg:gap-20">
            <Reveal>
              <h2 className="font-display text-3xl leading-[1.08] sm:text-4xl">
                The brief: look premium without looking stiff.
              </h2>
              <p className="mt-6 text-lg font-medium leading-relaxed text-navy">
                A design studio&apos;s brand is its first portfolio piece. It had to feel
                valuable and trustworthy, worth paying for, while still having the energy
                and humour of a studio that makes scroll-stopping content.
              </p>
            </Reveal>
            <Reveal delay={120}>
              <h2 className="font-display text-3xl leading-[1.08] sm:text-4xl">
                The idea: a classical king with modern attitude.
              </h2>
              <p className="mt-6 text-lg font-medium leading-relaxed text-navy">
                The Midas myth gave us the gold. The classical world gave us the crest, the
                lettering and the Greek key border. Then we broke the seriousness on purpose:
                mirrored sports shades on a marble statue. That one detail is what people
                remember.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ───────── IDENTITY ───────── */}
      <section className="relative overflow-hidden bg-navy py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <h2 className="max-w-3xl font-display text-4xl leading-[1.05] text-starlight sm:text-5xl">
              The crest, the wordmark, <span className="text-gold">the colours.</span>
            </h2>
          </Reveal>

          <div className="mt-14 grid gap-5 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <div className="relative flex h-full items-center justify-center overflow-hidden rounded-[2rem] bg-navy-deep p-12">
                <GreekKey className="absolute inset-0 text-navy-soft opacity-50" />
                <Image
                  src="/images/crest-badge.webp"
                  alt="The Midas crest: a bearded king with a crown inside a Greek key circle"
                  width={600}
                  height={610}
                  className="relative w-full max-w-xs"
                />
              </div>
            </Reveal>
            <div className="grid gap-5 lg:col-span-7">
              <Reveal delay={100}>
                <div className="flex flex-col items-center justify-center gap-6 rounded-[2rem] bg-mist p-10 sm:flex-row sm:p-14">
                  <Image src="/images/king-mark.png" alt="" width={510} height={852} className="h-28 w-auto" />
                  <div>
                    <Image
                      src="/images/wordmark-navy.png"
                      alt="Midas wordmark"
                      width={724}
                      height={178}
                      className="h-14 w-auto sm:h-16"
                    />
                    <p className="mt-2 text-sm font-medium tracking-[0.22em] text-navy">MEDIA SOLUTIONS</p>
                  </div>
                </div>
              </Reveal>
              <Reveal delay={180}>
                <div className="grid gap-3 sm:grid-cols-3">
                  {palette.map((c) => (
                    <div key={c.hex} className={`flex h-36 flex-col justify-end rounded-[1.5rem] p-5 ${c.className}`}>
                      <p className="font-display text-lg">{c.name}</p>
                      <p className="text-[15px] font-semibold">{c.hex}</p>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ───────── CAMPAIGN ───────── */}
      <section className="bg-mist py-24 text-navy sm:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <figure className="overflow-hidden rounded-[2rem]">
              <Image
                src="/images/statue-poster.webp"
                alt="Campaign poster: marble statue of a king wearing a gold crown and reflective sunglasses"
                width={1400}
                height={1400}
                className="w-full"
              />
            </figure>
          </Reveal>
          <Reveal delay={120}>
            <h2 className="font-display text-4xl leading-[1.05] sm:text-5xl">The poster that stops the scroll.</h2>
            <p className="mt-6 text-lg leading-relaxed text-navy">
              The launch poster puts everything in one frame: the giant wordmark behind, the
              marble king in front, the crest as a sign-off and the brand line in plain sight.
              Built square for social, it works just as well printed.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ───────── ROLLOUT ───────── */}
      <section className="bg-gold py-24 text-navy sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="grid gap-6 lg:grid-cols-2 lg:items-end">
            <div>
              <h2 className="font-display text-4xl leading-[1.05] sm:text-5xl">One system, every screen.</h2>
            </div>
            <p className="max-w-md text-lg font-medium leading-relaxed text-navy lg:justify-self-end">
              Same colours, same lettering, same king, whether it&apos;s a laptop homepage,
              a tablet or a phone lock screen.
            </p>
          </Reveal>
          <div className="mt-14 grid gap-5 lg:grid-cols-2">
            <Reveal>
              <figure className="overflow-hidden rounded-[2rem] bg-navy">
                <Image
                  src="/images/devices-gold.webp"
                  alt="Midas branding on a laptop, tablet and phone with gold monstera leaves"
                  width={1300}
                  height={1271}
                  className="w-full"
                />
              </figure>
            </Reveal>
            <Reveal delay={120} className="flex flex-col gap-5">
              <figure className="overflow-hidden rounded-[2rem] bg-navy">
                <Image
                  src="/images/devices-cover.webp"
                  alt="Midas brand shown across laptop, tablet and phone screens"
                  width={1400}
                  height={713}
                  className="w-full"
                />
              </figure>
              <div className="flex-1 rounded-[2rem] bg-navy p-8 text-starlight sm:p-10">
                <h3 className="font-display text-2xl text-gold">What we delivered</h3>
                <ul className="mt-6 grid gap-x-6 gap-y-3 text-[15px] sm:grid-cols-2">
                  {deliverables.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </div>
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
