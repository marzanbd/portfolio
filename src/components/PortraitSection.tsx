import React, { useEffect, useRef } from 'react';
import { GlassIcon } from './GlassIcon';
import { PROFILE_DATA } from '../data/portfolioData';

export const PortraitSection: React.FC = () => {
  const frameRef = useRef<HTMLDivElement | null>(null);

  // Progressive blur-to-clear fallback only for browsers without CSS animation-timeline: view()
  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (typeof CSS !== 'undefined' && CSS.supports?.('animation-timeline: view()')) {
      return;
    }

    el.dataset.jsFocus = 'true';
    let rafId = 0;

    const updateFocus = () => {
      rafId = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const centerY = rect.top + rect.height / 2;
      const distNorm = Math.abs(centerY - vh * 0.5) / (vh * 0.52);
      // Clear crisp focus band around viewport center; smoothly blurs further away
      const blurProgress = Math.max(0, Math.min(1, (distNorm - 0.22) / 0.78));
      const blurPx = blurProgress * 20;
      const opacity = 1 - blurProgress * 0.62;
      const scale = 1 - blurProgress * 0.04;
      el.style.setProperty('--portrait-blur', `${blurPx.toFixed(2)}px`);
      el.style.setProperty('--portrait-opacity', opacity.toFixed(3));
      el.style.setProperty('--portrait-scale', scale.toFixed(4));
    };

    const schedule = () => {
      if (!rafId) rafId = requestAnimationFrame(updateFocus);
    };

    updateFocus();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      delete el.dataset.jsFocus;
    };
  }, []);

  return (
    <section
      id="portrait"
      className="section-band bg-paper-2 border-t border-b border-rule"
    >
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left 5 columns: Portrait revealed below the fold, sharpening from blur as scroll focuses on it */}
          <figure className="md:col-span-5 m-0 flex flex-col gap-3 v-portrait-figure">
            <div
              ref={frameRef}
              className="v-portrait-slot v-portrait-focus ticks"
              data-slot="portrait"
              data-alt="Portrait of Md Abdullah Al Marzan"
            >
              <img
                src={PROFILE_DATA.portraitUrl}
                alt="Md Abdullah Al Marzan"
                width={1024}
                height={1024}
              />
            </div>
            <figcaption className="flex items-center justify-between gap-4 text-sm text-muted">
              <span>Khulna, Bangladesh</span>
              <span className="num">
                22.65<span className="u">° N</span>, 89.78<span className="u">° E</span>
              </span>
            </figcaption>
          </figure>

          {/* Right 7 columns: Section Heading, Official Bio & Grounded Location Specs */}
          <div className="md:col-span-7 flex flex-col gap-6 lg:gap-7 min-w-0">
            <h2 className="text-ink">Bare metal, cloud, and React</h2>

            <div className="space-y-4">
              <h3 className="text-ink">
                Practical infrastructure engineering meets clean full-stack execution.
              </h3>
              <p className="text-ink-2 leading-relaxed">{PROFILE_DATA.officialBio}</p>
            </div>

            <dl className="m-0 divide-y divide-rule border-t border-b border-rule">
              <div className="py-4 flex items-baseline justify-between gap-4">
                <dt className="inline-flex items-center gap-2 text-sm text-muted">
                  <GlassIcon name="compass" className="w-4 h-4 text-accent" />
                  <span>Base</span>
                </dt>
                <dd className="m-0 text-sm text-ink font-normal">
                  Bagerhat 9320, Khulna
                </dd>
              </div>
              <div className="py-4 flex items-baseline justify-between gap-4">
                <dt className="text-sm text-muted">Observability</dt>
                <dd className="m-0 text-sm text-ink font-normal">
                  Prometheus, Grafana, Zabbix
                </dd>
              </div>
              <div className="py-4 flex items-baseline justify-between gap-4">
                <dt className="text-sm text-muted">Focus</dt>
                <dd className="m-0 text-sm text-ink font-normal">
                  Infrastructure, Cloud DevOps, Full-Stack
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Full-width 12-col ruled layer specification matrix */}
        <ul className="m-0 mt-12 lg:mt-14 p-0 list-none border-t border-b border-rule grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-rule">
          <li className="py-6 md:py-7 md:pr-5 lg:py-8 lg:pr-8 flex flex-col gap-3">
            <div className="flex items-center gap-2.5 text-sm text-muted">
              <GlassIcon name="processor" className="w-4 h-4 text-accent shrink-0" />
              <span>Layer 01, Infrastructure</span>
            </div>
            <p className="text-xl text-ink font-normal">Linux &amp; WinServer AD</p>
            <p className="text-sm text-ink-2">
              DNS, DHCP, Group Policy, Active Directory, and segmented VLAN routing across hybrid labs.
            </p>
          </li>

          <li className="py-6 md:py-7 md:px-5 lg:py-8 lg:px-8 flex flex-col gap-3">
            <div className="flex items-center gap-2.5 text-sm text-muted">
              <GlassIcon name="security-checked" className="w-4 h-4 text-accent shrink-0" />
              <span>Layer 02, Cloud &amp; DevOps</span>
            </div>
            <p className="text-xl text-ink font-normal">Docker, K8s &amp; AWS</p>
            <p className="text-sm text-ink-2">
              Container orchestration and continuous observability through Prometheus, Grafana, Zabbix, and Netdata.
            </p>
          </li>

          <li className="py-6 md:py-7 md:pl-5 lg:py-8 lg:pl-8 flex flex-col gap-3">
            <div className="flex items-center gap-2.5 text-sm text-muted">
              <GlassIcon name="code" className="w-4 h-4 text-accent shrink-0" />
              <span>Layer 03, Application Code</span>
            </div>
            <p className="text-xl text-ink font-normal">Node.js, TS &amp; React</p>
            <p className="text-sm text-ink-2">
              Type-safe frontend systems, modular Express REST APIs, Firebase authentication, and real-time data flows.
            </p>
          </li>
        </ul>
      </div>
    </section>
  );
};
