import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/lib/button-variants";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

const services = [
  {
    icon: "🌿",
    title: "Lawn Mowing",
    description:
      "Weekly or bi-weekly mowing to keep your yard looking sharp all season long.",
  },
  {
    icon: "✂️",
    title: "Edging & Trimming",
    description:
      "Clean edges along sidewalks, driveways, and flower beds for a polished finish.",
  },
  {
    icon: "🌱",
    title: "Fertilization",
    description:
      "Seasonal fertilization programs to promote thick, healthy, green growth.",
  },
  {
    icon: "🚫",
    title: "Weed Control",
    description:
      "Targeted pre- and post-emergent weed treatments to keep your lawn weed-free.",
  },
  {
    icon: "🍂",
    title: "Leaf Removal",
    description:
      "Fall cleanup services to clear leaves and debris before the first snow.",
  },
  {
    icon: "🌸",
    title: "Spring Cleanup",
    description:
      "Get your yard ready for the growing season with a thorough spring cleanup.",
  },
];

const testimonials = [
  {
    name: "Sarah M.",
    location: "Logan, UT",
    quote:
      "Bo's crew does incredible work. My lawn has never looked better — neighbors keep asking who does my yard!",
  },
  {
    name: "Jason T.",
    location: "North Logan, UT",
    quote:
      "Reliable, professional, and reasonably priced. They show up every week without fail. Couldn't ask for more.",
  },
  {
    name: "Amanda R.",
    location: "Providence, UT",
    quote:
      "The spring cleanup they did transformed my backyard. Worth every penny. I'll be a customer for years.",
  },
];

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen">
      {/* Navigation */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-border">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🌿</span>
            <span className="font-bold text-xl text-primary">
              B.O.S Lawn Care
            </span>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
            <a href="#services" className="hover:text-foreground transition-colors">
              Services
            </a>
            <a href="#about" className="hover:text-foreground transition-colors">
              About
            </a>
            <a href="#testimonials" className="hover:text-foreground transition-colors">
              Reviews
            </a>
            <a href="#contact" className="hover:text-foreground transition-colors">
              Contact
            </a>
          </nav>
          <a href="#contact" className={buttonVariants()}>
            Get a Free Quote
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="relative bg-gradient-to-br from-green-50 to-green-100 py-28 px-6 text-center overflow-hidden">
        <div className="absolute inset-0 opacity-[0.07] bg-[radial-gradient(circle_at_30%_70%,oklch(0.48_0.15_145)_0%,transparent_50%),radial-gradient(circle_at_80%_20%,oklch(0.65_0.15_145)_0%,transparent_50%)]" />
        <div className="relative max-w-3xl mx-auto flex flex-col items-center gap-6">
          <Badge variant="secondary" className="text-sm px-4 py-1">
            Serving Logan &amp; Cache Valley, UT
          </Badge>
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-foreground leading-tight">
            Your Lawn,{" "}
            <span className="text-primary">Our Pride</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-xl">
            Professional lawn care services you can count on. From mowing to
            seasonal cleanups, Bo&apos;s Lawn Care keeps your property looking
            its best year-round.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 mt-2">
            <a href="#contact" className={buttonVariants({ size: "lg" })}>
              Get a Free Quote
            </a>
            <a href="#services" className={buttonVariants({ size: "lg", variant: "outline" })}>
              View Services
            </a>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-24 px-6 bg-background">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <Badge variant="outline" className="mb-4">
              What We Offer
            </Badge>
            <h2 className="text-4xl font-bold mb-4">Our Services</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              From routine maintenance to seasonal treatments, we handle
              everything your lawn needs.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <Card
                key={service.title}
                className="border hover:shadow-md transition-shadow"
              >
                <CardHeader>
                  <div className="text-3xl mb-2">{service.icon}</div>
                  <CardTitle className="text-lg">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Separator />

      {/* About */}
      <section id="about" className="py-24 px-6 bg-secondary/30">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="flex flex-col gap-6">
            <Badge variant="outline" className="w-fit">
              About Us
            </Badge>
            <h2 className="text-4xl font-bold leading-tight">
              Local, Reliable &amp; Built on Trust
            </h2>
            <p className="text-muted-foreground">
              Bo&apos;s Lawn Care was founded right here in Logan, Utah. We know
              the Cache Valley climate, the soil, and what it takes to keep
              lawns thriving through warm summers and cold winters.
            </p>
            <p className="text-muted-foreground">
              We&apos;re a small, owner-operated business — which means you get
              consistent quality, not rotating crews. Bo personally oversees
              every job to make sure you&apos;re satisfied.
            </p>
            <ul className="flex flex-col gap-3 mt-2">
              {[
                "Locally owned and operated in Logan, UT",
                "Fully insured for your peace of mind",
                "No contracts — cancel anytime",
                "Same crew every visit",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm">
                  <span className="text-primary font-bold text-base">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-gradient-to-br from-primary/10 to-primary/20 rounded-2xl p-10 flex flex-col gap-8">
            {[
              { value: "5+", label: "Years in Business" },
              { value: "200+", label: "Happy Customers" },
              { value: "100%", label: "Satisfaction Guarantee" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-5xl font-bold text-primary">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Separator />

      {/* Testimonials */}
      <section id="testimonials" className="py-24 px-6 bg-background">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <Badge variant="outline" className="mb-4">
              Customer Reviews
            </Badge>
            <h2 className="text-4xl font-bold mb-4">What Our Clients Say</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Don&apos;t take our word for it — hear from real customers across
              Cache Valley.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <Card key={t.name} className="border">
                <CardContent className="pt-6 flex flex-col gap-4">
                  <div className="text-yellow-500 text-lg">★★★★★</div>
                  <p className="text-sm text-muted-foreground italic">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div>
                    <p className="font-semibold text-sm">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.location}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Separator />

      {/* Contact / CTA */}
      <section
        id="contact"
        className="py-24 px-6 bg-primary text-primary-foreground"
      >
        <div className="max-w-4xl mx-auto text-center flex flex-col items-center gap-6">
          <h2 className="text-4xl md:text-5xl font-bold">
            Ready for a Better Lawn?
          </h2>
          <p className="text-primary-foreground/80 max-w-lg text-lg">
            Contact us today for a free, no-obligation quote. We serve Logan,
            North Logan, Providence, Smithfield, and surrounding Cache Valley
            communities.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mt-2">
            <a
              href="tel:4351234567"
              className={buttonVariants({ size: "lg", variant: "secondary" })}
            >
              📞 (435) 123-4567
            </a>
            <a
              href="mailto:bo@bolawncare.com"
              className={cn(
                buttonVariants({ size: "lg" }),
                "bg-white/15 hover:bg-white/25 border border-white/30 font-semibold"
              )}
            >
              ✉️ bo@bolawncare.com
            </a>
          </div>
          <p className="text-primary-foreground/60 text-sm mt-2">
            Mon – Sat &nbsp;·&nbsp; 7:00 AM – 6:00 PM
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background py-8 px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
          <div className="flex items-center gap-2">
            <span>🌿</span>
            <span className="font-semibold">Bo&apos;s Lawn Care</span>
          </div>
          <p className="text-background/60">
            © {new Date().getFullYear()} Bo&apos;s Lawn Care · Logan, UT · All
            rights reserved.
          </p>
          <div className="flex gap-4 text-background/60">
            <a
              href="#services"
              className="hover:text-background transition-colors"
            >
              Services
            </a>
            <a
              href="#contact"
              className="hover:text-background transition-colors"
            >
              Contact
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
