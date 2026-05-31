export default function Page() {
  return (
    <div className="min-h-screen bg-[#1a120b] text-amber-50 selection:bg-amber-600/40">
      {/* Navbar */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-[#1a120b]/80 border-b border-amber-900/40">
        <nav className="mx-auto max-w-6xl px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">☕</span>
            <span className="font-serif text-xl tracking-wide">Emberwood</span>
          </div>
          <ul className="hidden md:flex items-center gap-8 text-sm text-amber-100/80">
            <li><a href="#roasts" className="hover:text-amber-200 transition">Roasts</a></li>
            <li><a href="#process" className="hover:text-amber-200 transition">Our Craft</a></li>
            <li><a href="#shop" className="hover:text-amber-200 transition">Shop</a></li>
            <li><a href="#story" className="hover:text-amber-200 transition">Story</a></li>
          </ul>
          <a href="#shop" className="rounded-full bg-amber-500 px-5 py-2 text-sm font-semibold text-[#1a120b] hover:bg-amber-400 transition">
            Order Beans
          </a>
        </nav>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#2a1a0e] via-[#1a120b] to-[#0d0805]" />
        <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-amber-700/20 blur-3xl" />
        <div className="absolute bottom-0 -left-24 h-80 w-80 rounded-full bg-orange-800/20 blur-3xl" />
        <div className="relative mx-auto max-w-6xl px-6 py-24 md:py-32 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-700/50 px-4 py-1.5 text-xs uppercase tracking-widest text-amber-300">
              🔥 Small-batch · Roasted to order
            </span>
            <h1 className="mt-6 font-serif text-5xl md:text-6xl leading-[1.05] text-amber-50">
              Coffee with a soul, roasted in fire.
            </h1>
            <p className="mt-6 text-lg text-amber-100/70 max-w-md">
              We source single-origin beans from family farms, then slow-roast them
              over hardwood embers to coax out flavors you can taste in every sip.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="#shop" className="rounded-full bg-amber-500 px-7 py-3 font-semibold text-[#1a120b] hover:bg-amber-400 transition shadow-lg shadow-amber-900/40">
                Shop the roasts
              </a>
              <a href="#process" className="rounded-full border border-amber-700/60 px-7 py-3 font-semibold text-amber-100 hover:bg-amber-900/30 transition">
                See our craft
              </a>
            </div>
            <div className="mt-10 flex gap-8 text-sm">
              <div>
                <div className="font-serif text-2xl text-amber-200">12k+</div>
                <div className="text-amber-100/50">Bags shipped</div>
              </div>
              <div>
                <div className="font-serif text-2xl text-amber-200">9</div>
                <div className="text-amber-100/50">Origin farms</div>
              </div>
              <div>
                <div className="font-serif text-2xl text-amber-200">4.9★</div>
                <div className="text-amber-100/50">Avg. rating</div>
              </div>
            </div>
          </div>

          {/* Hero visual */}
          <div className="relative flex justify-center">
            <div className="relative h-80 w-80 md:h-96 md:w-96 rounded-full bg-gradient-to-b from-amber-800 to-[#2a1505] flex items-center justify-center shadow-2xl shadow-black/60 ring-4 ring-amber-900/40">
              <div className="text-[10rem] leading-none">☕</div>
              <div className="absolute -top-6 right-6 rounded-2xl bg-[#23160c] border border-amber-800/50 px-4 py-3 shadow-xl rotate-6">
                <div className="text-xs text-amber-100/60">Tasting notes</div>
                <div className="font-serif text-amber-200">Cocoa · Cherry</div>
              </div>
              <div className="absolute -bottom-4 -left-6 rounded-2xl bg-[#23160c] border border-amber-800/50 px-4 py-3 shadow-xl -rotate-6">
                <div className="text-xs text-amber-100/60">Roast level</div>
                <div className="font-serif text-amber-200">Medium-Dark</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Roasts / Features */}
      <section id="roasts" className="mx-auto max-w-6xl px-6 py-24">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="font-serif text-4xl">Built for the perfect cup</h2>
          <p className="mt-4 text-amber-100/60">
            Every detail of our roast is dialed in so all you have to do is brew and enjoy.
          </p>
        </div>
        <div className="mt-14 grid md:grid-cols-3 gap-6">
          {[
            { icon: "🌱", title: "Ethically sourced", body: "Direct-trade partnerships with farmers we know by name, paid fair wages for exceptional cherries." },
            { icon: "🔥", title: "Fire-roasted craft", body: "Hardwood-fired drum roasting in small batches develops deep, complex character." },
            { icon: "📦", title: "Roasted to order", body: "Your beans ship within 24 hours of roasting — peak freshness, never sitting on a shelf." },
          ].map((f) => (
            <div key={f.title} className="rounded-3xl bg-[#23160c] border border-amber-900/40 p-8 hover:border-amber-600/60 transition group">
              <div className="text-4xl">{f.icon}</div>
              <h3 className="mt-5 font-serif text-2xl group-hover:text-amber-200 transition">{f.title}</h3>
              <p className="mt-3 text-amber-100/60">{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Process */}
      <section id="process" className="bg-[#0d0805] border-y border-amber-900/40">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-amber-400 text-sm uppercase tracking-widest">Our Craft</span>
              <h2 className="mt-3 font-serif text-4xl">From green bean to glorious brew</h2>
              <p className="mt-5 text-amber-100/60">
                Roasting is equal parts science and intuition. Here's how we turn raw
                green coffee into something worth waking up for.
              </p>
              <ol className="mt-10 space-y-8">
                {[
                  { n: "01", t: "Hand-selected sourcing", d: "We cup hundreds of samples to choose only the top 1% of harvest lots." },
                  { n: "02", t: "Slow ember roasting", d: "Gentle heat over hardwood embers, profiled bean-by-bean for balance." },
                  { n: "03", t: "Rest & quality cupping", d: "Beans rest to degas, then our roasters taste every batch before approval." },
                  { n: "04", t: "Sealed & shipped fresh", d: "Vacuum-sealed with a roast date, on your doorstep in days." },
                ].map((s) => (
                  <li key={s.n} className="flex gap-5">
                    <span className="font-serif text-2xl text-amber-500/70 w-12 shrink-0">{s.n}</span>
                    <div>
                      <h4 className="font-semibold text-amber-100">{s.t}</h4>
                      <p className="mt-1 text-amber-100/50 text-sm">{s.d}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-3xl bg-gradient-to-br from-amber-900/60 to-[#1a0f06] border border-amber-800/40 p-10 flex flex-col justify-between">
                <div className="self-end text-7xl">🌿</div>
                <div className="text-center text-8xl">⛺</div>
                <div className="text-7xl">🔥</div>
                <div className="absolute inset-x-0 bottom-8 text-center">
                  <p className="font-serif text-2xl text-amber-200">"Patience is the secret ingredient."</p>
                  <p className="mt-1 text-amber-100/40 text-sm">— Marco, Head Roaster</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Shop / Products */}
      <section id="shop" className="mx-auto max-w-6xl px-6 py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-serif text-4xl">Choose your roast</h2>
            <p className="mt-3 text-amber-100/60">Free shipping on orders over $40.</p>
          </div>
          <a href="#" className="text-amber-300 hover:text-amber-200 transition text-sm font-semibold">View full menu →</a>
        </div>
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { name: "Ember House Blend", notes: "Cocoa · Hazelnut · Caramel", price: "$18", tag: "Bestseller", emoji: "🟤" },
            { name: "Ethiopia Yirgacheffe", notes: "Jasmine · Citrus · Honey", price: "$22", tag: "Single Origin", emoji: "🟡" },
            { name: "Midnight Dark", notes: "Dark chocolate · Smoke", price: "$19", tag: "Bold", emoji: "⚫" },
            { name: "Colombia Huila", notes: "Red apple · Brown sugar", price: "$21", tag: "Single Origin", emoji: "🔴" },
            { name: "Decaf Sunset", notes: "Toffee · Almond · Vanilla", price: "$20", tag: "Decaf", emoji: "🟠" },
            { name: "Cold Brew Reserve", notes: "Molasses · Cherry · Malt", price: "$24", tag: "Limited", emoji: "🟣" },
          ].map((p) => (
            <div key={p.name} className="rounded-3xl bg-[#23160c] border border-amber-900/40 overflow-hidden hover:border-amber-600/60 transition group">
              <div className="h-44 bg-gradient-to-br from-amber-800/40 to-[#140c05] flex items-center justify-center text-6xl group-hover:scale-105 transition">
                {p.emoji}
              </div>
              <div className="p-6">
                <span className="text-[10px] uppercase tracking-widest text-amber-400 border border-amber-800/60 rounded-full px-2 py-0.5">{p.tag}</span>
                <h3 className="mt-3 font-serif text-xl">{p.name}</h3>
                <p className="mt-1 text-sm text-amber-100/50">{p.notes}</p>
                <div className="mt-5 flex items-center justify-between">
                  <span className="font-serif text-xl text-amber-200">{p.price}</span>
                  <button className="rounded-full bg-amber-500 px-4 py-2 text-sm font-semibold text-[#1a120b] hover:bg-amber-400 transition">
                    Add to bag
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Story / Testimonial */}
      <section id="story" className="bg-[#0d0805] border-y border-amber-900/40">
        <div className="mx-auto max-w-4xl px-6 py-24 text-center">
          <div className="text-5xl">❝</div>
          <p className="mt-6 font-serif text-2xl md:text-3xl leading-relaxed text-amber-100">
            Emberwood completely changed my mornings. The Yirgacheffe is the most
            vibrant, honest cup of coffee I've ever brewed at home.
          </p>
          <div className="mt-8 flex items-center justify-center gap-3">
            <div className="h-12 w-12 rounded-full bg-amber-700/60 flex items-center justify-center">🙂</div>
            <div className="text-left">
              <div className="font-semibold">Dana Whitfield</div>
              <div className="text-sm text-amber-100/50">Subscriber since 2021</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA - subscription */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-amber-700 to-amber-900 p-10 md:p-16 text-center">
          <div className="absolute -top-10 -right-10 h-48 w-48 rounded-full bg-amber-400/30 blur-2xl" />
          <div className="relative">
            <h2 className="font-serif text-4xl md:text-5xl text-amber-50">
              Fresh roast on your doorstep, every week.
            </h2>
            <p className="mt-4 text-amber-100/80 max-w-xl mx-auto">
              Join the subscription and never run out. Skip, swap, or cancel anytime.
              Members save 15% on every bag.
            </p>
            <form className="mt-8 flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="you@email.com"
                className="flex-1 rounded-full bg-[#1a120b]/40 border border-amber-200/30 px-5 py-3 text-amber-50 placeholder-amber-100/50 outline-none focus:border-amber-100"
              />
              <button className="rounded-full bg-[#1a120b] px-7 py-3 font-semibold text-amber-100 hover:bg-black transition">
                Get started
              </button>
            </form>
            <p className="mt-3 text-xs text-amber-100/60">No commitment · First bag ships free.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-amber-900/40">
        <div className="mx-auto max-w-6xl px-6 py-14 grid md:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">☕</span>
              <span className="font-serif text-xl">Emberwood</span>
            </div>
            <p className="mt-4 text-sm text-amber-100/50">
              Small-batch coffee roasted over fire in Portland, Oregon since 2014.
            </p>
          </div>
          {[
            { h: "Shop", links: ["All coffee", "Subscriptions", "Gift cards", "Brew gear"] },
            { h: "Company", links: ["Our story", "Sourcing", "Wholesale", "Careers"] },
            { h: "Support", links: ["Contact", "Shipping", "Returns", "FAQ"] },
          ].map((col) => (
            <div key={col.h}>
              <h4 className="font-semibold text-amber-200">{col.h}</h4>
              <ul className="mt-4 space-y-2 text-sm text-amber-100/50">
                {col.links.map((l) => (
                  <li key={l}><a href="#" className="hover:text-amber-200 transition">{l}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-amber-900/40">
          <div className="mx-auto max-w-6xl px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-amber-100/40">
            <p>© 2024 Emberwood Roasters. All rights reserved.</p>
            <div className="flex gap-5">
              <a href="#" className="hover:text-amber-200 transition">Instagram</a>
              <a href="#" className="hover:text-amber-200 transition">Twitter</a>
              <a href="#" className="hover:text-amber-200 transition">Privacy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}