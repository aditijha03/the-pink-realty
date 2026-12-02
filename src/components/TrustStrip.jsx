import React, { useState, useEffect, useRef } from 'react';
import { Award, ShieldCheck, Home, Percent } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import Reveal from './Reveal';

/* global __BUILD_LISTINGS_STATE__ */
const INITIAL_LISTINGS_STATE =
  typeof __BUILD_LISTINGS_STATE__ !== 'undefined' && __BUILD_LISTINGS_STATE__
    ? __BUILD_LISTINGS_STATE__
    : { ok: false, count: null };

function AnimatedListingCount({ target, hasHydrated }) {
  const [displayCount, setDisplayCount] = useState(target);
  const elRef = useRef(null);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    if (!hasHydrated || typeof target !== 'number') return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      hasAnimatedRef.current = true;
      setDisplayCount(target);
      return;
    }

    if (hasAnimatedRef.current) {
      setDisplayCount(target);
      return;
    }

    const node = elRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      hasAnimatedRef.current = true;
      setDisplayCount(target);
      return;
    }

    let rafId = null;
    const duration = 1200;

    const startAnimation = () => {
      if (hasAnimatedRef.current) return;
      hasAnimatedRef.current = true;
      let startTime = null;
      setDisplayCount(0);

      const step = (timestamp) => {
        if (!startTime) startTime = timestamp;
        const elapsed = timestamp - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 4);
        setDisplayCount(Math.floor(target * eased));

        if (progress < 1) {
          rafId = requestAnimationFrame(step);
        } else {
          setDisplayCount(target);
        }
      };

      rafId = requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          startAnimation();
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [hasHydrated, target]);

  return <span ref={elRef}>{displayCount}</span>;
}

