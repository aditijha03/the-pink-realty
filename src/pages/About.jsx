import React from 'react';
import { Link } from 'react-router-dom';
import { Head } from 'vite-react-ssg';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import TrustStrip from '../components/TrustStrip';
import Testimonials from '../components/Testimonials';
import CTA from '../components/CTA';
import WhyChooseUs from '../components/WhyChooseUs';
import { teamData } from '../data/team';
import { siteConfig } from '../data/siteConfig';
import { Lightbulb, CheckCircle2, Shield, MapPin, Users, Target } from 'lucide-react';

export default function About() {
  const experiencePhrase = siteConfig.yearsInBusiness
    ? ` with ${siteConfig.yearsInBusiness} years of experience`
    : '';

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "name": "About The Pink Realty",
    "description": `Learn about The Pink Realty, a trusted real estate consultancy serving Mumbai and Navi Mumbai${experiencePhrase}.`,
    "publisher": {
      "@type": "Organization",
      "name": "The Pink Realty",
      "logo": {
        "@type": "ImageObject",
        "url": "https://thepinkrealty.com/logo.webp"
      }
    }
  };

  const values = [
    { title: "Honesty", icon: <Shield className="w-6 h-6 text-pink" />, desc: "We believe in complete transparency in all our dealings." },
    { title: "Local Expertise", icon: <MapPin className="w-6 h-6 text-pink" />, desc: "Deep knowledge of Mumbai & Navi Mumbai markets." },
    { title: "Transparency", icon: <CheckCircle2 className="w-6 h-6 text-pink" />, desc: "No hidden fees, no surprise clauses." },
    { title: "Client First", icon: <Users className="w-6 h-6 text-pink" />, desc: "Your needs dictate our actions and recommendations." }
  ];

  const registeredPartners = [
    { name: 'Hiranandani Communities', logo: '/partners/hiranandani-communities.webp', width: 973, height: 240 },
    { name: 'Raheja Universal', logo: '/partners/raheja-universal.webp', width: 384, height: 101 },
    { name: 'Godrej Residential', logo: '/partners/godrej-residential.webp', width: 213, height: 44 },
    { name: 'Gami Group', logo: '/partners/gami-group.webp', width: 400, height: 156 },
    { name: 'Satyam Metro', logo: '/partners/satyam-metro.webp', width: 446, height: 159 },
    { name: 'Today Global', logo: '/partners/today-global.webp', width: 437, height: 182 },
    { name: 'Paradise Group', logo: '/partners/paradise-group.webp', width: 321, height: 139 },
    { name: 'Kamdhenu', logo: '/partners/kamdhenu.webp', width: 667, height: 163 }
  ];


  return (
    <>
      <Head>
        <title>Our Story | The Pink Realty</title>
        <meta name="description" content="Property guidance you can trust. Learn about The Pink Realty, a leading real estate consultant in Mumbai and Navi Mumbai." />
        <link rel="canonical" href="https://thepinkrealty.com/about-us" />
        <meta property="og:title" content="Our Story | The Pink Realty" />
        <meta property="og:description" content="Property guidance you can trust. Learn about The Pink Realty." />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Head>

      <PageHero 
        titleHTML="Our <em class='text-pink not-italic font-serif italic'>STORY</em>: Property guidance you can trust."
        subtitle={`Serving Mumbai and Navi Mumbai${experiencePhrase}.`}
        bgImage="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&q=80"
      />

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 xl:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <Reveal direction="right">
              <img src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Our Office" className="rounded-3xl shadow-soft dark:shadow-[0_0_20px_var(--glow)] object-cover w-full h-[400px]" loading="lazy" />
            </Reveal>
            <Reveal direction="left">
              <h2 className="text-3xl font-heading font-semibold mb-6 text-text">Our Story</h2>
              <p className="text-text-muted text-lg mb-6 leading-relaxed">
                {siteConfig.yearsInBusiness
                  ? `With ${siteConfig.yearsInBusiness} years of experience, The Pink Realty`
                  : 'The Pink Realty'}{' '}
                has been helping families across Mumbai and Navi Mumbai find the right property with confidence. Built on a foundation of trust, transparency, and personalized service, we combine deep market expertise with a client-first approach to deliver seamless real estate experiences and lasting relationships.
              </p>
              <p className="text-text-muted text-lg mb-8 leading-relaxed">
                We pride ourselves on our deep local market expertise, unwavering ethics, and commitment to guiding every client with honesty, care, and professionalism, ensuring their property journey is smooth, rewarding, and successful.
              </p>
              <blockquote className="border-l-4 border-pink pl-6 italic text-xl text-text font-heading">
                "Our success is measured not by the number of properties sold, but by the smiles of the families we help."
              </blockquote>
            </Reveal>
          </div>
        </div>
      </section>

      <TrustStrip />

      <WhyChooseUs />

      <section className="py-20 bg-surface-2">
        <div className="max-w-7xl mx-auto px-4 xl:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            <Reveal direction="up" delay={0.1}>
              <div className="bg-surface p-8 rounded-2xl shadow-soft dark:shadow-[0_4px_20px_var(--glow)] h-full border-t-4 border-pink border-x border-b border-border">
                <Target className="w-12 h-12 text-pink mb-6" />
                <h3 className="text-2xl font-heading font-semibold mb-4 text-text">Our Mission</h3>
                <p className="text-text-muted">To provide exceptional real estate services that exceed our clients' expectations through integrity, market expertise, and personalized attention.</p>
              </div>
            </Reveal>
            <Reveal direction="up" delay={0.2}>
              <div className="bg-surface p-8 rounded-2xl shadow-soft dark:shadow-[0_4px_20px_var(--glow)] h-full border-t-4 border-pink border-x border-b border-border">
                <Lightbulb className="w-12 h-12 text-pink mb-6" />
                <h3 className="text-2xl font-heading font-semibold mb-4 text-text">Our Vision</h3>
                <p className="text-text-muted">To be the most trusted and preferred real estate partner in Maharashtra, known for transforming the property buying and selling experience.</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 xl:px-8">
          <Reveal>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-heading font-semibold mb-4">Our Values</h2>
              <p className="text-text-muted text-lg">The principles that guide every interaction.</p>
            </div>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, idx) => (
              <Reveal key={idx} direction="up" delay={idx * 150}>
                <div className="bg-pink-light/30 p-6 rounded-2xl text-center hover:-translate-y-2 transition-transform duration-300">
                  <div className="w-16 h-16 bg-surface rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm border border-border">
                    {value.icon}
                  </div>
                  <h4 className="text-xl font-semibold mb-2">{value.title}</h4>
                  <p className="text-text-muted text-sm">{value.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>



      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 xl:px-8">
          <Reveal>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-heading font-semibold mb-4">Meet the Team</h2>
              <p className="text-text-muted text-lg">The experts behind your successful property journey.</p>
            </div>
          </Reveal>
          <div className="grid sm:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {teamData.map((member, idx) => (
              <Reveal key={member.id} direction="up" delay={idx * 150}>
                <div className="group rounded-2xl overflow-hidden shadow-soft border border-border hover:border-pink hover:shadow-[0_0_20px_var(--glow)] transition-all duration-300 hover:-translate-y-1.5 bg-surface">
                  <div className="aspect-[4/5] overflow-hidden">
                    <img src={member.photo} alt={member.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                  </div>
                  <div className="p-6 bg-surface border-t border-border">
                    <div className="mb-2">
                      <h4 className="text-xl font-semibold">{member.name}</h4>
                      <p className="text-pink text-sm font-medium">{member.role}</p>
                    </div>
                    <p className="text-text-muted text-sm mt-3">{member.bio}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section aria-label="Registered and partnered developers" className="py-16 bg-surface-2 border-y border-border overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 xl:px-8 text-center mb-8">
          <Reveal>
            <h3 className="text-xl font-medium text-slate-600 dark:text-text-muted">Registered & Partnered With</h3>
          </Reveal>
        </div>

        {/* Marquee Track with gradient edge masks */}
        <div className="relative w-full overflow-hidden py-4">
          <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-16 sm:w-28 md:w-44 bg-gradient-to-r from-surface-2 to-transparent z-10" />
          <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-16 sm:w-28 md:w-44 bg-gradient-to-l from-surface-2 to-transparent z-10" />

          <div className="animate-marquee partner-marquee-track flex items-center">
            {[0, 1].map((copyIndex) =>
              registeredPartners.map((partner, index) => {
                const isDuplicate = copyIndex === 1;
                return (
                  <div
                    key={`${copyIndex}-${index}`}
                    aria-hidden={isDuplicate ? 'true' : undefined}
                    className="pr-5 sm:pr-7 shrink-0"
                  >
                    <div className="group flex items-center gap-3.5 bg-surface border border-border hover:border-pink/40 rounded-2xl px-3.5 py-2.5 sm:px-4 sm:py-3 shadow-soft dark:shadow-none transition-all duration-300">
                      <div className="h-11 sm:h-12 px-2.5 sm:px-3 py-1.5 rounded-xl bg-white border border-slate-200/80 dark:border-white/10 flex items-center justify-center shrink-0">
                        <img
                          src={partner.logo}
                          alt={isDuplicate ? '' : `${partner.name} logo`}
                          width={partner.width}
                          height={partner.height}
                          loading="eager"
                          decoding="async"
                          className="no-filter h-full w-auto max-w-[130px] sm:max-w-[160px] object-contain"
                        />
                      </div>
                      <span className="font-heading font-semibold text-base sm:text-lg text-text group-hover:text-pink transition-colors whitespace-nowrap tracking-wide">
                        {partner.name}
                      </span>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 xl:px-8 text-center mt-8">
          <Reveal>
            <p className="text-sm md:text-base text-slate-600 dark:text-text-muted">
              Looking to collaborate with us? <Link to="/refer-and-earn" className="text-[#B81D5B] dark:text-pink font-semibold hover:underline inline-flex items-center gap-1">Partner with us &rarr;</Link>
            </p>
          </Reveal>
        </div>
      </section>

      <Testimonials />
      <CTA />
    </>
  );
}
