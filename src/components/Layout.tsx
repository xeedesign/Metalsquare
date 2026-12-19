import React, { useEffect, useState } from 'react';
import {
  ChevronDown,
  Facebook,
  Home as HomeIcon,
  Instagram,
  Mail,
  MapPin,
  Menu,
  Phone,
  Smartphone,
  Twitter,
  X,
  Youtube,
} from 'lucide-react';
import { NAV_ITEMS, PAGE_SEO, SITE_INFO } from '../data/siteData';

interface LayoutProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  children: React.ReactNode;
}

const SocialIcon: React.FC<{ name: string; className?: string }> = ({ name, className = 'h-4 w-4' }) => {
  switch (name) {
    case 'facebook':
      return <Facebook className={className} />;
    case 'twitter':
      return <Twitter className={className} />;
    case 'youtube':
      return <Youtube className={className} />;
    case 'instagram':
      return <Instagram className={className} />;
    default:
      return <HomeIcon className={className} />;
  }
};

export const Layout: React.FC<LayoutProps> = ({ currentPath, onNavigate, children }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);

  const isHome = currentPath === '/';

  // Track scroll for sticky header background
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile menu and dropdowns on Escape key
  useEffect(() => {
    if (!mobileOpen && !openDropdown) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        setOpenDropdown(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen, openDropdown]);

  // Update SEO metadata dynamically per route
  useEffect(() => {
    const seo = PAGE_SEO[currentPath] || PAGE_SEO['/'];
    document.title = seo.title;

    const setMeta = (selector: string, attr: string, value: string) => {
      let el = document.querySelector(selector);
      if (!el) {
        el = document.createElement('meta');
        if (selector.includes('property=')) {
          const match = selector.match(/property="([^"]+)"/);
          if (match) el.setAttribute('property', match[1]);
        } else {
          const match = selector.match(/name="([^"]+)"/);
          if (match) el.setAttribute('name', match[1]);
        }
        document.head.appendChild(el);
      }
      el.setAttribute(attr, value);
    };

    setMeta('meta[name="description"]', 'content', seo.description);
    setMeta('meta[property="og:title"]', 'content', seo.title);
    setMeta('meta[property="og:description"]', 'content', seo.description);
    setMeta('meta[property="og:url"]', 'content', `${SITE_INFO.domain}${seo.canonicalPath}`);
    setMeta('meta[name="twitter:title"]', 'content', seo.title);
    setMeta('meta[name="twitter:description"]', 'content', seo.description);
    if (seo.ogImage) {
      const absImage = seo.ogImage.startsWith('http') ? seo.ogImage : `${SITE_INFO.domain}${seo.ogImage}`;
      setMeta('meta[property="og:image"]', 'content', absImage);
      setMeta('meta[name="twitter:image"]', 'content', absImage);
    }

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', `${SITE_INFO.domain}${seo.canonicalPath}`);
  }, [currentPath]);

  const handleLink = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    setMobileOpen(false);
    setOpenDropdown(null);
    onNavigate(path);
  };

  const isSolidHeader = !isHome || scrolled || mobileOpen;

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#7A7A7A]">
      {/* Header matching archived post-7.css */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isSolidHeader
            ? 'bg-[#06163A] shadow-md py-2'
            : 'bg-gradient-to-b from-[#020D26]/80 to-transparent py-3'
        }`}
      >
        <div className="mx-auto flex max-w-[1300px] items-center justify-between px-4 lg:px-6">
          {/* Logo */}
          <a
            href="/"
            onClick={(e) => handleLink(e, '/')}
            aria-label="MetalSquare Home"
            className="flex shrink-0 items-center"
          >
            <img
              src={SITE_INFO.logoWhite}
              alt="MetalSquare logo"
              className="h-11 w-auto sm:h-12 md:h-[54px] object-contain"
            />
          </a>

          {/* Desktop Nav */}
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const hasChildren = Boolean(item.children && item.children.length > 0);
              const isActive =
                item.path === currentPath ||
                (item.children && item.children.some((c) => c.path === currentPath));

              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => hasChildren && setOpenDropdown(item.label)}
                  onMouseLeave={() => hasChildren && setOpenDropdown(null)}
                >
                  {item.path ? (
                    <a
                      href={item.path}
                      onClick={(e) => handleLink(e, item.path!)}
                      className={`inline-flex items-center gap-1 px-2.5 py-3 text-[16px] xl:text-[17px] font-normal whitespace-nowrap transition-colors ${
                        isActive ? 'text-[#FF5E14]' : 'text-white hover:text-[#FF5E14]'
                      }`}
                    >
                      {item.label}
                      {hasChildren && <ChevronDown className="h-4 w-4 opacity-80" />}
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() =>
                        setOpenDropdown((prev) => (prev === item.label ? null : item.label))
                      }
                      aria-expanded={openDropdown === item.label}
                      className={`inline-flex items-center gap-1 px-2.5 py-3 text-[16px] xl:text-[17px] font-normal whitespace-nowrap transition-colors cursor-pointer ${
                        isActive ? 'text-[#FF5E14]' : 'text-white hover:text-[#FF5E14]'
                      }`}
                    >
                      {item.label}
                      {hasChildren && <ChevronDown className="h-4 w-4 opacity-80" />}
                    </button>
                  )}

                  {hasChildren && openDropdown === item.label && (
                    <ul className="absolute left-0 top-full min-w-[260px] bg-white shadow-xl border-t-2 border-[#FF5E14] z-50">
                      {item.children!.map((child) => (
                        <li key={child.path}>
                          <a
                            href={child.path}
                            onClick={(e) => handleLink(e, child.path)}
                            className={`block px-5 py-3 text-sm font-normal border-b border-gray-100 last:border-b-0 transition-colors ${
                              currentPath === child.path
                                ? 'bg-[#FF5E14] text-white'
                                : 'text-[#06163A] hover:bg-[#FF5E14] hover:text-white'
                            }`}
                          >
                            {child.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Desktop Get a Quote Button */}
          <div className="hidden lg:block shrink-0">
            <a
              href="/contact-us/"
              onClick={(e) => handleLink(e, '/contact-us/')}
              className="inline-block bg-[#FF5E14] px-6 py-3 text-[15px] font-medium text-white transition-colors hover:bg-[#06163A] hover:outline hover:outline-1 hover:outline-white whitespace-nowrap"
            >
              Get a Quote
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center bg-[#06163A] p-2.5 text-[#F5F6F7] border border-white/20 cursor-pointer"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Dropdown Drawer */}
        {mobileOpen && (
          <nav
            aria-label="Mobile Navigation"
            className="lg:hidden bg-[#06163A] border-t border-white/10 max-h-[80vh] overflow-y-auto"
          >
            <ul className="divide-y divide-white/10 px-4 py-2">
              {NAV_ITEMS.map((item) => {
                const hasChildren = Boolean(item.children && item.children.length > 0);
                const expanded = mobileExpanded === item.label;
                return (
                  <li key={item.label}>
                    <div className="flex items-center justify-between">
                      {item.path ? (
                        <a
                          href={item.path}
                          onClick={(e) => handleLink(e, item.path!)}
                          className={`flex-1 py-3 text-[16px] ${
                            currentPath === item.path ? 'text-[#FF5E14]' : 'text-white'
                          }`}
                        >
                          {item.label}
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setMobileExpanded(expanded ? null : item.label)}
                          className="flex-1 py-3 text-left text-[16px] text-white cursor-pointer"
                        >
                          {item.label}
                        </button>
                      )}
                      {hasChildren && (
                        <button
                          type="button"
                          aria-label={`Toggle ${item.label} submenu`}
                          onClick={() => setMobileExpanded(expanded ? null : item.label)}
                          className="p-3 text-white/80 cursor-pointer"
                        >
                          <ChevronDown
                            className={`h-4 w-4 transition-transform ${expanded ? 'rotate-180' : ''}`}
                          />
                        </button>
                      )}
                    </div>
                    {hasChildren && expanded && (
                      <ul className="mb-2 ml-3 border-l border-[#FF5E14] pl-3 space-y-1">
                        {item.children!.map((child) => (
                          <li key={child.path}>
                            <a
                              href={child.path}
                              onClick={(e) => handleLink(e, child.path)}
                              className={`block py-2 text-sm ${
                                currentPath === child.path
                                  ? 'text-[#FF5E14]'
                                  : 'text-white/85 hover:text-[#FF5E14]'
                              }`}
                            >
                              {child.label}
                            </a>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                );
              })}
              <li className="py-4">
                <a
                  href="/contact-us/"
                  onClick={(e) => handleLink(e, '/contact-us/')}
                  className="block w-full bg-[#FF5E14] py-3 text-center text-sm font-medium text-white"
                >
                  Get a Quote
                </a>
              </li>
            </ul>
          </nav>
        )}
      </header>

      {/* Floating Left Social Bar matching archived Elementor Popup 1426 */}
      <aside
        aria-label="Social Media Links"
        className="hidden md:flex fixed left-0 top-1/2 -translate-y-1/2 z-40 flex-col shadow-lg"
      >
        {SITE_INFO.social.map((s) => {
          const bgClass =
            s.key === 'facebook'
              ? 'bg-[#3b5998]'
              : s.key === 'twitter'
                ? 'bg-[#1da1f2]'
                : s.key === 'youtube'
                  ? 'bg-[#cd201f]'
                  : s.key === 'instagram'
                    ? 'bg-[#e4405f]'
                    : 'bg-[#4dbc15]';
          return (
            <a
              key={s.name}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`MetalSquare on ${s.name}`}
              title={s.name}
              className={`${bgClass} flex h-10 w-10 items-center justify-center text-white transition-all hover:w-12`}
            >
              <SocialIcon name={s.key} className="h-4 w-4" />
            </a>
          );
        })}
      </aside>

      {/* Main Content */}
      <main className={`flex-1 ${isHome ? '' : 'pt-[72px] sm:pt-[76px]'}`}>{children}</main>

      {/* Footer matching archived post-85.css */}
      <footer className="bg-[#F9F9F9] text-[#54595F]">
        <div className="mx-auto max-w-[1140px] px-4 pt-12 pb-10">
          {/* Top Brand & CTA Bar */}
          <div className="flex flex-col gap-6 border-b border-[#D2D2D2] pb-10 md:flex-row md:items-center md:justify-between">
            <div className="max-w-md">
              <a
                href="/"
                onClick={(e) => handleLink(e, '/')}
                className="inline-block"
                aria-label="MetalSquare Home"
              >
                <img
                  src={SITE_INFO.logoBlack}
                  alt="MetalSquare black logo"
                  className="h-14 w-auto object-contain"
                />
              </a>
              <p className="mt-3 text-sm leading-relaxed text-[#7A7A7A]">{SITE_INFO.tagline}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href="/about-us/"
                onClick={(e) => handleLink(e, '/about-us/')}
                className="inline-block border border-[#E2E2E2] bg-white px-6 py-3 text-sm font-medium text-[#020D26] transition-colors hover:border-[#FF5E14] hover:bg-[#FF5E14] hover:text-white"
              >
                About Us
              </a>
              <a
                href="/contact-us/"
                onClick={(e) => handleLink(e, '/contact-us/')}
                className="inline-block bg-[#FF5E14] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#06163A]"
              >
                Contact Form
              </a>
            </div>
          </div>

          {/* 4-Column Footer Links & Contact */}
          <div className="grid grid-cols-1 gap-8 py-12 sm:grid-cols-2 lg:grid-cols-4">
            {/* Company */}
            <div>
              <h2 className="mb-4 text-lg font-medium text-[#06163A]">Company</h2>
              <ul className="space-y-2.5 text-sm">
                {[
                  { label: 'About us', path: '/about-us/' },
                  { label: 'Our Associate Partners', path: '/our-associate-partners/' },
                  { label: 'Our Team', path: '/our-team/' },
                  { label: 'Contacts', path: '/contact-us/' },
                ].map((link) => (
                  <li key={link.path}>
                    <a
                      href={link.path}
                      onClick={(e) => handleLink(e, link.path)}
                      className="text-[#7A7A7A] transition-colors hover:text-[#FF5E14]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Products (original archived heading was "Company") */}
            <div>
              <h2 className="mb-4 text-lg font-medium text-[#06163A]">Products</h2>
              <ul className="space-y-2.5 text-sm">
                {[
                  { label: 'Portable Cabins', path: '/portable-cabins/' },
                  { label: 'Container Cabins', path: '/container-cabins/' },
                  {
                    label: 'E-House / Containerised Substations',
                    path: '/e-house-containerised-substations/',
                  },
                  { label: 'Prefab Bungalows', path: '/prefab-bungalows/' },
                  {
                    label: 'Onshore and Offshore Accommodation units',
                    path: '/onshore-and-offshore-accommodation-units/',
                  },
                ].map((link) => (
                  <li key={link.path}>
                    <a
                      href={link.path}
                      onClick={(e) => handleLink(e, link.path)}
                      className="text-[#7A7A7A] transition-colors hover:text-[#FF5E14]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company Headquarters */}
            <div>
              <h2 className="mb-4 text-lg font-medium text-[#06163A]">Company Headquarters</h2>
              <div className="flex items-start gap-2.5 text-sm text-[#7A7A7A]">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#FF5E14]" />
                <p className="leading-relaxed">{SITE_INFO.address}</p>
              </div>
              <h2 className="mt-6 mb-3 text-lg font-medium text-[#06163A]">Customer Support</h2>
              <a
                href={`mailto:${SITE_INFO.customerCareEmail}`}
                className="flex cursor-pointer items-center gap-2 text-sm text-[#7A7A7A] transition-colors hover:text-[#FF5E14] break-all"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#FF5E14]" />
                {SITE_INFO.customerCareEmail}
              </a>
            </div>

            {/* Direct Contact & Social */}
            <div>
              <h2 className="mb-4 text-lg font-medium text-[#06163A]">Contact Details</h2>
              <ul className="space-y-2.5 text-sm text-[#7A7A7A]">
                <li>
                  <a
                    href={SITE_INFO.telHref}
                    className="flex cursor-pointer items-center gap-2 transition-colors hover:text-[#FF5E14]"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-[#FF5E14]" />
                    Tel. {SITE_INFO.tel}
                  </a>
                </li>
                <li>
                  <a
                    href={SITE_INFO.mob1Href}
                    className="flex cursor-pointer items-center gap-2 transition-colors hover:text-[#FF5E14]"
                  >
                    <Smartphone className="h-4 w-4 shrink-0 text-[#FF5E14]" />
                    Mob. {SITE_INFO.mob1}
                  </a>
                </li>
                <li>
                  <a
                    href={SITE_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex cursor-pointer items-center gap-2 pl-6 transition-colors hover:text-[#FF5E14]"
                  >
                    {SITE_INFO.mob2}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${SITE_INFO.salesEmail}`}
                    className="flex cursor-pointer items-center gap-2 transition-colors hover:text-[#FF5E14] break-all"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#FF5E14]" />
                    Email. {SITE_INFO.salesEmail}
                  </a>
                </li>
              </ul>

              <div className="mt-5 flex flex-wrap gap-2">
                {SITE_INFO.social.map((s) => (
                  <a
                    key={s.name}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.name}
                    title={s.name}
                    className="flex h-9 w-9 items-center justify-center bg-[#06163A] text-white transition-colors hover:bg-[#FF5E14]"
                  >
                    <SocialIcon name={s.key} className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Copyright */}
          <div className="flex flex-col items-center justify-between gap-2 border-t border-[#D2D2D2] pt-6 text-xs text-[#7A7A7A] sm:flex-row">
            <p>{SITE_INFO.copyright}</p>
            <a
              href={SITE_INFO.creditUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#FF5E14]"
            >
              {SITE_INFO.creditLabel}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};
