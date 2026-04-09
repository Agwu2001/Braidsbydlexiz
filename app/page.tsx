export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 border-b border-pink-500/20 bg-black/85 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a
            href="/"
            className="text-2xl font-extrabold tracking-wide text-pink-400 drop-shadow-[0_0_10px_rgba(244,114,182,0.7)]"
          >
            Braids by Dlexiz
          </a>

          <div className="flex flex-wrap gap-5 text-sm font-medium md:text-base">
            <a href="/" className="transition hover:text-pink-400">
              Home
            </a>
            <a href="/gallery" className="transition hover:text-pink-400">
              Gallery
            </a>
            <a href="/services" className="transition hover:text-pink-400">
              Services
            </a>
            <a href="/contact" className="transition hover:text-pink-400">
              Contact
            </a>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="relative flex min-h-[92vh] items-center justify-center overflow-hidden">
        {/* Mobile video */}
<video
  autoPlay
  muted
  loop
  playsInline
  className="absolute inset-0 h-full w-full object-cover md:hidden"
>
  <source src="/vid-mobile.mp4" type="video/mp4" />
</video>

{/* Desktop video */}
<video
  autoPlay
  muted
  loop
  playsInline
  className="absolute inset-0 hidden h-full w-full object-cover md:block"
>
  <source src="/vid.mp4" type="video/mp4" />
</video>

        <div className="absolute inset-0 bg-black/70"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(236,72,153,0.18),transparent_35%),radial-gradient(circle_at_bottom,rgba(244,114,182,0.14),transparent_30%)]"></div>

        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 px-6 py-16 md:grid-cols-2">
          <div className="text-center md:text-left">
            <p className="mb-4 inline-block rounded-full border border-pink-400/40 bg-pink-400/10 px-4 py-2 text-sm uppercase tracking-[0.25em] text-pink-200">
              Welcome to my booking website
            </p>

            <h1 className="mb-5 text-5xl font-extrabold leading-tight md:text-7xl">
              <span className="text-white">Braids by</span>{" "}
              <span className="text-pink-400 drop-shadow-[0_0_18px_rgba(244,114,182,0.85)]">
                Dlexiz
              </span>
            </h1>

            <p className="mb-8 max-w-2xl text-lg leading-8 text-zinc-200 md:text-xl">
              Clean parts, bold styles, and a premium braiding experience in
              Houston. Neat work, confident looks, and a finish that stands out.
            </p>

            <div className="flex flex-wrap justify-center gap-4 md:justify-start">
              <a
                href="/contact"
                className="rounded-full bg-pink-500 px-7 py-3 text-base font-semibold text-white shadow-[0_0_20px_rgba(236,72,153,0.45)] transition hover:bg-pink-400"
              >
                Book Appointment
              </a>

              <a
                href="/gallery"
                className="rounded-full border border-pink-400/40 bg-black/40 px-7 py-3 text-base font-semibold text-pink-200 transition hover:bg-pink-500/10 hover:text-white"
              >
                View Styles
              </a>
            </div>

            <div className="mt-10 flex flex-wrap justify-center gap-6 text-sm text-zinc-300 md:justify-start">
              <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">
                Located in Houston TX
              </span>
              <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">
                Premium Braiding
              </span>
            </div>
          </div>

          <div className="flex justify-center">
            <div className="w-full max-w-md rounded-[2rem] border border-pink-400/20 bg-black/45 p-6 shadow-[0_0_35px_rgba(236,72,153,0.18)] backdrop-blur-sm">
              <div className="flex justify-center">
                <img
                  src="/logo.jpg"
                  alt="Braids by Dlexiz logo"
                  className="h-72 w-72 rounded-full border-4 border-pink-400/70 object-cover shadow-[0_0_35px_rgba(236,72,153,0.55)]"
                />
              </div>

              <div className="mt-6 text-center">
                <h2 className="text-3xl font-bold text-pink-400 drop-shadow-[0_0_14px_rgba(244,114,182,0.8)]">
                  Braids by Dlexiz
                </h2>
                <p className="mt-3 text-base leading-7 text-zinc-300">
                  Stylish braids, polished finishes, and a look that keeps you
                  confident from appointment to aftercare.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="bg-[#050505] px-6 py-16">
        <div className="mx-auto max-w-6xl rounded-[2rem] border border-pink-500/15 bg-zinc-950 p-8 shadow-[0_0_28px_rgba(236,72,153,0.08)] md:p-12">
          <h2 className="mb-6 text-center text-4xl font-bold text-pink-400 drop-shadow-[0_0_14px_rgba(244,114,182,0.7)]">
            Luxury Braiding Energy
          </h2>

          <p className="mx-auto max-w-4xl text-center text-lg leading-9 text-zinc-300">
            At Braids by Dlexiz, the focus is simple: clean styling, detailed
            parts, long-lasting looks, and a polished finish every single time.
            This brand is about beauty, confidence, and a premium experience
            from the moment a client lands on the page.
          </p>
        </div>
      </section>

      {/* HIGHLIGHTS */}
      <section className="bg-black px-6 py-16">
        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
          <div className="rounded-[1.75rem] border border-pink-500/15 bg-zinc-950 p-8 text-center shadow-[0_0_18px_rgba(236,72,153,0.08)]">
            <h3 className="mb-4 text-2xl font-bold text-pink-400">Signature Looks</h3>
            <p className="leading-8 text-zinc-300">
              Custom braid styles designed to stand out in a clean and stylish
              way.
            </p>
          </div>

          <div className="rounded-[1.75rem] border border-pink-500/15 bg-zinc-950 p-8 text-center shadow-[0_0_18px_rgba(236,72,153,0.08)]">
            <h3 className="mb-4 text-2xl font-bold text-pink-400">Professional Finish</h3>
            <p className="leading-8 text-zinc-300">
              Neat parts, proper detail, and polished work that keeps clients
              looking fresh.
            </p>
          </div>

          <div className="rounded-[1.75rem] border border-pink-500/15 bg-zinc-950 p-8 text-center shadow-[0_0_18px_rgba(236,72,153,0.08)]">
            <h3 className="mb-4 text-2xl font-bold text-pink-400">Houston Based</h3>
            <p className="leading-8 text-zinc-300">
              Serving clients in Houston with bold beauty and booking-ready
              convenience.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-pink-500/10 bg-[#050505] px-6 py-16">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="mb-4 text-4xl font-bold text-pink-400 drop-shadow-[0_0_14px_rgba(244,114,182,0.7)]">
            Ready to Book?
          </h2>
          <p className="mb-8 text-lg leading-8 text-zinc-300">
            View styles, reach out, and lock in your next look with Braids by
            Dlexiz.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="/contact"
              className="rounded-full bg-pink-500 px-8 py-3 font-semibold text-white shadow-[0_0_20px_rgba(236,72,153,0.45)] transition hover:bg-pink-400"
            >
              Book Appointment
            </a>
            <a
              href="/services"
              className="rounded-full border border-pink-400/40 bg-transparent px-8 py-3 font-semibold text-pink-200 transition hover:bg-pink-500/10"
            >
              View Services
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}