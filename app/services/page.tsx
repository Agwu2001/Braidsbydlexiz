const serviceCategories = [
  {
    title: "Boho Knotless",
    services: [
      { name: "Shoulder bob (medium)", duration: "5 hours", price: "$240.00" },
      {
        name: "Midback / back length (medium) – 1 human hair bundle",
        duration: "5 hours",
        price: "$270.00",
      },
      {
        name: "Waist length (1 human hair bundle)",
        duration: "6 hours",
        price: "$350.00",
      },
    ],
  },
  {
    title: "Borabraids",
    services: [
      { name: "Borabraids (2 bundles)", duration: "9 hours", price: "$450.00" },
      { name: "Borabraids (3 bundles)", duration: "11 hours", price: "$500.00" },
    ],
  },
  {
    title: "Boxbraid",
    services: [
      {
        name: "Medium boxbraid",
        duration: "3 hours 30 minutes",
        price: "$180.00",
        note: "Midback medium boxbraid",
      },
      {
        name: "Smedium Boxbraids",
        duration: "3 hours 50 minutes",
        price: "$210.00",
        note: "Midback length",
      },
      {
        name: "Small Boxbraid",
        duration: "5 hours",
        price: "$240.00",
        note: "Midback length. 1 step extra is ($40) extra and extends length.",
      },
    ],
  },
  {
    title: "Cornrow",
    services: [
      {
        name: "Feedin / Cornrow (medium)",
        duration: "3 hours",
        price: "$150.00",
      },
      {
        name: "Feedin / Cornrow (small) one layer individual behind",
        duration: "4 hours",
        price: "$200.00",
      },
    ],
  },
  {
    title: "Fulani Braids",
    services: [
      {
        name: "Fulani braids medium back length",
        duration: "4 hours",
        price: "$240.00",
      },
      {
        name: "Fulani braids medium waist length",
        duration: "6 hours",
        price: "$300.00",
      },
      {
        name: "Fulani braids shoulder length",
        duration: "4 hours 5 minutes",
        price: "$210.00",
      },
      {
        name: "Fulani medium butt length",
        duration: "7 hours",
        price: "$320.00",
      },
    ],
  },
  {
    title: "Island Twist",
    services: [
      {
        name: "Medium Island twist midback",
        duration: "4 hours",
        price: "$220.00",
      },
      {
        name: "M-waist length",
        duration: "4 hours 10 minutes",
        price: "$260.00",
      },
      {
        name: "Island twist small butt length",
        duration: "7 hours",
        price: "$400.00",
        note: "Human hair not provided, but can be supplied, or you bring yours, 2 bundles.",
      },
      {
        name: "Medium butt length",
        duration: "5 hours",
        price: "$300.00",
        note: "Human hair not provided, but can be supplied, or you bring yours, 1 bundle.",
      },
    ],
  },
  {
    title: "Kids Braids",
    services: [
      {
        name: "Kids fulani braids (4-8 years)",
        duration: "4 hours",
        price: "$140.00",
      },
      {
        name: "Knotless braid (3-5 years)",
        duration: "3 hours",
        price: "$120.00",
        note: "This is medium.",
      },
      {
        name: "Kids fulani braids (8-12 years)",
        duration: "4 hours",
        price: "$160.00",
      },
      {
        name: "Knotless braid (8-12 years)",
        duration: "3 hours",
        price: "$160.00",
        note: "This is medium.",
      },
      {
        name: "Knotless braid (5-8 years)",
        duration: "3 hours 39 minutes",
        price: "$140.00",
      },
    ],
  },
  {
    title: "Large Knotless",
    services: [
      {
        name: "L knotless waist length",
        duration: "3 hours 40 minutes",
        price: "$200.00",
      },
      {
        name: "L knotless butt length",
        duration: "4 hours",
        price: "$230.00",
      },
      {
        name: "L knotless midback",
        duration: "3 hours",
        price: "$160.00",
      },
    ],
  },
  {
    title: "Locs",
    services: [
      {
        name: "Locs retwist and style",
        duration: "1 hour",
        price: "$100.00",
      },
    ],
  },
  {
    title: "Two Strand Twist",
    services: [
      {
        name: "Two strand twist",
        duration: "2 hours",
        price: "$150.00",
        note: "This is done with natural hair.",
      },
      {
        name: "Two strand twist",
        duration: "2 hours",
        price: "$200.00",
        note: "With extension to shoulder.",
      },
      {
        name: "Two strand twist",
        duration: "3 hours",
        price: "$240.00",
        note: "With extension to waist.",
      },
    ],
  },
  {
    title: "Medium Knotless",
    services: [
      {
        name: "Medium Knotless mid back",
        duration: "4 hours",
        price: "$180.00",
      },
      {
        name: "M knotless waist length",
        duration: "4 hours",
        price: "$225.00",
      },
      {
        name: "M knotless butt length",
        duration: "4 hours 40 minutes",
        price: "$260.00",
      },
    ],
  },
  {
    title: "Mens Style",
    services: [
      { name: "4 stitch", duration: "50 minutes", price: "$55.00" },
      { name: "6/8 stitch braid", duration: "1 hour", price: "$85.00" },
      {
        name: "Two strand twist",
        duration: "1 hour 30 minutes",
        price: "$100.00",
      },
      { name: "Pop smoke braids", duration: "1 hour", price: "$85.00" },
      { name: "Freestyle", duration: "2 hours", price: "$120.00" },
    ],
  },
  {
    title: "Senegalese Twist",
    services: [
      { name: "Small - midback", duration: "4 hours 10 minutes", price: "$240.00" },
      { name: "S - waist length", duration: "5 hours", price: "$320.00" },
      { name: "S butt length", duration: "7 hours", price: "$350.00" },
      { name: "Medium - mid back", duration: "4 hours 5 minutes", price: "$210.00" },
      { name: "Medium - waist length", duration: "4 hours 20 minutes", price: "$250.00" },
      { name: "Medium butt length", duration: "5 hours", price: "$280.00" },
    ],
  },
  {
    title: "Small Knotless",
    services: [
      {
        name: "Small knotless shoulder length",
        duration: "4 hours",
        price: "$200.00",
      },
      {
        name: "S knotless midback",
        duration: "4 hours 40 minutes",
        price: "$260.00",
      },
      {
        name: "S knotless waist length",
        duration: "7 hours",
        price: "$280.00",
      },
      {
        name: "S knotless butt length",
        duration: "7 hours",
        price: "$320.00",
      },
    ],
  },
  {
    title: "Soft Locs",
    services: [
      { name: "Soft locs small", duration: "4 hours", price: "$240.00" },
      { name: "Medium", duration: "3 hours 30 minutes", price: "$200.00" },
    ],
  },
  {
    title: "Stitch Braids",
    services: [
      { name: "2 Stitch", duration: "1 hour", price: "$65.00" },
      {
        name: "4 stitch",
        duration: "1 hour 30 minutes",
        price: "$80.00",
        note: "Braiding hair provided.",
      },
      {
        name: "6 stitch",
        duration: "2 hours",
        price: "$120.00",
        note: "Braiding hair provided.",
      },
      {
        name: "8 stitch",
        duration: "3 hours",
        price: "$150.00",
        note: "Braiding hair provided.",
      },
      {
        name: "10/12 stitch",
        duration: "4 hours",
        price: "$180.00",
        note: "Hair can be provided upon request.",
      },
    ],
  },
  {
    title: "Stitch Ponytail",
    services: [
      { name: "Pony tail big", duration: "4 hours", price: "$180.00" },
      {
        name: "Small ponytail stitch",
        duration: "6 hours",
        price: "$260.00",
      },
      { name: "Medium ponytail", duration: "5 hours", price: "$220.00" },
    ],
  },
  {
    title: "Take Down",
    services: [
      {
        name: "Knotless take down",
        duration: "1 hour",
        price: "$45.00",
        note: "Medium start at $45. Small $65.",
      },
      {
        name: "Soft loc take down",
        duration: "1 hour 30 minutes",
        price: "$80.00",
        note: "Medium $80. Small $110.",
      },
    ],
  },
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <nav className="sticky top-0 z-50 border-b border-pink-500/20 bg-black/85 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a
            href="/"
            className="text-2xl font-extrabold text-pink-400 drop-shadow-[0_0_10px_rgba(244,114,182,0.7)]"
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

      <section className="px-6 py-16">
        <div className="mx-auto max-w-7xl">
          <h1 className="mb-4 text-center text-5xl font-bold text-pink-400 drop-shadow-[0_0_14px_rgba(244,114,182,0.8)]">
            Services
          </h1>

          <p className="mx-auto mb-14 max-w-3xl text-center text-lg leading-8 text-zinc-300">
            Browse available braid styles, pricing, and estimated appointment
            time. Tap any book button to continue to the contact page for now.
          </p>

          <div className="space-y-14">
            {serviceCategories.map((category) => (
              <section key={category.title}>
                <h2 className="mb-6 text-3xl font-bold uppercase tracking-wide text-pink-300">
                  {category.title}
                </h2>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  {category.services.map((service, index) => (
                    <div
                      key={`${category.title}-${index}`}
                      className="rounded-[1.75rem] border border-pink-500/15 bg-zinc-950 p-6 shadow-[0_0_18px_rgba(236,72,153,0.08)]"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h3 className="text-2xl font-bold text-white">
                            {service.name}
                          </h3>
                          <p className="mt-3 text-lg text-zinc-300">
                            {service.duration} @{" "}
                            <span className="font-semibold text-pink-300">
                              {service.price}
                            </span>
                          </p>
                        </div>

                        <a
                          href="/contact"
                          className="shrink-0 rounded-full bg-pink-500 px-5 py-3 text-sm font-semibold text-white shadow-[0_0_18px_rgba(236,72,153,0.35)] transition hover:bg-pink-400"
                        >
                          Book
                        </a>
                      </div>

                      {service.note && (
                        <p className="mt-5 leading-8 text-zinc-400">
                          {service.note}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}