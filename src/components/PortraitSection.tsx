import React from 'react';
import { GlassIcon } from './GlassIcon';
import { PROFILE_DATA } from '../data/portfolioData';

export const PortraitSection: React.FC = () => {
  return (
    <section
      id="portrait"
      className="section-band-s bg-paper-2 border-t border-b border-rule"
    >
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left 5 columns: Section Heading + Grounded Location Specs (single quiet bg-paper-2 band) */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <h2 className="text-ink">Bare metal, cloud, and React</h2>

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

          {/* Right 7 columns: Official Bio */}
          <div className="lg:col-span-7 flex flex-col gap-6 min-w-0">
            <h3 className="text-ink">
              Practical infrastructure engineering meets clean full-stack execution.
            </h3>
            <p className="text-ink-2 leading-relaxed">{PROFILE_DATA.officialBio}</p>
          </div>
        </div>

        {/* Full-width 12-col ruled layer specification matrix (gives section clear structural mass) */}
        <ul className="m-0 mt-14 p-0 list-none border-t border-b border-rule grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-rule">
          <li className="py-8 md:pr-8 flex flex-col gap-3">
            <div className="flex items-center gap-2.5 text-sm text-muted">
              <GlassIcon name="processor" className="w-4 h-4 text-accent" />
              <span>Layer 01, Infrastructure</span>
            </div>
            <p className="text-xl text-ink font-normal">Linux &amp; WinServer AD</p>
            <p className="text-sm text-ink-2">
              DNS, DHCP, Group Policy, Active Directory, and segmented VLAN routing across hybrid labs.
            </p>
          </li>

          <li className="py-8 md:px-8 flex flex-col gap-3">
            <div className="flex items-center gap-2.5 text-sm text-muted">
              <GlassIcon name="security-checked" className="w-4 h-4 text-accent" />
              <span>Layer 02, Cloud &amp; DevOps</span>
            </div>
            <p className="text-xl text-ink font-normal">Docker, K8s &amp; AWS</p>
            <p className="text-sm text-ink-2">
              Container orchestration and continuous observability through Prometheus, Grafana, Zabbix, and Netdata.
            </p>
          </li>

          <li className="py-8 md:pl-8 flex flex-col gap-3">
            <div className="flex items-center gap-2.5 text-sm text-muted">
              <GlassIcon name="code" className="w-4 h-4 text-accent" />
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
