import React from 'react';
import { DiagramType } from '../types';

interface ArchitectureDiagramProps {
  type: DiagramType;
}

const DIAGRAM_LABELS: Record<DiagramType, string> = {
  'multi-os-lab': 'Enterprise Multi-OS Server and Network Lab architecture diagram',
  'telemetry-stack': 'Containerized Infrastructure and Telemetry Stack architecture diagram',
  'pran-sanctuary': 'Pran Sanctuary Web Platform and Auth Engine architecture diagram',
  'ma-trading': 'MA Trading Core API Service architecture diagram',
};

const DIAGRAM_TITLES: Record<DiagramType, string> = {
  'multi-os-lab': 'Multi-OS VLAN and Active Directory topology',
  'telemetry-stack': 'Container telemetry and alerting pipeline',
  'pran-sanctuary': 'Full-stack authentication and real-time sync flow',
  'ma-trading': 'Modular REST order and market-data pipeline',
};

export const ArchitectureDiagram: React.FC<ArchitectureDiagramProps> = ({ type }) => {
  return (
    <div className="relative w-full flex flex-col justify-between gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-rule text-sm">
        <span className="text-ink-2 font-normal">{DIAGRAM_TITLES[type]}</span>
        <span className="num text-muted">Packet loss 0.00%</span>
      </div>

      <div className="w-full aspect-[16/7] min-h-[200px] flex items-center justify-center">
        {type === 'multi-os-lab' && (
          <svg
            viewBox="0 0 640 230"
            role="img"
            aria-label={DIAGRAM_LABELS[type]}
            className="w-full h-full"
          >
            <defs>
              <marker
                id="arrow-white-1"
                viewBox="0 0 10 10"
                refX="7"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--color-muted)" />
              </marker>
            </defs>

            <path
              d="M 164 115 L 228 58"
              stroke="var(--color-rule-2)"
              strokeWidth="1.25"
              fill="none"
              markerEnd="url(#arrow-white-1)"
            />
            <path
              d="M 164 115 L 228 172"
              stroke="var(--color-rule-2)"
              strokeWidth="1.25"
              fill="none"
              markerEnd="url(#arrow-white-1)"
            />
            <path
              d="M 412 58 L 474 115"
              stroke="var(--color-rule-2)"
              strokeWidth="1.25"
              fill="none"
              markerEnd="url(#arrow-white-1)"
            />
            <path
              d="M 412 172 L 474 115"
              stroke="var(--color-rule-2)"
              strokeWidth="1.25"
              fill="none"
              markerEnd="url(#arrow-white-1)"
            />

            <path
              d="M 164 115 L 228 58 L 412 58 L 474 115"
              stroke="var(--color-accent)"
              strokeWidth="1.6"
              fill="none"
              className="animate-data-flow"
            />
            <path
              d="M 164 115 L 228 172 L 412 172 L 474 115"
              stroke="var(--color-ink-2)"
              strokeWidth="1.3"
              fill="none"
              className="animate-data-flow-slow"
            />

            <g transform="translate(14, 78)">
              <rect
                width="150"
                height="74"
                rx="4"
                fill="var(--color-paper-2)"
                stroke="var(--color-rule-2)"
                strokeWidth="1"
              />
              <text x="14" y="24" fill="var(--color-muted)" fontSize="11" fontFamily="var(--font-body)">
                Gateway
              </text>
              <text x="14" y="45" fill="var(--color-ink)" fontSize="13.5" fontWeight="400" fontFamily="var(--font-body)">
                Cisco router
              </text>
              <text x="14" y="62" fill="var(--color-ink-2)" fontSize="11" fontFamily="var(--font-body)">
                VLAN and ACL firewall
              </text>
              <circle cx="150" cy="37" r="3" fill="var(--color-accent)" />
            </g>

            <g transform="translate(228, 22)">
              <rect
                width="184"
                height="72"
                rx="4"
                fill="var(--color-paper-2)"
                stroke="var(--color-rule-2)"
                strokeWidth="1"
              />
              <text x="14" y="23" fill="var(--color-muted)" fontSize="11" fontFamily="var(--font-body)">
                VLAN 10, POSIX
              </text>
              <text x="14" y="44" fill="var(--color-ink)" fontSize="13.5" fontWeight="400" fontFamily="var(--font-body)">
                Linux server
              </text>
              <text x="14" y="61" fill="var(--color-ink-2)" fontSize="11" fontFamily="var(--font-body)">
                SSH, systemd, cron
              </text>
              <circle cx="0" cy="36" r="3" fill="var(--color-ink-2)" />
              <circle cx="184" cy="36" r="3" fill="var(--color-accent)" />
            </g>

            <g transform="translate(228, 136)">
              <rect
                width="184"
                height="72"
                rx="4"
                fill="var(--color-paper-2)"
                stroke="var(--color-rule-2)"
                strokeWidth="1"
              />
              <text x="14" y="23" fill="var(--color-muted)" fontSize="11" fontFamily="var(--font-body)">
                VLAN 20, Active Directory
              </text>
              <text x="14" y="44" fill="var(--color-ink)" fontSize="13.5" fontWeight="400" fontFamily="var(--font-body)">
                Windows Server AD
              </text>
              <text x="14" y="61" fill="var(--color-ink-2)" fontSize="11" fontFamily="var(--font-body)">
                DNS, DHCP, Group Policy
              </text>
              <circle cx="0" cy="36" r="3" fill="var(--color-ink-2)" />
              <circle cx="184" cy="36" r="3" fill="var(--color-ink-2)" />
            </g>

            <g transform="translate(474, 78)">
              <rect
                width="152"
                height="74"
                rx="4"
                fill="var(--color-paper-2)"
                stroke="var(--color-rule-2)"
                strokeWidth="1"
              />
              <text x="14" y="24" fill="var(--color-muted)" fontSize="11" fontFamily="var(--font-body)">
                Virtualization
              </text>
              <text x="14" y="45" fill="var(--color-ink)" fontSize="13.5" fontWeight="400" fontFamily="var(--font-body)">
                VirtualBox lab
              </text>
              <text x="14" y="62" fill="var(--color-ink-2)" fontSize="11" fontFamily="var(--font-body)">
                Multi-node client cluster
              </text>
              <circle cx="0" cy="37" r="3" fill="var(--color-accent)" />
            </g>
          </svg>
        )}

        {type === 'telemetry-stack' && (
          <svg
            viewBox="0 0 640 230"
            role="img"
            aria-label={DIAGRAM_LABELS[type]}
            className="w-full h-full"
          >
            <defs>
              <marker
                id="arrow-white-2"
                viewBox="0 0 10 10"
                refX="7"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--color-muted)" />
              </marker>
            </defs>

            <path
              d="M 164 115 L 228 115"
              stroke="var(--color-rule-2)"
              strokeWidth="1.25"
              fill="none"
              markerEnd="url(#arrow-white-2)"
            />
            <path
              d="M 404 98 L 466 58"
              stroke="var(--color-rule-2)"
              strokeWidth="1.25"
              fill="none"
              markerEnd="url(#arrow-white-2)"
            />
            <path
              d="M 404 132 L 466 172"
              stroke="var(--color-rule-2)"
              strokeWidth="1.25"
              fill="none"
              markerEnd="url(#arrow-white-2)"
            />

            <path
              d="M 164 115 L 228 115 L 404 98 L 466 58"
              stroke="var(--color-accent)"
              strokeWidth="1.6"
              fill="none"
              className="animate-data-flow"
            />
            <path
              d="M 228 115 L 404 132 L 466 172"
              stroke="var(--color-ink-2)"
              strokeWidth="1.3"
              fill="none"
              className="animate-data-flow-slow"
            />

            <g transform="translate(14, 75)">
              <rect
                width="150"
                height="80"
                rx="4"
                fill="var(--color-paper-2)"
                stroke="var(--color-rule-2)"
                strokeWidth="1"
              />
              <text x="14" y="25" fill="var(--color-muted)" fontSize="11" fontFamily="var(--font-body)">
                Compute hosts
              </text>
              <text x="14" y="48" fill="var(--color-ink)" fontSize="13.5" fontWeight="400" fontFamily="var(--font-body)">
                AWS and Docker
              </text>
              <text x="14" y="66" fill="var(--color-ink-2)" fontSize="11" fontFamily="var(--font-body)">
                Container nodes
              </text>
              <circle cx="150" cy="40" r="3" fill="var(--color-accent)" />
            </g>

            <g transform="translate(228, 70)">
              <rect
                width="176"
                height="90"
                rx="4"
                fill="var(--color-paper-2)"
                stroke="var(--color-rule-2)"
                strokeWidth="1"
              />
              <text x="14" y="25" fill="var(--color-muted)" fontSize="11" fontFamily="var(--font-body)">
                Time-series scraper
              </text>
              <text x="14" y="48" fill="var(--color-ink)" fontSize="13.5" fontWeight="400" fontFamily="var(--font-body)">
                Prometheus
              </text>
              <text x="14" y="66" fill="var(--color-ink-2)" fontSize="11" fontFamily="var(--font-body)">
                Netdata exporter stream
              </text>
              <circle cx="0" cy="45" r="3" fill="var(--color-accent)" />
              <circle cx="176" cy="28" r="3" fill="var(--color-accent)" />
              <circle cx="176" cy="62" r="3" fill="var(--color-ink-2)" />
            </g>

            <g transform="translate(466, 20)">
              <rect
                width="160"
                height="76"
                rx="4"
                fill="var(--color-paper-2)"
                stroke="var(--color-rule-2)"
                strokeWidth="1"
              />
              <text x="14" y="23" fill="var(--color-muted)" fontSize="11" fontFamily="var(--font-body)">
                Dashboards
              </text>
              <text x="14" y="42" fill="var(--color-ink)" fontSize="13.5" fontWeight="400" fontFamily="var(--font-body)">
                Grafana UI
              </text>
              <path
                d="M 16 62 Q 34 48, 52 58 T 90 54 T 124 62 T 144 50"
                fill="none"
                stroke="var(--color-accent)"
                strokeWidth="1.5"
              />
              <circle cx="0" cy="38" r="3" fill="var(--color-accent)" />
            </g>

            <g transform="translate(466, 134)">
              <rect
                width="160"
                height="74"
                rx="4"
                fill="var(--color-paper-2)"
                stroke="var(--color-rule-2)"
                strokeWidth="1"
              />
              <text x="14" y="24" fill="var(--color-muted)" fontSize="11" fontFamily="var(--font-body)">
                Alerting
              </text>
              <text x="14" y="45" fill="var(--color-ink)" fontSize="13.5" fontWeight="400" fontFamily="var(--font-body)">
                Zabbix engine
              </text>
              <text x="14" y="62" fill="var(--color-ink-2)" fontSize="11" fontFamily="var(--font-body)">
                Threshold triggers
              </text>
              <circle cx="0" cy="38" r="3" fill="var(--color-ink-2)" />
            </g>
          </svg>
        )}

        {type === 'pran-sanctuary' && (
          <svg
            viewBox="0 0 640 230"
            role="img"
            aria-label={DIAGRAM_LABELS[type]}
            className="w-full h-full"
          >
            <defs>
              <marker
                id="arrow-white-3"
                viewBox="0 0 10 10"
                refX="7"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--color-muted)" />
              </marker>
            </defs>

            <path
              d="M 150 106 L 182 106"
              stroke="var(--color-rule-2)"
              strokeWidth="1.25"
              markerEnd="url(#arrow-white-3)"
            />
            <path
              d="M 322 106 L 354 106"
              stroke="var(--color-rule-2)"
              strokeWidth="1.25"
              markerEnd="url(#arrow-white-3)"
            />
            <path
              d="M 484 106 L 516 106"
              stroke="var(--color-rule-2)"
              strokeWidth="1.25"
              markerEnd="url(#arrow-white-3)"
            />

            <path
              d="M 150 106 L 516 106"
              stroke="var(--color-accent)"
              strokeWidth="1.6"
              fill="none"
              className="animate-data-flow"
            />
            <path
              d="M 572 146 Q 320 206, 82 146"
              stroke="var(--color-rule-2)"
              strokeWidth="1.2"
              strokeDasharray="5 6"
              fill="none"
            />
            <text x="320" y="196" textAnchor="middle" fill="var(--color-muted)" fontSize="11" fontFamily="var(--font-body)">
              Real-time state sync back to client
            </text>

            <g transform="translate(14, 68)">
              <rect width="136" height="76" rx="4" fill="var(--color-paper-2)" stroke="var(--color-rule-2)" />
              <text x="12" y="24" fill="var(--color-muted)" fontSize="11" fontFamily="var(--font-body)">
                Frontend
              </text>
              <text x="12" y="46" fill="var(--color-ink)" fontSize="13.5" fontWeight="400" fontFamily="var(--font-body)">
                React and TS
              </text>
              <text x="12" y="63" fill="var(--color-ink-2)" fontSize="11" fontFamily="var(--font-body)">
                Route guards
              </text>
              <circle cx="136" cy="38" r="3" fill="var(--color-accent)" />
            </g>

            <g transform="translate(182, 68)">
              <rect width="140" height="76" rx="4" fill="var(--color-paper-2)" stroke="var(--color-rule-2)" />
              <text x="12" y="24" fill="var(--color-muted)" fontSize="11" fontFamily="var(--font-body)">
                Identity
              </text>
              <text x="12" y="46" fill="var(--color-ink)" fontSize="13.5" fontWeight="400" fontFamily="var(--font-body)">
                Firebase Auth
              </text>
              <text x="12" y="63" fill="var(--color-ink-2)" fontSize="11" fontFamily="var(--font-body)">
                JWT and RBAC
              </text>
              <circle cx="0" cy="38" r="3" fill="var(--color-accent)" />
              <circle cx="140" cy="38" r="3" fill="var(--color-accent)" />
            </g>

            <g transform="translate(354, 68)">
              <rect width="130" height="76" rx="4" fill="var(--color-paper-2)" stroke="var(--color-rule-2)" />
              <text x="12" y="24" fill="var(--color-muted)" fontSize="11" fontFamily="var(--font-body)">
                Backend
              </text>
              <text x="12" y="46" fill="var(--color-ink)" fontSize="13.5" fontWeight="400" fontFamily="var(--font-body)">
                Node.js API
              </text>
              <text x="12" y="63" fill="var(--color-ink-2)" fontSize="11" fontFamily="var(--font-body)">
                Controllers
              </text>
              <circle cx="0" cy="38" r="3" fill="var(--color-accent)" />
              <circle cx="130" cy="38" r="3" fill="var(--color-accent)" />
            </g>

            <g transform="translate(516, 68)">
              <rect width="110" height="76" rx="4" fill="var(--color-paper-2)" stroke="var(--color-rule-2)" />
              <text x="12" y="24" fill="var(--color-muted)" fontSize="11" fontFamily="var(--font-body)">
                Data layer
              </text>
              <text x="12" y="46" fill="var(--color-ink)" fontSize="13.5" fontWeight="400" fontFamily="var(--font-body)">
                Firestore
              </text>
              <text x="12" y="63" fill="var(--color-ink-2)" fontSize="11" fontFamily="var(--font-body)">
                Live sync
              </text>
              <circle cx="0" cy="38" r="3" fill="var(--color-accent)" />
            </g>
          </svg>
        )}

        {type === 'ma-trading' && (
          <svg
            viewBox="0 0 640 230"
            role="img"
            aria-label={DIAGRAM_LABELS[type]}
            className="w-full h-full"
          >
            <defs>
              <marker
                id="arrow-white-4"
                viewBox="0 0 10 10"
                refX="7"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--color-muted)" />
              </marker>
            </defs>

            <path
              d="M 164 56 L 228 100"
              stroke="var(--color-rule-2)"
              strokeWidth="1.25"
              fill="none"
              markerEnd="url(#arrow-white-4)"
            />
            <path
              d="M 164 174 L 228 130"
              stroke="var(--color-rule-2)"
              strokeWidth="1.25"
              fill="none"
              markerEnd="url(#arrow-white-4)"
            />
            <path
              d="M 412 115 L 474 115"
              stroke="var(--color-rule-2)"
              strokeWidth="1.25"
              fill="none"
              markerEnd="url(#arrow-white-4)"
            />

            <path
              d="M 164 56 L 228 100 L 412 115 L 474 115"
              stroke="var(--color-accent)"
              strokeWidth="1.6"
              fill="none"
              className="animate-data-flow"
            />
            <path
              d="M 164 174 L 228 130 L 412 115"
              stroke="var(--color-ink-2)"
              strokeWidth="1.3"
              fill="none"
              className="animate-data-flow-slow"
            />

            <g transform="translate(14, 20)">
              <rect width="150" height="72" rx="4" fill="var(--color-paper-2)" stroke="var(--color-rule-2)" />
              <text x="14" y="23" fill="var(--color-muted)" fontSize="11" fontFamily="var(--font-body)">
                Client ingress
              </text>
              <text x="14" y="44" fill="var(--color-ink)" fontSize="13.5" fontWeight="400" fontFamily="var(--font-body)">
                Order client
              </text>
              <text x="14" y="61" fill="var(--color-ink-2)" fontSize="11" fontFamily="var(--font-body)">
                REST payloads
              </text>
              <circle cx="150" cy="36" r="3" fill="var(--color-accent)" />
            </g>

            <g transform="translate(14, 138)">
              <rect width="150" height="72" rx="4" fill="var(--color-paper-2)" stroke="var(--color-rule-2)" />
              <text x="14" y="23" fill="var(--color-muted)" fontSize="11" fontFamily="var(--font-body)">
                Market ingress
              </text>
              <text x="14" y="44" fill="var(--color-ink)" fontSize="13.5" fontWeight="400" fontFamily="var(--font-body)">
                Market feed
              </text>
              <text x="14" y="61" fill="var(--color-ink-2)" fontSize="11" fontFamily="var(--font-body)">
                Tick stream
              </text>
              <circle cx="150" cy="36" r="3" fill="var(--color-ink-2)" />
            </g>

            <g transform="translate(228, 70)">
              <rect width="184" height="90" rx="4" fill="var(--color-paper-2)" stroke="var(--color-rule-2)" />
              <text x="14" y="25" fill="var(--color-muted)" fontSize="11" fontFamily="var(--font-body)">
                Router engine
              </text>
              <text x="14" y="48" fill="var(--color-ink)" fontSize="13.5" fontWeight="400" fontFamily="var(--font-body)">
                Node.js and Express
              </text>
              <text x="14" y="68" fill="var(--color-ink-2)" fontSize="11" fontFamily="var(--font-body)">
                Schema validation and pooling
              </text>
              <circle cx="0" cy="30" r="3" fill="var(--color-accent)" />
              <circle cx="0" cy="60" r="3" fill="var(--color-ink-2)" />
              <circle cx="184" cy="45" r="3" fill="var(--color-accent)" />
            </g>

            <g transform="translate(474, 78)">
              <rect width="152" height="74" rx="4" fill="var(--color-paper-2)" stroke="var(--color-rule-2)" />
              <text x="14" y="24" fill="var(--color-muted)" fontSize="11" fontFamily="var(--font-body)">
                Persistence
              </text>
              <text x="14" y="45" fill="var(--color-ink)" fontSize="13.5" fontWeight="400" fontFamily="var(--font-body)">
                Data engine
              </text>
              <text x="14" y="62" fill="var(--color-ink-2)" fontSize="11" fontFamily="var(--font-body)">
                State and ledger sync
              </text>
              <circle cx="0" cy="37" r="3" fill="var(--color-accent)" />
            </g>
          </svg>
        )}
      </div>
    </div>
  );
};
