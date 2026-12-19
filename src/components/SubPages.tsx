import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Check,
  ChevronLeft,
  ChevronRight,
  Mail,
  MapPin,
  Phone,
  Smartphone,
  X,
} from 'lucide-react';
import {
  CASE_STUDIES,
  CLIENT_LOGOS,
  COUNTERS,
  DREAM_BIG_POINTS,
  FEATURE_BOXES,
  GALLERY_IMAGES,
  NEWS_ARTICLES,
  PRODUCT_CARDS,
  SITE_INFO,
  TESTIMONIALS,
} from '../data/siteData';
import { ContactForm } from './ContactForm';

interface SubPageProps {
  onNavigate: (path: string) => void;
}

const PageBanner: React.FC<{
  title: string;
  subtitle?: string;
  image?: string;
  onNavigate: (path: string) => void;
  breadcrumb?: { label: string; path?: string }[];
}> = ({ title, subtitle, image = '/assets/images/banner2.jpg', onNavigate, breadcrumb }) => (
  <section className="relative bg-[#06163A] py-20 sm:py-24 overflow-hidden">
    <img src={image} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover opacity-30" />
    <div className="absolute inset-0 bg-[#020D26]/70" />
    <div className="relative z-10 mx-auto max-w-[1140px] px-4">
      <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-2 text-xs text-[#C1CDE5]">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          className="hover:text-[#FF5E14]"
        >
          Home
        </a>
        {breadcrumb?.map((b) => (
          <React.Fragment key={b.label}>
            <span>/</span>
            {b.path ? (
              <a
                href={b.path}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(b.path!);
                }}
                className="hover:text-[#FF5E14]"
              >
                {b.label}
              </a>
            ) : (
              <span className="text-[#FF5E14]">{b.label}</span>
            )}
          </React.Fragment>
        ))}
      </nav>
      {/* Strictly ONE H1 per page */}
      <h1 className="text-[30px] sm:text-[42px] lg:text-[49px] font-medium text-white leading-tight">
        {title}
      </h1>
      {subtitle && <p className="mt-3 max-w-2xl text-base sm:text-lg text-[#C1CDE5]">{subtitle}</p>}
    </div>
  </section>
);

const ProductInquiryCta: React.FC<{ productName: string; onNavigate: (path: string) => void }> = ({
  productName,
  onNavigate,
}) => (
  <div className="mt-12 bg-[#06163A] p-8 text-white flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
    <div>
      <h2 className="text-2xl font-medium">Request a Quote for {productName}</h2>
      <p className="mt-1 text-sm text-[#C1CDE5]">
        <a
          href={SITE_INFO.telHref}
          className="cursor-pointer transition-colors hover:text-[#FF5E14]"
        >
          Tel. {SITE_INFO.tel}
        </a>
        {' | '}
        <a
          href={SITE_INFO.mob1Href}
          className="cursor-pointer transition-colors hover:text-[#FF5E14]"
        >
          Mob. {SITE_INFO.mob1}
        </a>
        {' | '}
        <a
          href={`mailto:${SITE_INFO.salesEmail}`}
          className="cursor-pointer transition-colors hover:text-[#FF5E14]"
        >
          {SITE_INFO.salesEmail}
        </a>
      </p>
    </div>
    <a
      href="/contact-us/"
      onClick={(e) => {
        e.preventDefault();
        onNavigate('/contact-us/');
      }}
      className="inline-block shrink-0 bg-[#FF5E14] px-7 py-3.5 text-sm font-medium uppercase text-white transition-colors hover:bg-white hover:text-[#06163A]"
    >
      Get a Quote
    </a>
  </div>
);

