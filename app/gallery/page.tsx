export default function GalleryPage() {
  const images = [
    "/hero.jpg",
    "/hero1.jpg",
    "/hero2.jpg",
    "/hero3.jpg",
  ];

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
        <div className="mx-auto max-w-7xl">
          <h1 className="mb-4 text-center text-5xl font-bold text-pink-400 drop-shadow-[0_0_14px_rgba(244,114,182,0.8)]">
            Gallery
          </h1>
          <p className="mx-auto mb-12 max-w-3xl text-center text-lg leading-8 text-zinc-300">
            A look at some of the styles, finishes, and braid work that define the Braids by Dlexiz experience.
          </p>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {images.map((image, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-[1.75rem] border border-pink-500/15 bg-zinc-950 shadow-[0_0_20px_rgba(236,72,153,0.08)]"
              >
                <img
                  src={image}
                  alt={`Braids by Dlexiz style ${index + 1}`}
                  className="h-[340px] w-full object-cover transition duration-300 hover:scale-105"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}