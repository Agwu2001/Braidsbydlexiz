export default function ContactPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <nav className="sticky top-0 z-50 border-b border-pink-500/20 bg-black/85 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="/" className="text-2xl font-extrabold text-pink-400">
            Braids by Dlexiz
          </a>
          <div className="flex flex-wrap gap-5 text-sm font-medium md:text-base">
            <a href="/" className="transition hover:text-pink-400">Home</a>
            <a href="/gallery" className="transition hover:text-pink-400">Gallery</a>
            <a href="/services" className="transition hover:text-pink-400">Services</a>
            <a href="/contact" className="transition hover:text-pink-400">Contact</a>
          </div>
        </div>
      </nav>

      <section className="px-6 py-16">
        <div className="mx-auto max-w-5xl rounded-[2rem] border border-pink-500/15 bg-zinc-950 p-8 shadow-[0_0_24px_rgba(236,72,153,0.08)] md:p-12">
          <h1 className="mb-4 text-center text-5xl font-bold text-pink-400 drop-shadow-[0_0_14px_rgba(244,114,182,0.8)]">
            Contact
          </h1>
          <p className="mx-auto mb-10 max-w-2xl text-center text-lg leading-8 text-zinc-300">
            Ready to book your next style? Reach out and let’s get you scheduled.
          </p>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-[1.75rem] border border-pink-500/15 bg-black/40 p-8 text-center">
              <h2 className="mb-4 text-2xl font-bold text-pink-400">Phone</h2>
              <a href="tel:+13463227505" className="text-lg text-zinc-200 hover:text-pink-300">
                (346) 322-7505
              </a>
            </div>

            <div className="rounded-[1.75rem] border border-pink-500/15 bg-black/40 p-8 text-center">
              <h2 className="mb-4 text-2xl font-bold text-pink-400">Email</h2>
              <a
                href="mailto:braidbydlexiz@gmail.com"
                className="break-all text-lg text-zinc-200 hover:text-pink-300"
              >
                braidbydlexiz@gmail.com
              </a>
            </div>

            <div className="rounded-[1.75rem] border border-pink-500/15 bg-black/40 p-8 text-center">
              <h2 className="mb-4 text-2xl font-bold text-pink-400">Instagram</h2>
              <a
                href="https://instagram.com/braidbydlexiz"
                target="_blank"
                className="text-lg text-zinc-200 hover:text-pink-300"
              >
                @braidbydlexiz
              </a>
            </div>

            <div className="rounded-[1.75rem] border border-pink-500/15 bg-black/40 p-8 text-center">
              <h2 className="mb-4 text-2xl font-bold text-pink-400">Location</h2>
              <p className="text-lg text-zinc-200">Houston, TX</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}