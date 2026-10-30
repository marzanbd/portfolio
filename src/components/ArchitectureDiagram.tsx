import React from 'react';
import { DiagramType } from '../types';

interface ArchitectureDiagramProps {
  type: DiagramType;
}

export const ArchitectureDiagram: React.FC<ArchitectureDiagramProps> = ({ type }) => {
  return (
    <div className="relative w-full h-56 sm:h-60 rounded-md bg-[#060609] border border-white/[0.09] group-hover:border-white/[0.24] overflow-hidden p-3 flex flex-col justify-between transition-colors duration-500">
      {/* Subtle Blueprint Grid Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundSize: '20px 20px',
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)',
        }}
      />

      {/* Top Blueprint Header Bar */}
      <div className="relative z-10 flex items-center justify-between text-[9px] font-mono text-[#71717A] border-b border-white/[0.07] pb-1.5">
        <span className="uppercase tracking-[0.2em] text-[#A1A1AA]">
          TOPOLOGY // {type.toUpperCase()}
        </span>
        <span className="inline-flex items-center gap-1.5 text-white/90 tracking-widest">
          <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
          TELEMETRY: LIVE
        </span>
      </div>

      {/* SVG Directed Monochrome Architecture Diagrams */}
      <div className="relative z-10 w-full flex-1 flex items-center justify-center my-1">
        {type === 'multi-os-lab' && (
          <svg viewBox="0 0 500 165" className="w-full h-full">
            <defs>
              <marker
                id="arrow-white-1"
                viewBox="0 0 10 10"
                refX="7"
                refY="5"
                markerWidth="5"
                markerHeight="5"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="rgba(255,255,255,0.7)" />
              </marker>
            </defs>

            {/* Base Connection Lines */}
            <path
              d="M 124 82 L 178 41"
              stroke="rgba(255,255,255,0.2)"
              strokeWidth="1.1"
              fill="none"
              markerEnd="url(#arrow-white-1)"
            />
            <path
              d="M 124 82 L 178 123"
              stroke="rgba(255,255,255,0.2)"
              strokeWidth="1.1"
              fill="none"
              markerEnd="url(#arrow-white-1)"
            />
            <path
              d="M 320 41 L 370 82"
              stroke="rgba(255,255,255,0.2)"
              strokeWidth="1.1"
              fill="none"
              markerEnd="url(#arrow-white-1)"
            />
            <path
              d="M 320 123 L 370 82"
              stroke="rgba(255,255,255,0.2)"
              strokeWidth="1.1"
              fill="none"
              markerEnd="url(#arrow-white-1)"
            />

            {/* Animated Directed Data Flow Pulses */}
            <path
              d="M 124 82 L 178 41 L 320 41 L 370 82"
              stroke="#FFFFFF"
              strokeWidth="1.4"
              fill="none"
              className="animate-data-flow"
            />
            <path
              d="M 124 82 L 178 123 L 320 123 L 370 82"
              stroke="#A1A1AA"
              strokeWidth="1.3"
              fill="none"
              className="animate-data-flow-slow"
            />

            {/* Node 1: Cisco VLAN Router */}
            <g transform="translate(12, 54)">
              <rect
                width="112"
                height="56"
                rx="3"
                fill="#09090D"
                stroke="rgba(255,255,255,0.32)"
                strokeWidth="1"
              />
              <line x1="0" y1="12" x2="112" y2="12" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
              <text x="8" y="9" fill="#71717A" fontSize="6.5" fontFamily="JetBrains Mono">
                NODE_01 // GW
              </text>
              <text x="56" y="29" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontFamily="JetBrains Mono">
                CISCO ROUTER
              </text>
              <text x="56" y="43" textAnchor="middle" fill="#A1A1AA" fontSize="7.5" fontFamily="JetBrains Mono">
                VLAN / ACL FW
              </text>
              <circle cx="112" cy="28" r="2.2" fill="#FFFFFF" />
            </g>

            {/* Node 2A: Linux Server */}
            <g transform="translate(178, 14)">
              <rect
                width="142"
                height="54"
                rx="3"
                fill="#09090D"
                stroke="rgba(255,255,255,0.26)"
                strokeWidth="1"
              />
              <line x1="0" y1="12" x2="142" y2="12" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
              <text x="8" y="9" fill="#71717A" fontSize="6.5" fontFamily="JetBrains Mono">
                VLAN_10 // POSIX
              </text>
              <text x="71" y="28" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontFamily="JetBrains Mono">
                LINUX SERVER
              </text>
              <text x="71" y="42" textAnchor="middle" fill="#A1A1AA" fontSize="7.5" fontFamily="JetBrains Mono">
                SSH • SYSTEMD • CRON
              </text>
              <circle cx="0" cy="27" r="2.2" fill="#FFFFFF" />
              <circle cx="142" cy="27" r="2.2" fill="#FFFFFF" />
            </g>

            {/* Node 2B: Windows Server AD */}
            <g transform="translate(178, 96)">
              <rect
                width="142"
                height="54"
                rx="3"
                fill="#09090D"
                stroke="rgba(255,255,255,0.26)"
                strokeWidth="1"
              />
              <line x1="0" y1="12" x2="142" y2="12" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
              <text x="8" y="9" fill="#71717A" fontSize="6.5" fontFamily="JetBrains Mono">
                VLAN_20 // AD_DC
              </text>
              <text x="71" y="28" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontFamily="JetBrains Mono">
                WIN SERVER AD
              </text>
              <text x="71" y="42" textAnchor="middle" fill="#A1A1AA" fontSize="7.5" fontFamily="JetBrains Mono">
                DNS • DHCP • GPO
              </text>
              <circle cx="0" cy="27" r="2.2" fill="#A1A1AA" />
              <circle cx="142" cy="27" r="2.2" fill="#A1A1AA" />
            </g>

            {/* Node 3: VirtualBox Multi-Node Sandbox */}
            <g transform="translate(370, 54)">
              <rect
                width="118"
                height="56"
                rx="3"
                fill="#09090D"
                stroke="rgba(255,255,255,0.36)"
                strokeWidth="1"
              />
              <line x1="0" y1="12" x2="118" y2="12" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
              <text x="8" y="9" fill="#71717A" fontSize="6.5" fontFamily="JetBrains Mono">
                NODE_04 // VBOX
              </text>
              <text x="59" y="29" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontFamily="JetBrains Mono">
                VIRTUALBOX LAB
              </text>
              <text x="59" y="43" textAnchor="middle" fill="#A1A1AA" fontSize="7.5" fontFamily="JetBrains Mono">
                CLIENT CLUSTER
              </text>
              <circle cx="0" cy="28" r="2.2" fill="#FFFFFF" />
            </g>
          </svg>
        )}

        {type === 'telemetry-stack' && (
          <svg viewBox="0 0 500 165" className="w-full h-full">
            <defs>
              <marker
                id="arrow-white-2"
                viewBox="0 0 10 10"
                refX="7"
                refY="5"
                markerWidth="5"
                markerHeight="5"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="rgba(255,255,255,0.7)" />
              </marker>
            </defs>

            {/* Directed Connections */}
            <path
              d="M 130 82 L 184 82"
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="1.1"
              fill="none"
              markerEnd="url(#arrow-white-2)"
            />
            <path
              d="M 316 68 L 364 42"
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="1.1"
              fill="none"
              markerEnd="url(#arrow-white-2)"
            />
            <path
              d="M 316 96 L 364 122"
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="1.1"
              fill="none"
              markerEnd="url(#arrow-white-2)"
            />

            {/* Animated Telemetry Stream */}
            <path
              d="M 130 82 L 184 82 L 316 68 L 364 42"
              stroke="#FFFFFF"
              strokeWidth="1.4"
              fill="none"
              className="animate-data-flow"
            />
            <path
              d="M 184 82 L 316 96 L 364 122"
              stroke="#A1A1AA"
              strokeWidth="1.3"
              fill="none"
              className="animate-data-flow-slow"
            />

            {/* Node 1: AWS & Docker Nodes */}
            <g transform="translate(12, 50)">
              <rect
                width="118"
                height="64"
                rx="3"
                fill="#09090D"
                stroke="rgba(255,255,255,0.3)"
              />
              <line x1="0" y1="12" x2="118" y2="12" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
              <text x="8" y="9" fill="#71717A" fontSize="6.5" fontFamily="JetBrains Mono">
                HOST // EC2_DOCKER
              </text>
              <text x="59" y="32" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontFamily="JetBrains Mono">
                AWS / DOCKER
              </text>
              <text x="59" y="47" textAnchor="middle" fill="#A1A1AA" fontSize="7.5" fontFamily="JetBrains Mono">
                CONTAINER NODES
              </text>
              <circle cx="118" cy="32" r="2.2" fill="#FFFFFF" />
            </g>

            {/* Node 2: Prometheus & Netdata Collector */}
            <g transform="translate(184, 48)">
              <rect
                width="132"
                height="68"
                rx="3"
                fill="#09090D"
                stroke="rgba(255,255,255,0.36)"
              />
              <line x1="0" y1="12" x2="132" y2="12" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
              <text x="8" y="9" fill="#71717A" fontSize="6.5" fontFamily="JetBrains Mono">
                TSDB // SCRAPER_15S
              </text>
              <text x="66" y="31" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontFamily="JetBrains Mono">
                PROMETHEUS
              </text>
              <text x="66" y="45" textAnchor="middle" fill="#A1A1AA" fontSize="7.5" fontFamily="JetBrains Mono">
                + NETDATA AGENT
              </text>
              <text x="66" y="58" textAnchor="middle" fill="#71717A" fontSize="7" fontFamily="JetBrains Mono">
                METRICS STREAM
              </text>
              <circle cx="0" cy="34" r="2.2" fill="#FFFFFF" />
              <circle cx="132" cy="20" r="2.2" fill="#FFFFFF" />
              <circle cx="132" cy="48" r="2.2" fill="#A1A1AA" />
            </g>

            {/* Node 3A: Grafana Telemetry Wave */}
            <g transform="translate(364, 14)">
              <rect
                width="124"
                height="56"
                rx="3"
                fill="#09090D"
                stroke="rgba(255,255,255,0.3)"
              />
              <line x1="0" y1="12" x2="124" y2="12" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
              <text x="8" y="9" fill="#71717A" fontSize="6.5" fontFamily="JetBrains Mono">
                UI // GRAFANA_HUD
              </text>
              <text x="62" y="26" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontFamily="JetBrains Mono">
                GRAFANA UI
              </text>
              <path
                d="M 16 44 Q 28 32, 40 42 T 64 38 T 88 44 T 108 34"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="1.2"
              />
              <circle cx="0" cy="28" r="2.2" fill="#FFFFFF" />
            </g>

            {/* Node 3B: Zabbix Alerting */}
            <g transform="translate(364, 95)">
              <rect
                width="124"
                height="54"
                rx="3"
                fill="#09090D"
                stroke="rgba(255,255,255,0.26)"
              />
              <line x1="0" y1="12" x2="124" y2="12" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
              <text x="8" y="9" fill="#71717A" fontSize="6.5" fontFamily="JetBrains Mono">
                SLA // WATCHDOG
              </text>
              <text x="62" y="28" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontFamily="JetBrains Mono">
                ZABBIX ENGINE
              </text>
              <text x="62" y="42" textAnchor="middle" fill="#A1A1AA" fontSize="7.5" fontFamily="JetBrains Mono">
                INCIDENT TRIGGERS
              </text>
              <circle cx="0" cy="27" r="2.2" fill="#A1A1AA" />
            </g>
          </svg>
        )}

        {type === 'pran-sanctuary' && (
          <svg viewBox="0 0 500 165" className="w-full h-full">
            <defs>
              <marker
                id="arrow-white-3"
                viewBox="0 0 10 10"
                refX="7"
                refY="5"
                markerWidth="5"
                markerHeight="5"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="rgba(255,255,255,0.7)" />
              </marker>
            </defs>

            {/* Sequential Pipeline Links */}
            <path
              d="M 118 82 L 152 82"
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="1.1"
              markerEnd="url(#arrow-white-3)"
            />
            <path
              d="M 262 82 L 296 82"
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="1.1"
              markerEnd="url(#arrow-white-3)"
            />
            <path
              d="M 396 82 L 420 82"
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="1.1"
              markerEnd="url(#arrow-white-3)"
            />

            {/* Animated End-to-End Request/Sync Loop */}
            <path
              d="M 118 82 L 420 82"
              stroke="#FFFFFF"
              strokeWidth="1.4"
              fill="none"
              className="animate-data-flow"
            />
            <path
              d="M 455 112 Q 265 150, 64 112"
              stroke="rgba(255,255,255,0.25)"
              strokeWidth="1.1"
              strokeDasharray="4 6"
              fill="none"
            />

            {/* Stage 1: React + TS Client */}
            <g transform="translate(10, 52)">
              <rect width="108" height="60" rx="3" fill="#09090D" stroke="rgba(255,255,255,0.3)" />
              <line x1="0" y1="12" x2="108" y2="12" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
              <text x="7" y="9" fill="#71717A" fontSize="6.5" fontFamily="JetBrains Mono">
                STAGE_01 // UI
              </text>
              <text x="54" y="30" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontFamily="JetBrains Mono">
                REACT + TS
              </text>
              <text x="54" y="44" textAnchor="middle" fill="#A1A1AA" fontSize="7.5" fontFamily="JetBrains Mono">
                CLIENT SPA
              </text>
              <circle cx="108" cy="30" r="2.2" fill="#FFFFFF" />
            </g>

            {/* Stage 2: Firebase Auth Guard */}
            <g transform="translate(152, 52)">
              <rect width="110" height="60" rx="3" fill="#09090D" stroke="rgba(255,255,255,0.3)" />
              <line x1="0" y1="12" x2="110" y2="12" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
              <text x="7" y="9" fill="#71717A" fontSize="6.5" fontFamily="JetBrains Mono">
                STAGE_02 // IAM
              </text>
              <text x="55" y="30" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontFamily="JetBrains Mono">
                FIREBASE AUTH
              </text>
              <text x="55" y="44" textAnchor="middle" fill="#A1A1AA" fontSize="7.5" fontFamily="JetBrains Mono">
                JWT / SESSION
              </text>
              <circle cx="0" cy="30" r="2.2" fill="#FFFFFF" />
              <circle cx="110" cy="30" r="2.2" fill="#FFFFFF" />
            </g>

            {/* Stage 3: Node.js Runtime */}
            <g transform="translate(296, 52)">
              <rect width="100" height="60" rx="3" fill="#09090D" stroke="rgba(255,255,255,0.3)" />
              <line x1="0" y1="12" x2="100" y2="12" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
              <text x="7" y="9" fill="#71717A" fontSize="6.5" fontFamily="JetBrains Mono">
                STAGE_03 // API
              </text>
              <text x="50" y="30" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontFamily="JetBrains Mono">
                NODE.JS API
              </text>
              <text x="50" y="44" textAnchor="middle" fill="#A1A1AA" fontSize="7.5" fontFamily="JetBrains Mono">
                CONTROLLERS
              </text>
              <circle cx="0" cy="30" r="2.2" fill="#FFFFFF" />
              <circle cx="100" cy="30" r="2.2" fill="#FFFFFF" />
            </g>

            {/* Stage 4: Firestore Real-Time DB */}
            <g transform="translate(420, 52)">
              <rect width="70" height="60" rx="3" fill="#09090D" stroke="rgba(255,255,255,0.4)" />
              <line x1="0" y1="12" x2="70" y2="12" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
              <text x="6" y="9" fill="#71717A" fontSize="6.5" fontFamily="JetBrains Mono">
                DB // SYNC
              </text>
              <text x="35" y="30" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontFamily="JetBrains Mono">
                REALTIME
              </text>
              <text x="35" y="44" textAnchor="middle" fill="#A1A1AA" fontSize="7.5" fontFamily="JetBrains Mono">
                FIRESTORE
              </text>
              <circle cx="0" cy="30" r="2.2" fill="#FFFFFF" />
            </g>
          </svg>
        )}

        {type === 'ma-trading' && (
          <svg viewBox="0 0 500 165" className="w-full h-full">
            <defs>
              <marker
                id="arrow-white-4"
                viewBox="0 0 10 10"
                refX="7"
                refY="5"
                markerWidth="5"
                markerHeight="5"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="rgba(255,255,255,0.7)" />
              </marker>
            </defs>

            {/* API Pipeline Lines */}
            <path
              d="M 118 42 L 177 74"
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="1.1"
              fill="none"
              markerEnd="url(#arrow-white-4)"
            />
            <path
              d="M 118 122 L 177 92"
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="1.1"
              fill="none"
              markerEnd="url(#arrow-white-4)"
            />
            <path
              d="M 315 82 L 368 82"
              stroke="rgba(255,255,255,0.25)"
              strokeWidth="1.2"
              fill="none"
              markerEnd="url(#arrow-white-4)"
            />

            {/* Animated Order Execution Flow */}
            <path
              d="M 118 42 L 177 74 L 315 82 L 368 82"
              stroke="#FFFFFF"
              strokeWidth="1.4"
              fill="none"
              className="animate-data-flow"
            />
            <path
              d="M 118 122 L 177 92 L 315 82"
              stroke="#A1A1AA"
              strokeWidth="1.3"
              fill="none"
              className="animate-data-flow-slow"
            />

            {/* Client Feeds */}
            <g transform="translate(12, 16)">
              <rect width="106" height="50" rx="3" fill="#09090D" stroke="rgba(255,255,255,0.26)" />
              <line x1="0" y1="11" x2="106" y2="11" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
              <text x="6" y="8.5" fill="#71717A" fontSize="6" fontFamily="JetBrains Mono">
                INGRESS_01
              </text>
              <text x="53" y="26" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontFamily="JetBrains Mono">
                ORDER CLIENT
              </text>
              <text x="53" y="39" textAnchor="middle" fill="#A1A1AA" fontSize="7.5" fontFamily="JetBrains Mono">
                REST PAYLOADS
              </text>
              <circle cx="106" cy="26" r="2.2" fill="#FFFFFF" />
            </g>

            <g transform="translate(12, 96)">
              <rect width="106" height="50" rx="3" fill="#09090D" stroke="rgba(255,255,255,0.26)" />
              <line x1="0" y1="11" x2="106" y2="11" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
              <text x="6" y="8.5" fill="#71717A" fontSize="6" fontFamily="JetBrains Mono">
                INGRESS_02
              </text>
              <text x="53" y="26" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontFamily="JetBrains Mono">
                MARKET FEED
              </text>
              <text x="53" y="39" textAnchor="middle" fill="#A1A1AA" fontSize="7.5" fontFamily="JetBrains Mono">
                TICK STREAM
              </text>
              <circle cx="106" cy="26" r="2.2" fill="#A1A1AA" />
            </g>

            {/* Core Engine: Node.js + Express */}
            <g transform="translate(177, 46)">
              <rect width="138" height="72" rx="3" fill="#09090D" stroke="rgba(255,255,255,0.38)" />
              <line x1="0" y1="12" x2="138" y2="12" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
              <text x="8" y="9" fill="#71717A" fontSize="6.5" fontFamily="JetBrains Mono">
                CORE // ROUTER_ENGINE
              </text>
              <text x="69" y="31" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontFamily="JetBrains Mono">
                NODE.JS + EXPRESS
              </text>
              <text x="69" y="45" textAnchor="middle" fill="#A1A1AA" fontSize="7.5" fontFamily="JetBrains Mono">
                TRADING API CORE
              </text>
              <text x="69" y="58" textAnchor="middle" fill="#71717A" fontSize="7" fontFamily="JetBrains Mono">
                SCHEMA VALIDATION
              </text>
              <circle cx="0" cy="28" r="2.2" fill="#FFFFFF" />
              <circle cx="0" cy="46" r="2.2" fill="#A1A1AA" />
              <circle cx="138" cy="36" r="2.2" fill="#FFFFFF" />
            </g>

            {/* State & Persistence */}
            <g transform="translate(368, 52)">
              <rect width="120" height="60" rx="3" fill="#09090D" stroke="rgba(255,255,255,0.32)" />
              <line x1="0" y1="12" x2="120" y2="12" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
              <text x="8" y="9" fill="#71717A" fontSize="6.5" fontFamily="JetBrains Mono">
                STORAGE // LEDGER
              </text>
              <text x="60" y="30" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontFamily="JetBrains Mono">
                DATA ENGINE
              </text>
              <text x="60" y="44" textAnchor="middle" fill="#A1A1AA" fontSize="7.5" fontFamily="JetBrains Mono">
                STATE &amp; LEDGER SYNC
              </text>
              <circle cx="0" cy="30" r="2.2" fill="#FFFFFF" />
            </g>
          </svg>
        )}
      </div>

      {/* Bottom Telemetry Strip */}
      <div className="relative z-10 flex items-center justify-between text-[8.5px] font-mono text-[#52525B] border-t border-white/[0.06] pt-1.5">
        <span>PACKET_LOSS: 0.00%</span>
        <span className="text-[#71717A]">THROUGHPUT: NOMINAL</span>
      </div>
    </div>
  );
};