export const AboutUsPage: React.FC<SubPageProps> = ({ onNavigate }) => (
  <div>
    <PageBanner
      title="About Us"
      subtitle="MetalSquare Portable Solutions — Navi Mumbai, Maharashtra, India"
      image="/assets/images/banner3.jpg"
      onNavigate={onNavigate}
      breadcrumb={[{ label: 'About us' }]}
    />
    <section className="py-16 bg-white">
      <div className="mx-auto max-w-[1140px] px-4">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
          <div className="lg:col-span-5 flex justify-center">
            <img
              src="/assets/images/home_section-420x473-2.png"
              alt="MetalSquare portable cabins"
              className="w-full max-w-[400px] h-auto object-contain"
            />
          </div>
          <div className="lg:col-span-7">
            <h2 className="text-2xl sm:text-3xl font-medium text-[#06163A]">
              WELCOME TO THE WORLD OF PORTABLE CABINS
            </h2>
            <div className="mt-3 mb-5 h-1 w-16 bg-[#FF5E14]" />
            <p className="text-[16px] leading-[1.8] text-[#54595F]">
              MetalSquare is India’s leading portable cabin, e-house, container cabin, porta cabin, siteoffice and prefab structure
              manufacturer and supplier, established around 2008 and headquartered in Kopar Khairne, Navi Mumbai, Maharashtra.
            </p>
            <p className="mt-4 text-[16px] leading-[1.8] text-[#54595F]">
              We at MetalSquare specialize in manufacturing and supplying of all types of Portable Cabins which can be used as Site office,
              Security Guard cabin, Portable Toilets, Container Cabins, Accommodation Cabins, Shipping Container Office, Storage Cabins,
              E-House, Bunkhouse, Container Homes and other Modular Buildings.
            </p>
            <ul className="mt-6 space-y-2.5">
              {DREAM_BIG_POINTS.map((p) => (
                <li key={p} className="flex items-start gap-2.5 text-sm text-[#54595F]">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5E14]" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-6 lg:grid-cols-4">
          {COUNTERS.map((c) => (
            <div key={c.id} className="bg-[#F5F6F7] p-6 text-center border-t-4 border-[#FF5E14]">
              <p className="text-3xl font-semibold text-[#020D26]">
                {c.value.toLocaleString('en-IN')}
                {c.suffix}
              </p>
              <p className="mt-1 text-sm text-[#54595F]">{c.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {FEATURE_BOXES.map((b) => (
            <div key={b.id} className="border border-gray-200 p-6">
              <h3 className="text-lg font-medium text-[#06163A]">{b.title}</h3>
              <p className="mt-2 text-sm text-[#7A7A7A]">{b.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  </div>
);

export const AssociatePartnersPage: React.FC<SubPageProps> = ({ onNavigate }) => (
  <div>
    <PageBanner
      title="Our Associate Partners"
      subtitle="10 Years of Customer Satisfaction across industrial, construction, power, and infrastructure sectors."
      image="/assets/images/banner6.jpg"
      onNavigate={onNavigate}
      breadcrumb={[{ label: 'About us', path: '/about-us/' }, { label: 'Our Associate Partners' }]}
    />
    <section className="py-16 bg-white">
      <div className="mx-auto max-w-[1140px] px-4">
        <h2 className="text-2xl sm:text-3xl font-medium text-[#06163A]">Our Clients &amp; Partners</h2>
        <div className="mt-3 mb-8 h-1 w-16 bg-[#FF5E14]" />
        <p className="max-w-3xl text-[#54595F] mb-8">
          MetalSquare works with clients and associate partners across India on site offices, portable cabins, container cabins,
          accommodation units, and prefabricated modular structures.
        </p>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 mb-12">
          <div className="border-t-4 border-[#FF5E14] bg-[#F5F6F7] p-6">
            <h3 className="text-lg font-medium text-[#06163A]">Smart Home (Sister Concern)</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#54595F]">
              Located in Navi Mumbai MIDC, Smart Home is a home decor and retail store offering smart automation solutions
              (authorized resellers of BuildTrack Smart Automation), electrical/hardware supplies, plumbing/sanitary ware, and
              security systems (CCTV). MetalSquare integrates BuildTrack IoT and smart automation technology into its container
              homes and prefab bungalows.
            </p>
          </div>
          <div className="border-t-4 border-[#06163A] bg-[#F5F6F7] p-6">
            <h3 className="text-lg font-medium text-[#06163A]">Container Cabins India (CCI)</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#54595F]">
              An established network across major Indian ports handling the buying and selling of shipping containers, customs
              clearance documentation, cargo-worthy certification, and related paperwork. MetalSquare maintains an exclusive
              contract with CCI for sourcing its shipping containers.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6">
          {CLIENT_LOGOS.map((logo) => (
            <div
              key={logo.src}
              className="flex h-24 items-center justify-center border border-gray-200 bg-white p-3"
            >
              <img src={logo.src} alt={logo.alt} loading="lazy" className="max-h-16 max-w-full object-contain" />
            </div>
          ))}
        </div>

        <div className="mt-14">
          <h2 className="text-2xl font-medium text-[#06163A] mb-6">Client Testimonials</h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {TESTIMONIALS.map((t) => (
              <blockquote key={t.id} className="border-l-4 border-[#FF5E14] bg-[#F5F6F7] p-6">
                <p className="text-sm leading-relaxed text-[#54595F] italic">{t.quote}</p>
                <footer className="mt-4 text-sm font-medium text-[#06163A]">
                  {t.name}
                  {t.role ? ` — ${t.role}` : ''}
                  {t.company ? `, ${t.company}` : ''}
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  </div>
);

export const OurTeamPage: React.FC<SubPageProps> = ({ onNavigate }) => (
  <div>
    <PageBanner
      title="Our Team"
      subtitle="Join our award-winning team, and enjoy a creative, dynamic and inclusive culture focused on one goal."
      image="/assets/images/banner3.jpg"
      onNavigate={onNavigate}
      breadcrumb={[{ label: 'About us', path: '/about-us/' }, { label: 'Our Team' }]}
    />
    <section className="py-16 bg-white">
      <div className="mx-auto max-w-[1140px] px-4">
        <h2 className="text-2xl sm:text-3xl font-medium text-[#06163A]">Let&apos;s Grow Together</h2>
        <div className="mt-3 mb-6 h-1 w-16 bg-[#FF5E14]" />
        <p className="max-w-3xl text-[16px] leading-[1.8] text-[#54595F]">
          Join our award-winning team, and enjoy a creative, dynamic and inclusive culture focused on one goal. You will find yourself
          working in a true partnership that results in an incredible experience, and an end product that is better than you first imagined.
        </p>
        <p className="mt-4 max-w-3xl text-[16px] leading-[1.8] text-[#54595F]">
          We have a team of Experienced &amp; Expert Technicians to ensure highest quality Containers &amp; Cabins delivered to you.
        </p>

        <h3 className="mt-8 text-xl font-medium text-[#06163A]">Core Office &amp; Operational Team</h3>
        <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3 max-w-3xl">
          {[
            'Administrative staff',
            'Designers and Engineers',
            'Logistics personnel',
            'Procurement agents',
            'Quality inspectors',
            'Legal experts',
          ].map((role) => (
            <li key={role} className="flex items-center gap-2 border border-gray-200 bg-[#F5F6F7] px-4 py-2.5 text-sm text-[#06163A]">
              <Check className="h-4 w-4 shrink-0 text-[#FF5E14]" />
              <span>{role}</span>
            </li>
          ))}
        </ul>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {FEATURE_BOXES.map((b) => (
            <div key={b.id} className="bg-[#F5F6F7] p-7 border-t-4 border-[#06163A]">
              <h3 className="text-lg font-medium text-[#06163A]">{b.title}</h3>
              <p className="mt-2 text-sm text-[#7A7A7A]">{b.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  </div>
);

export const NewsMediaPage: React.FC<SubPageProps> = ({ onNavigate }) => (
  <div>
    <PageBanner
      title="News & Media"
      subtitle="News from around the world of industry selected by us."
      image="/assets/images/farmhouse-manufacturer-metalsquare-1.jpg"
      onNavigate={onNavigate}
      breadcrumb={[{ label: 'About us', path: '/about-us/' }, { label: 'News & Media' }]}
    />
    <section className="py-16 bg-white">
      <div className="mx-auto max-w-[1140px] px-4">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {NEWS_ARTICLES.map((art) => (
            <article key={art.id} className="flex flex-col border border-gray-200 bg-white shadow-sm">
              <a
                href={art.path}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(art.path);
                }}
              >
                <img src={art.image} alt={art.alt} className="h-[220px] w-full object-cover" />
              </a>
              <div className="flex flex-1 flex-col p-6">
                <h2 className="text-lg font-medium text-[#06163A]">
                  <a
                    href={art.path}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(art.path);
                    }}
                    className="hover:text-[#FF5E14]"
                  >
                    {art.title}
                  </a>
                </h2>
                <p className="mt-2 flex-1 text-sm text-[#7A7A7A]">{art.excerpt}</p>
                <a
                  href={art.path}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(art.path);
                  }}
                  className="mt-4 inline-block text-sm font-medium text-[#FF5E14] hover:text-[#06163A]"
                >
                  Read More »
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  </div>
);

interface ProductDetailConfig {
  title: string;
  slug: string;
  heroImage: string;
  productImage: string;
  intro: string;
  details: string[];
  applications: string[];
  gallery: string[];
}

const PRODUCT_DETAILS: Record<string, ProductDetailConfig> = {
  '/portable-cabins/': {
    title: 'Portable Cabins',
    slug: 'https://www.metalsquare.com/portable-cabins/',
    heroImage: '/assets/images/banner2.jpg',
    productImage: '/assets/images/Home_portablecabins-1.jpg',
    intro:
      'MetalSquare is India’s leading Portable cabin manufacturer. Portable Cabins or Porta cabin is an affordable alternative to traditional buildings, and of course, they offer a flexible solution where accommodation is required for an uncertain period of time.',
    details: [
      'Weatherproof, ready-to-use, and customizable mobile units built as alternatives to permanent concrete structures.',
      'Heat and sound insulation (50mm Rockwool/Glasswool), interior laminated particle board paneling, concealed ISI-approved wiring, and standard electrical fittings.',
      'Heavy-duty lifting hooks for convenient loading, shifting, and relocation across sites.',
    ],
    applications: [
      'Site Offices',
      'Bunk Houses & Accommodation Units',
      'Training Rooms & Conference Cabins',
      'Security Guard Cabins',
      'Portable Canteens',
      'Portable Toilets & Shower Rooms',
      'Storage Cabins',
      'Portable Schools & Classrooms',
    ],
    gallery: [
      '/assets/images/Home_portablecabins-1.jpg',
      '/assets/images/home_banner2B.jpg',
      '/assets/images/home_banner2D.jpg',
      '/assets/images/home_banner2E.jpg',
    ],
  },
  '/container-cabins/': {
    title: 'Container Cabins',
    slug: 'https://www.metalsquare.com/container-cabins/',
    heroImage: '/assets/images/home_banner2A.jpg',
    productImage: '/assets/images/Home_containercabins.jpg',
    intro:
      'MetalSquare is a leader in Shipping Container customization in India. Containers are in many ways an ideal building material because they are strong, durable, stackable, cuttable, movable, modular, plentiful and relatively economical.',
    details: [
      'Custom-modified shipping containers available in standard 20ft x 8ft and 40ft x 8ft sizes.',
      'Rugged, non-corrosive Corten steel structure engineered for durability and multi-story stacking.',
      'Fully finished interiors with insulation, wall paneling, sliding windows, electrical wiring, and AC provisions.',
    ],
    applications: [
      'Container Offices',
      'Container Homes & Residences',
      'Container Cafes & Restaurants',
      'Retail Shops & Malls',
      'Container Hotels & Resorts',
      'Container Cinema Halls',
    ],
    gallery: [
      '/assets/images/Home_containercabins.jpg',
      '/assets/images/shipping-container-malls-manufacturer-mumbai.jpg',
      '/assets/images/hotel-used-shipping-container-840x558-1.jpg',
      '/assets/images/farmhouse-manufacturer-metalsquare-1.jpg',
    ],
  },
  '/e-house-containerised-substations/': {
    title: 'E-House / Containerised Substations',
    slug: 'https://www.metalsquare.com/e-house-containerised-substations/',
    heroImage: '/assets/images/banner7.jpg',
    productImage: '/assets/images/Home_ehouse-2.jpg',
    intro:
      'MetalSquare is a leader in India in manufacturing of E-House or Containerised substations. E-Houses are factory made customised modular structures used as power substations. MetalSquare E-Houses are time efficient and cost effective power supply solution and hence are the best alternative to traditional substations.',
    details: [
      'Built on welded I-beam bases with galvanized steel or aluminum structures.',
      'Customized to voltage, equipment layout, and site space requirements.',
      'Pre-fitted with required electrical equipment, switchgear compatibility, HVAC, and fire detection systems.',
    ],
    applications: [
      'Modular Power Substations',
      'Electrical Control Rooms',
      'Switchgear Enclosures',
      'Analyzer Shelters',
      'Industrial & Infrastructure Sites',
    ],
    gallery: ['/assets/images/Home_ehouse-2.jpg', '/assets/images/banner7.jpg'],
  },
  '/prefab-bungalows/': {
    title: 'Prefab Bungalows',
    slug: 'https://www.metalsquare.com/prefab-bungalows/',
    heroImage: '/assets/images/banner3.jpg',
    productImage: '/assets/images/Home_Bungalows.jpg',
    intro:
      'MetalSquare specializes in the manufacturing of prefabricated bungalows, weekend homes, and container homes. Prefab homes or bungalows are manufactured in the factory and are installed at the client site.',
    details: [
      'Factory-manufactured modular homes offering rapid turnaround and economical construction compared to conventional builds.',
      'Allows single- or multi-story configurations by joining or stacking modular units.',
      'Engineered with insulated wall panels, finished interiors, plumbing, and concealed electrical fittings.',
    ],
    applications: ['Prefab Bungalows', 'Weekend Homes', 'Farmhouses', 'Container Residences', 'Resort Cottages'],
    gallery: [
      '/assets/images/Home_Bungalows.jpg',
      '/assets/images/farmhouse-manufacturer-metalsquare-1.jpg',
      '/assets/images/home_banner2C.jpg',
      '/assets/images/home_banner2A.jpg',
    ],
  },
  '/onshore-and-offshore-accommodation-units/': {
    title: 'Onshore and Offshore Accommodation Units',
    slug: 'https://www.metalsquare.com/onshore-and-offshore-accommodation-units/',
    heroImage: '/assets/images/banner7.jpg',
    productImage: '/assets/images/banner6.jpg',
    intro:
      'Specialized mobile living, working, and refreshment quarters tailored for the oil, gas, petrochemical, and rig industries to house technical staff.',
    details: [
      'Built as lift-and-shift units using robust container structures featuring monolithic welded corrugated sheets.',
      'Equipped with heavy thermal and acoustic insulation for demanding site conditions.',
      'Can be stacked over multiple levels to maximize available site footprint.',
    ],
    applications: [
      'Technical Staff Living Quarters',
      'Dining Halls & Kitchens',
      'Laundry Rooms',
      'Onshore / Offshore Offices',
      'Analyzer Shelters & Electrical Substations',
    ],
    gallery: ['/assets/images/banner7.jpg', '/assets/images/banner6.jpg'],
  },
};

export const ProductDetailPage: React.FC<{ path: string; onNavigate: (path: string) => void }> = ({
  path,
  onNavigate,
}) => {
  const data = PRODUCT_DETAILS[path] || PRODUCT_DETAILS['/portable-cabins/'];
  return (
    <div>
      <PageBanner
        title={data.title}
        subtitle="Engineered and manufactured by MetalSquare Portable Solutions"
        image={data.heroImage}
        onNavigate={onNavigate}
        breadcrumb={[{ label: 'Products' }, { label: data.title }]}
      />
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-[1140px] px-4">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
            <div className="lg:col-span-5">
              <img
                src={data.productImage}
                alt={data.title}
                className="w-full h-auto object-cover border border-gray-200 shadow-sm"
              />
            </div>
            <div className="lg:col-span-7">
              <h2 className="text-2xl sm:text-3xl font-medium text-[#06163A]">{data.title}</h2>
              <div className="mt-3 mb-5 h-1 w-16 bg-[#FF5E14]" />
              <p className="text-[16px] leading-[1.8] text-[#54595F]">{data.intro}</p>

              <h3 className="mt-8 text-lg font-medium text-[#06163A]">Key Features</h3>
              <ul className="mt-3 space-y-2.5">
                {data.details.map((d) => (
                  <li key={d} className="flex items-start gap-2.5 text-sm text-[#54595F]">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5E14]" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>

              <h3 className="mt-8 text-lg font-medium text-[#06163A]">Applications</h3>
              <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {data.applications.map((a) => (
                  <div key={a} className="border border-gray-200 bg-[#F5F6F7] px-4 py-2.5 text-sm text-[#06163A]">
                    {a}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {data.gallery.length > 1 && (
            <div className="mt-14">
              <h2 className="text-2xl font-medium text-[#06163A] mb-6">Project Photos</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {data.gallery.map((img) => (
                  <img
                    key={img}
                    src={img}
                    alt={`${data.title} example`}
                    className="h-48 w-full object-cover border border-gray-200"
                  />
                ))}
              </div>
            </div>
          )}

          <ProductInquiryCta productName={data.title} onNavigate={onNavigate} />
        </div>
      </section>
    </div>
  );
};

export const CaseStudiesPage: React.FC<SubPageProps> = ({ onNavigate }) => (
  <div>
    <PageBanner
      title="Case Studies"
      subtitle="Selected completed projects delivered by MetalSquare across India."
      image="/assets/images/metalsquare_shipping_container_resort.jpg"
      onNavigate={onNavigate}
      breadcrumb={[{ label: 'Case Studies' }]}
    />
    <section className="py-16 bg-white">
      <div className="mx-auto max-w-[1140px] px-4">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {CASE_STUDIES.map((cs) => (
            <article key={cs.id} className="flex flex-col border border-gray-200 shadow-sm">
              <a
                href={cs.path}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(cs.path);
                }}
              >
                <img src={cs.image} alt={cs.alt} className="h-[220px] w-full object-cover" />
              </a>
              <div className="flex flex-1 flex-col p-6">
                <h2 className="text-lg font-medium text-[#06163A]">
                  <a
                    href={cs.path}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(cs.path);
                    }}
                    className="hover:text-[#FF5E14]"
                  >
                    {cs.title}
                  </a>
                </h2>
                <p className="mt-2 flex-1 text-sm text-[#7A7A7A]">{cs.excerpt}</p>
                <a
                  href={cs.path}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(cs.path);
                  }}
                  className="mt-4 inline-block text-sm font-medium text-[#FF5E14] hover:text-[#06163A]"
                >
                  Read More »
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  </div>
);

interface ArticleDetailData {
  title: string;
  image: string;
  category: string;
  parentPath: string;
  parentLabel: string;
  originalUrl: string;
  summary: string[];
}

const ARTICLE_DETAILS: Record<string, ArticleDetailData> = {
  '/portable-cabin-container-type-resort/': {
    title: 'Portable Cabin Container Type Resort',
    image: '/assets/images/metalsquare_shipping_container_resort.jpg',
    category: 'Case Study',
    parentPath: '/case-studies/',
    parentLabel: 'Case Studies',
    originalUrl: 'https://www.metalsquare.com/portable-cabin-container-type-resort/',
    summary: [
      'Company Name: Lora Cottages (Iora Cottages), Alibaug.',
      'Eco-friendly, movable resort and hotel rooms designed to comply with strict Coastal Regulation Zone (CRZ) and forest-area norms.',
      'MetalSquare installed a 12-room portable resort with inbuilt bathrooms, balconies, and a 20ft x 20ft portable restaurant/kitchen near Nagaon Beach, featuring ACs, TVs, oak-finish particle board interiors, and vinyl flooring.',
    ],
  },
  '/portable-shipping-container-cinema-hall/': {
    title: 'Portable Shipping Container Cinema Hall',
    image: '/assets/images/india-1st-shipping-container-theater-metalsquare-1024x543-1.jpg',
    category: 'Case Study',
    parentPath: '/case-studies/',
    parentLabel: 'Case Studies',
    originalUrl: 'https://www.metalsquare.com/portable-shipping-container-cinema-hall/',
    summary: [
      'Company Name: Trikaal Theatres & Reality India, Devgad.',
      'Showcases the conversion of heavy-duty steel shipping containers into a modular cinema hall and entertainment venue.',
      'Built for rapid deployment in remote or event-driven locations while preserving structural strength and insulation.',
    ],
  },
  '/portable-community-toilets/': {
    title: 'Portable Community Toilets',
    image: '/assets/images/frp-portable-toilet-cabins-pune.jpg',
    category: 'Case Study',
    parentPath: '/case-studies/',
    parentLabel: 'Case Studies',
    originalUrl: 'https://www.metalsquare.com/portable-community-toilets/',
    summary: [
      'Company Name: Brihan Mumbai Municipal Corporation (BMC).',
      'Turnkey sanitation solutions ranging from single-unit portable toilets to large-scale community restrooms and shower blocks.',
      'Equipped with concealed plumbing, EWC/IWC pans, washbasins, taps, overhead water tank provisions, and ventilation designed for rapid deployment in public areas, transit hubs, and labor colonies.',
    ],
  },
  '/container-homes-by-metalsquare/': {
    title: 'Container Homes by MetalSquare',
    image: '/assets/images/farmhouse-manufacturer-metalsquare-1.jpg',
    category: 'News',
    parentPath: '/news-media/',
    parentLabel: 'News & Media',
    originalUrl: 'https://www.metalsquare.com/container-homes-by-metalsquare/',
    summary: [
      'MetalSquare Container Homes have been designed with both the environment and your comfort in mind.',
      'Built from refurbished 20ft x 8ft and 40ft x 8ft shipping containers combining weather resistance with modern insulated interiors, wall paneling, windows, and electrical wiring.',
    ],
  },
  '/quality-portable-cabin-site-office-porta-cabin-in-mumbai-and-goa/': {
    title: 'Quality Portable cabin, site office, porta cabin in Mumbai and Goa',
    image: '/assets/images/hotel-used-shipping-container-840x558-1.jpg',
    category: 'News',
    parentPath: '/news-media/',
    parentLabel: 'News & Media',
    originalUrl: 'https://www.metalsquare.com/quality-portable-cabin-site-office-porta-cabin-in-mumbai-and-goa/',
    summary: [
      'Concrete structures have given way to MetalSquare’s Portable Cabins.',
      'Sturdy, weather-proof, and durable portable cabins constructed with formed channels, posts, stiffeners, corrugated GI/MS steel sheets, Rockwool/Glasswool insulation, decorative paneling, sliding windows, and concealed ISI-approved wiring.',
    ],
  },
  '/metalsquare-india-is-a-leader-in-manufacturing-of-site-offices-e-house-shipping-container-security-cabins-and-portable-toilets/': {
    title:
      'MetalSquare India is a leader in manufacturing of site offices, e-house, shipping container, security cabins, and portable toilets',
    image: '/assets/images/shipping-container-malls-manufacturer-mumbai.jpg',
    category: 'News',
    parentPath: '/news-media/',
    parentLabel: 'News & Media',
    originalUrl:
      'https://www.metalsquare.com/metalsquare-india-is-a-leader-in-manufacturing-of-site-offices-e-house-shipping-container-security-cabins-and-portable-toilets/',
    summary: [
      'MetalSquare India’s Best Prefab Manufacturer — Our cabins are available for rapid delivery to your site.',
      'Serving commercial, industrial, infrastructure, and residential requirements across India with portable cabins, E-Houses, container offices, security cabins, and portable toilets.',
    ],
  },
};

export const ArticleDetailPage: React.FC<{ path: string; onNavigate: (path: string) => void }> = ({
  path,
  onNavigate,
}) => {
  const art = ARTICLE_DETAILS[path];
  if (!art) return null;
  return (
    <div>
      <PageBanner
        title={art.title}
        image={art.image}
        onNavigate={onNavigate}
        breadcrumb={[{ label: art.parentLabel, path: art.parentPath }, { label: art.category }]}
      />
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-[900px] px-4">
          <a
            href={art.parentPath}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(art.parentPath);
            }}
            className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-[#FF5E14] hover:text-[#06163A]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to {art.parentLabel}
          </a>
          <img
            src={art.image}
            alt={art.title}
            className="w-full max-h-[480px] object-cover border border-gray-200 shadow-sm mb-8"
          />
          <div className="space-y-4 text-[16px] leading-[1.8] text-[#54595F]">
            {art.summary.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
          <ProductInquiryCta productName={art.title} onNavigate={onNavigate} />
        </div>
      </section>
    </div>
  );
};

export const TechSpecPage: React.FC<SubPageProps> = ({ onNavigate }) => {
  const specs = [
    {
      component: 'Bottom Frame & Stiffener Bottom',
      detail: '150mm x 75mm “I” Beam (5mm Thick).',
    },
    {
      component: 'Side Posts',
      detail: '75mm x 75mm Angle (5mm thick).',
    },
    {
      component: 'Corner Legs',
      detail: '5-inch height, four legs positioned at all four corners.',
    },
    {
      component: 'Top Frame',
      detail: 'Reinforced MS square pipes.',
    },
    {
      component: 'Outside Walls & Roof',
      detail: 'G.I. Sheet (1.2mm thick) or M.S. Sheet (1.2mm thick), properly sloped and water-tight.',
    },
    {
      component: 'Interior Wall Paneling & False Ceiling',
      detail: '9mm Both Side Laminated Particle Boards.',
    },
    {
      component: 'Insulation',
      detail: 'Glass Wool / Rockwool Insulation (50mm thick, 48Kg density) in both side walls and ceiling.',
    },
    {
      component: 'Bottom Flooring',
      detail: '18mm Cement Board with Vinyl Carpet.',
    },
    {
      component: 'Door',
      detail: 'Insulated Door equipped with locking arrangements, draft holders, and handles.',
    },
    {
      component: 'Windows',
      detail: 'Double Shutter Sliding Aluminum Powder Coated Windows featuring tinted glass and safety grills.',
    },
    {
      component: 'Electricals',
      detail:
        'Concealed type using PVC-insulated copper wire (KEI), 220–240V AC 50Hz, including switches, sockets, lights, telephone points, fans, and split AC points. All components are ISI marked.',
    },
    {
      component: 'Outside Painting',
      detail: 'Phosphated, finished with 1 coat of Epoxy Primer followed by 2 coats of Epoxy Paint.',
    },
    {
      component: 'Lifting Provision',
      detail: 'Heavy-duty lifting hooks integrated for crane handling and site relocation.',
    },
  ];

  return (
    <div>
      <PageBanner
        title="Tech-Spec"
        subtitle="Standard material and build specifications for MetalSquare portable structures (subject to custom usage adjustments)."
        image="/assets/images/banner2.jpg"
        onNavigate={onNavigate}
        breadcrumb={[{ label: 'Tech-Spec' }]}
      />
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-[1140px] px-4">
          <h2 className="text-2xl sm:text-3xl font-medium text-[#06163A]">
            Standard Technical Specifications
          </h2>
          <div className="mt-3 mb-8 h-1 w-16 bg-[#FF5E14]" />

          <div className="overflow-x-auto border border-gray-200 shadow-sm">
            <table className="w-full min-w-[540px] border-collapse text-left text-sm">
              <thead>
                <tr className="bg-[#06163A] text-white">
                  <th className="px-6 py-4 font-medium uppercase tracking-wide w-1/3">Component</th>
                  <th className="px-6 py-4 font-medium uppercase tracking-wide">Specification</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {specs.map((row, idx) => (
                  <tr key={row.component} className={idx % 2 === 0 ? 'bg-white' : 'bg-[#F5F6F7]'}>
                    <td className="px-6 py-4 font-medium text-[#06163A]">{row.component}</td>
                    <td className="px-6 py-4 text-[#54595F]">{row.detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <ProductInquiryCta productName="Custom Specifications" onNavigate={onNavigate} />
        </div>
      </section>
    </div>
  );
};

export const SustainabilityPage: React.FC<SubPageProps> = ({ onNavigate }) => (
  <div>
    <PageBanner
      title="Sustainability Goals"
      subtitle="We are focused on building a long-term, sustainable business."
      image="/assets/images/pic5.jpg"
      onNavigate={onNavigate}
      breadcrumb={[{ label: 'Sustainability' }]}
    />
    <section className="py-16 bg-white">
      <div className="mx-auto max-w-[1140px] px-4">
        <h2 className="text-2xl sm:text-3xl font-medium text-[#288B16]">
          Eco-Friendly. Economical. Sustainable.
        </h2>
        <div className="mt-3 mb-8 h-1 w-16 bg-[#288B16]" />

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="border-t-4 border-[#288B16] bg-[#F5F6F7] p-7">
            <h3 className="text-lg font-medium text-[#06163A]">Steel Recycling &amp; Upcycling</h3>
            <p className="mt-3 text-sm leading-relaxed text-[#54595F]">
              Repurposing retired shipping containers helps recycle over 1,000 tons of Corten Steel instead of scrapping it into new raw
              material cycles.
            </p>
          </div>
          <div className="border-t-4 border-[#288B16] bg-[#F5F6F7] p-7">
            <h3 className="text-lg font-medium text-[#06163A]">Energy Conservation</h3>
            <p className="mt-3 text-sm leading-relaxed text-[#54595F]">
              Refurbishing and modifying existing steel containers significantly reduces the embodied energy compared to conventional
              construction and steel re-melting.
            </p>
          </div>
          <div className="border-t-4 border-[#288B16] bg-[#F5F6F7] p-7">
            <h3 className="text-lg font-medium text-[#06163A]">Social Impact &amp; Community</h3>
            <p className="mt-3 text-sm leading-relaxed text-[#54595F]">
              Modified container structures can be rapidly deployed as rural classrooms and training facilities for underserved communities.
            </p>
          </div>
        </div>
      </div>
    </section>
  </div>
);

export const GalleryPage: React.FC<SubPageProps> = ({ onNavigate }) => {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((i) => (i === null ? 0 : (i - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length));
      }
      if (e.key === 'ArrowRight') {
        setLightboxIdx((i) => (i === null ? 0 : (i + 1) % GALLERY_IMAGES.length));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIdx]);

  return (
    <div>
      <PageBanner
        title="Gallery"
        subtitle="Original photographs of MetalSquare cabins, container projects, and modular structures."
        image="/assets/images/banner4.jpg"
        onNavigate={onNavigate}
        breadcrumb={[{ label: 'Gallery' }]}
      />
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-[1140px] px-4">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {GALLERY_IMAGES.map((img, idx) => (
              <button
                key={img.src}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="group overflow-hidden border border-gray-200 bg-white text-left shadow-sm transition-shadow hover:shadow-lg cursor-pointer"
              >
                <div className="overflow-hidden">
                  <img
                    src={img.src}
                    alt={img.title}
                    loading="lazy"
                    className="h-[220px] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <p className="px-4 py-3 text-sm font-medium text-[#06163A]">{img.title}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Image lightbox"
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxIdx(null);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
        >
          <button
            type="button"
            onClick={() => setLightboxIdx(null)}
            aria-label="Close image"
            className="absolute right-5 top-5 text-white hover:text-[#FF5E14] cursor-pointer"
          >
            <X className="h-8 w-8" />
          </button>
          <button
            type="button"
            onClick={() =>
              setLightboxIdx((i) => (i === null ? 0 : (i - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length))
            }
            aria-label="Previous image"
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 p-3 text-white hover:bg-[#FF5E14] cursor-pointer"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <div className="max-w-5xl text-center">
            <img
              src={GALLERY_IMAGES[lightboxIdx].src}
              alt={GALLERY_IMAGES[lightboxIdx].title}
              className="max-h-[80vh] w-auto mx-auto object-contain"
            />
            <p className="mt-3 text-sm text-white/90">{GALLERY_IMAGES[lightboxIdx].title}</p>
          </div>
          <button
            type="button"
            onClick={() =>
              setLightboxIdx((i) => (i === null ? 0 : (i + 1) % GALLERY_IMAGES.length))
            }
            aria-label="Next image"
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 p-3 text-white hover:bg-[#FF5E14] cursor-pointer"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>
      )}
    </div>
  );
};

export const ContactUsPage: React.FC<SubPageProps> = ({ onNavigate }) => (
  <div>
    <PageBanner
      title="Contact Us"
      subtitle="Get in touch with MetalSquare Portable Solutions for inquiries, technical specs, and quotes."
      image="/assets/images/banner5-1.jpg"
      onNavigate={onNavigate}
      breadcrumb={[{ label: 'Contact Us' }]}
    />
    <section className="py-16 bg-white">
      <div className="mx-auto max-w-[1140px] px-4">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <h2 className="text-2xl font-medium text-[#06163A]">Company Headquarters</h2>
              <div className="mt-2 mb-5 h-1 w-14 bg-[#FF5E14]" />
              <div className="flex items-start gap-3 text-[#54595F]">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#FF5E14]" />
                <p className="leading-relaxed">{SITE_INFO.address}</p>
              </div>
            </div>

            <div className="border-t border-gray-200 pt-6 space-y-3 text-sm text-[#54595F]">
              <h3 className="text-lg font-medium text-[#06163A]">Customer Support &amp; Sales</h3>
              <a
                href={`mailto:${SITE_INFO.customerCareEmail}`}
                className="flex cursor-pointer items-center gap-3 hover:text-[#FF5E14]"
              >
                <Mail className="h-4 w-4 text-[#FF5E14]" />
                {SITE_INFO.customerCareEmail}
              </a>
              <a
                href={`mailto:${SITE_INFO.salesEmail}`}
                className="flex cursor-pointer items-center gap-3 hover:text-[#FF5E14]"
              >
                <Mail className="h-4 w-4 text-[#FF5E14]" />
                Email. {SITE_INFO.salesEmail}
              </a>
              <a href={SITE_INFO.telHref} className="flex cursor-pointer items-center gap-3 hover:text-[#FF5E14]">
                <Phone className="h-4 w-4 text-[#FF5E14]" />
                Tel. {SITE_INFO.tel}
              </a>
              <a
                href={SITE_INFO.mob1Href}
                className="flex cursor-pointer items-center gap-3 hover:text-[#FF5E14]"
              >
                <Smartphone className="h-4 w-4 text-[#FF5E14]" />
                Mob. {SITE_INFO.mob1}
              </a>
              <a
                href={SITE_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex cursor-pointer items-center gap-3 pl-7 hover:text-[#FF5E14]"
              >
                {SITE_INFO.mob2}
              </a>
            </div>

            <div className="bg-[#F5F6F7] p-6 border-l-4 border-[#06163A]">
              <h3 className="font-medium text-[#06163A]">Products</h3>
              <ul className="mt-3 space-y-2 text-sm">
                {PRODUCT_CARDS.map((p) => (
                  <li key={p.id}>
                    <a
                      href={p.path}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(p.path);
                      }}
                      className="text-[#54595F] hover:text-[#FF5E14]"
                    >
                      {p.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Validated Inquiry Form */}
          <div className="lg:col-span-7 bg-[#F5F6F7] p-6 sm:p-10 border border-gray-200">
            <h2 className="text-2xl font-medium text-[#06163A]">Drop a line</h2>
            <p className="mt-1 mb-6 text-sm text-[#7A7A7A]">
              You may contact us by filling in this form any time you need professional support.
            </p>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  </div>
);

export { ARTICLE_DETAILS, PRODUCT_DETAILS };