export default function TrustStrip() {
  const [hasHydrated, setHasHydrated] = useState(false);
  const [listingsState, setListingsState] = useState(() => INITIAL_LISTINGS_STATE);

  useEffect(() => {
    setHasHydrated(true);
    const controller = new AbortController();

    const extractPublishedCount = (payload) => {
      const list = Array.isArray(payload)
        ? payload
        : Array.isArray(payload?.data)
        ? payload.data
        : null;
      if (!Array.isArray(list)) return null;
      return list.filter((p) => p && p.showOnWebsite !== false).length;
    };

    const fetchCount = async (isRefetch = false) => {
      try {
        const { apiFetch } = await import('../lib/api');
        const data = await apiFetch('/public/properties', {
          signal: controller.signal,
          skipCache: isRefetch,
        });
        const count = extractPublishedCount(data);
        if (count === null) {
          setListingsState({ ok: false, count: null });
          return;
        }
        setListingsState({ ok: true, count });
      } catch (err) {
        if (err.name === 'AbortError') return;
        setListingsState({ ok: false, count: null });
      }
    };

    fetchCount(false);

    const onFocusOrVisibility = () => {
      if (document.visibilityState === 'visible') {
        fetchCount(false);
      }
    };
    const onStorage = (e) => {
      if (e.key === 'properties-updated') {
        fetchCount(true);
      }
    };
    const onSwrUpdate = (e) => {
      if (e.detail?.endpoint === '/public/properties') {
        const count = extractPublishedCount(e.detail.data);
        if (count !== null) {
          setListingsState({ ok: true, count });
        }
      }
    };

    window.addEventListener('focus', onFocusOrVisibility);
    document.addEventListener('visibilitychange', onFocusOrVisibility);
    window.addEventListener('storage', onStorage);
    window.addEventListener('swr-update', onSwrUpdate);

    return () => {
      controller.abort();
      window.removeEventListener('focus', onFocusOrVisibility);
      document.removeEventListener('visibilitychange', onFocusOrVisibility);
      window.removeEventListener('storage', onStorage);
      window.removeEventListener('swr-update', onSwrUpdate);
    };
  }, []);

  const brokerageConfig = siteConfig.brokerage || {};
  const brokerageScope = typeof brokerageConfig.scope === 'string' ? brokerageConfig.scope.trim() : '';
  const brokerageNote = typeof brokerageConfig.note === 'string' ? brokerageConfig.note.trim() : '';
  const minListings = Number(siteConfig.minListingsToShow) || 0;

  const cells = [];

  if (siteConfig.yearsInBusiness) {
    cells.push({
      key: 'experience',
      icon: Award,
      value: siteConfig.yearsInBusiness,
      label: 'Years of experience',
    });
  }

  if (siteConfig.reraVerified === true && siteConfig.rera) {
    cells.push({
      key: 'rera',
      icon: ShieldCheck,
      value: 'MahaRERA',
      label: `Registered agent · ${siteConfig.rera}`,
    });
  }

  if (
    listingsState.ok &&
    typeof listingsState.count === 'number' &&
    listingsState.count >= minListings
  ) {
    cells.push({
      key: 'listings',
      icon: Home,
      value: <AnimatedListingCount target={listingsState.count} hasHydrated={hasHydrated} />,
      label: 'properties listed now',
    });
  }

  if (brokerageConfig.enabled === true && brokerageConfig.headline) {
    cells.push({
      key: 'brokerage',
      icon: Percent,
      value: brokerageConfig.headline,
      label: (
        <>
          <span>
            {brokerageConfig.label}
            {brokerageNote ? '*' : ''}
          </span>
          {brokerageScope && (
            <span className="block text-xs mt-1 text-slate-600 dark:text-text-muted">
              {brokerageScope}
            </span>
          )}
        </>
      ),
    });
  }

  if (cells.length === 0) {
    return null;
  }

  const gridClassMap = {
    1: 'sm:grid-cols-1 max-w-sm mx-auto',
    2: 'sm:grid-cols-2',
    3: 'sm:grid-cols-3',
    4: 'sm:grid-cols-4',
  };

  return (
    <section
      aria-label="Key trust indicators"
      className="relative z-20 mt-8 max-w-[1100px] mx-auto px-4 mb-0 md:-mb-8"
    >
      <Reveal>
        <div className="bg-surface rounded-2xl border border-border shadow-soft dark:shadow-none p-6 sm:p-5 md:p-6 lg:p-7 transition-colors duration-300">
          <div
            className={`grid grid-cols-1 divide-y sm:divide-y-0 sm:divide-x divide-border items-stretch ${
              gridClassMap[cells.length] || gridClassMap[4]
            }`}
          >
            {cells.map((cell, idx) => {
              const Icon = cell.icon;
              const mobileSpacing = `${idx === 0 ? 'pt-0' : 'pt-4'} ${
                idx === cells.length - 1 ? 'pb-0' : 'pb-4'
              } sm:py-1`;

              return (
                <Reveal
                  key={cell.key}
                  delay={100 + idx * 100}
                  className="h-full min-w-0"
                >
                  <div
                    className={`h-full flex flex-row items-center gap-4 text-left sm:flex-col sm:justify-center sm:items-center sm:text-center sm:gap-0 sm:px-2 md:px-3 lg:px-5 min-w-0 ${mobileSpacing}`}
                  >
                    <div className="w-10 h-10 rounded-full bg-pink-light text-[#B81D5B] dark:text-pink flex items-center justify-center shrink-0 sm:mb-3 transition-colors duration-300">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0 flex-1 sm:flex-initial w-full">
                      <div className="text-[28px] lg:text-[30px] leading-tight font-bold font-heading text-text whitespace-nowrap sm:mb-1 transition-colors duration-300">
                        {cell.value}
                      </div>
                      <div className="text-[14px] md:text-[15px] leading-snug text-slate-600 dark:text-text-muted break-words transition-colors duration-300">
                        {cell.label}
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>

          {brokerageConfig.enabled === true && brokerageNote && (
            <p className="mt-4 pt-3 border-t border-border w-full text-center text-xs text-slate-600 dark:text-text-muted">
              *{brokerageNote}
            </p>
          )}
        </div>
      </Reveal>
    </section>
  );
}
