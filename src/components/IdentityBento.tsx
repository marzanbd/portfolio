import React from 'react';
import { GlassIcon } from './GlassIcon';
import { IDENTITY_BENTO } from '../data/portfolioData';

export const IdentityBento: React.FC = () => {
  const cleanPeriod = IDENTITY_BENTO.education.period.replace(/[—–]/g, ' to ');

  return (
    <section id="identity" className="section-band-l bg-paper border-t border-rule">
      <div className="container">
        {/* Split Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end mb-14">
          <div className="lg:col-span-6">
            <h2 className="text-ink">Diploma in CST &amp; verified credentials</h2>
          </div>
          <div className="lg:col-span-6">
            <p className="lead text-ink-2">
              Academic systems training at Khulna Polytechnic Institute paired with IBM DevOps and Google IT credentials.
            </p>
          </div>
        </div>

        {/* Asymmetric 7/5 Split: Mindset + Academic Foundation (hairlines only, zero card-in-card) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pt-10 border-t border-rule">
          <div className="lg:col-span-7 flex flex-col justify-between gap-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 text-sm text-muted">
                <GlassIcon name="layers" className="w-4 h-4 text-accent" />
                <span>Engineering mindset</span>
              </div>
              <h3 className="text-ink">{IDENTITY_BENTO.mindset.title}</h3>
              <p className="text-ink-2 leading-relaxed">
                {IDENTITY_BENTO.mindset.description}
              </p>
            </div>

            <dl className="m-0 pt-6 border-t border-rule grid grid-cols-1 sm:grid-cols-3 gap-6">
              {IDENTITY_BENTO.mindset.keyMetrics.map((metric) => (
                <div key={metric.label}>
                  <dt className="text-sm text-muted">{metric.label.toLowerCase()}</dt>
                  <dd className="m-0 mt-1 text-base text-ink font-normal">
                    {metric.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-5 pt-8 border-t border-rule lg:pt-0 lg:border-t-0 lg:pl-10 lg:border-l flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 text-sm text-muted">
                <GlassIcon name="graduation-cap" className="w-4 h-4 text-accent" />
                <span>Academic foundation</span>
              </div>
              <h3 className="text-ink">{IDENTITY_BENTO.education.degree}</h3>
              <p className="text-base text-ink-2 font-normal">
                {IDENTITY_BENTO.education.institution}
              </p>
              <p className="text-sm text-ink-2 leading-relaxed">
                {IDENTITY_BENTO.education.focus}
              </p>
            </div>

            <dl className="m-0 pt-6 border-t border-rule space-y-3 text-sm">
              <div className="flex items-center justify-between gap-4">
                <dt className="inline-flex items-center gap-2 text-muted">
                  <GlassIcon name="calendar" className="w-4 h-4 text-muted" />
                  <span>Period</span>
                </dt>
                <dd className="m-0 num text-ink">
                  {cleanPeriod}, {IDENTITY_BENTO.education.status}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="inline-flex items-center gap-2 text-muted">
                  <GlassIcon name="marker" className="w-4 h-4 text-muted" />
                  <span>Department</span>
                </dt>
                <dd className="m-0 text-ink">Computer Science &amp; Technology</dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Verified Credentials Band (clean two-column hairline rows) */}
        <div className="mt-16 pt-10 border-t border-rule">
          <div className="flex items-center gap-2.5 text-sm text-muted mb-8">
            <GlassIcon name="certificate" className="w-4 h-4 text-accent" />
            <span>Verified industry credentials</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            {IDENTITY_BENTO.certifications.items.map((cert) => (
              <article
                key={cert.title}
                className="ticks p-6 sm:p-8 bg-paper-2 rounded-card flex flex-col justify-between gap-4"
              >
                <div className="flex items-center justify-between gap-4 text-sm">
                  <span className="text-ink font-normal">{cert.issuer}</span>
                  <span className="inline-flex items-center gap-1.5 text-accent">
                    <GlassIcon name="security-checked" className="w-4 h-4 text-accent" />
                    <span>Verified</span>
                  </span>
                </div>

                <div>
                  <h4 className="text-xl font-normal text-ink mb-2">{cert.title}</h4>
                  <p className="text-sm text-ink-2 leading-relaxed">{cert.focus}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
