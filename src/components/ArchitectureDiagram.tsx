import React from 'react';
import { DiagramType } from '../types';

interface ArchitectureDiagramProps {
  type: DiagramType;
}

export const ArchitectureDiagram: React.FC<ArchitectureDiagramProps> = ({ type }) => {
  return (
    <div className="relative w-full h-52 sm:h-56 rounded-xl bg-[#060609] border border-white/[0.08] group-hover:border-white/[0.22] overflow-hidden p-3 transition-colors duration-500">
      {/* Subtle Blueprint Grid Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundSize: '20px 20px',
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)',
        }}
      />

      {/* Top Blueprint Header Bar */}
      <div className="relative z-10 flex items-center justify-between text-[9px] font-mono text-[#52525B] border-b border-white/[0.06] pb-1.5 mb-1">
        <span className="uppercase tracking-widest text-[#A1A1AA]">
          DIRECTED_ARCH // {type.toUpperCase()}
        </span>
        <span className="inline-flex items-center gap-1 text-white/80">
          <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
          LIVE TOPOLOGY
        </span>
      </div>

      {/* SVG Directed Monochrome Architecture Diagrams */}
      <div className="relative z-10 w-full h-[calc(100%-1.5rem)] flex items-center justify-center">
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
                <path d="M 0 1 L 10 5 L 0 9 z" fill="rgba(255,255,255,0.65)" />
              </marker>
            </defs>

            {/* Base Connection Lines */}
            <path
              d="M 125 82 L 175 42"
              stroke="rgba(255,255,255,0.18)"
              strokeWidth="1.2"
              fill="none"
              markerEnd="url(#arrow-white-1)"
            />
            <path
              d="M 125 82 L 175 122"
              stroke="rgba(255,255,255,0.18)"
              strokeWidth="1.2"
              fill="none"
              markerEnd="url(#arrow-white-1)"
            />
            <path
              d="M 320 42 L 368 82"
              stroke="rgba(255,255,255,0.18)"
              strokeWidth="1.2"
              fill="none"
              markerEnd="url(#arrow-white-1)"
            />
            <path
              d="M 320 122 L 368 82"
              stroke="rgba(255,255,255,0.18)"
              strokeWidth="1.2"
              fill="none"
              markerEnd="url(#arrow-white-1)"
            />

            {/* Animated Directed Data Flow Pulses */}
            <path
              d="M 125 82 L 175 42 L 320 42 L 368 82"
              stroke="#FFFFFF"
              strokeWidth="1.4"
              fill="none"
              className="animate-data-flow"
            />
            <path
              d="M 125 82 L 175 122 L 320 122 L 368 82"
              stroke="#A1A1AA"
              strokeWidth="1.4"
              fill="none"
              className="animate-data-flow-slow"
            />

            {/* Node 1: Cisco VLAN Router */}
            <g transform="translate(12, 54)">
              <rect
                width="112"
                height="56"
                rx="6"
                fill="#0B0B0E"
                stroke="rgba(255,255,255,0.28)"
                strokeWidth="1"
              />
              <text x="56" y="23" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontFamily="JetBrains Mono">
                CISCO ROUTER
              </text>
              <text x="56" y="38" textAnchor="middle" fill="#A1A1AA" fontSize="8" fontFamily="JetBrains Mono">
                VLAN / ACL FW
              </text>
            </g>

            {/* Node 2A: Linux Server */}
            <g transform="translate(178, 14)">
              <rect
                width="142"
                height="54"
                rx="6"
                fill="#0B0B0E"
                stroke="rgba(255,255,255,0.22)"
                strokeWidth="1"
              />
              <text x="71" y="22" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontFamily="JetBrains Mono">
                LINUX SERVER
              </text>
              <text x="71" y="37" textAnchor="middle" fill="#A1A1AA" fontSize="8" fontFamily="JetBrains Mono">
                VLAN 10 • SSH / DAEMONS
              </text>
            </g>

            {/* Node 2B: Windows Server AD */}
            <g transform="translate(178, 96)">
              <rect
                width="142"
                height="54"
                rx="6"
                fill="#0B0B0E"
                stroke="rgba(255,255,255,0.22)"
                strokeWidth="1"
              />
              <text x="71" y="22" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontFamily="JetBrains Mono">
                WIN SERVER AD
              </text>
              <text x="71" y="37" textAnchor="middle" fill="#A1A1AA" fontSize="8" fontFamily="JetBrains Mono">
                DNS • DHCP • GPO
              </text>
            </g>

            {/* Node 3: VirtualBox Multi-Node Sandbox */}
            <g transform="translate(370, 54)">
              <rect
                width="118"
                height="56"
                rx="6"
                fill="#0B0B0E"
                stroke="rgba(255,255,255,0.34)"
                strokeWidth="1"
              />
              <text x="59" y="23" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontFamily="JetBrains Mono">
                VIRTUALBOX LAB
              </text>
              <text x="59" y="38" textAnchor="middle" fill="#A1A1AA" fontSize="8" fontFamily="JetBrains Mono">
                CLIENT NODES
              </text>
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
                <path d="M 0 1 L 10 5 L 0 9 z" fill="rgba(255,255,255,0.65)" />
              </marker>
            </defs>

            {/* Directed Connections */}
            <path
              d="M 130 82 L 182 82"
              stroke="rgba(255,255,255,0.2)"
              strokeWidth="1.2"
              fill="none"
              markerEnd="url(#arrow-white-2)"
            />
            <path
              d="M 316 68 L 362 42"
              stroke="rgba(255,255,255,0.2)"
              strokeWidth="1.2"
              fill="none"
              markerEnd="url(#arrow-white-2)"
            />
            <path
              d="M 316 96 L 362 122"
              stroke="rgba(255,255,255,0.2)"
              strokeWidth="1.2"
              fill="none"
              markerEnd="url(#arrow-white-2)"
            />

            {/* Animated Telemetry Stream */}
            <path
              d="M 130 82 L 182 82 L 316 68 L 362 42"
              stroke="#FFFFFF"
              strokeWidth="1.5"
              fill="none"
              className="animate-data-flow"
            />
            <path
              d="M 182 82 L 316 96 L 362 122"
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
                rx="6"
                fill="#0B0B0E"
                stroke="rgba(255,255,255,0.28)"
              />
              <text x="59" y="26" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontFamily="JetBrains Mono">
                AWS / DOCKER
              </text>
              <text x="59" y="42" textAnchor="middle" fill="#A1A1AA" fontSize="8" fontFamily="JetBrains Mono">
                CONTAINER NODES
              </text>
            </g>

            {/* Node 2: Prometheus & Netdata Collector */}
            <g transform="translate(184, 48)">
              <rect
                width="132"
                height="68"
                rx="6"
                fill="#0B0B0E"
                stroke="rgba(255,255,255,0.34)"
              />
              <text x="66" y="26" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontFamily="JetBrains Mono">
                PROMETHEUS
              </text>
              <text x="66" y="41" textAnchor="middle" fill="#A1A1AA" fontSize="8" fontFamily="JetBrains Mono">
                + NETDATA AGENT
              </text>
              <text x="66" y="54" textAnchor="middle" fill="#52525B" fontSize="7.5" fontFamily="JetBrains Mono">
                TSDB SCRAPER (15s)
              </text>
            </g>

            {/* Node 3A: Grafana Telemetry Wave */}
            <g transform="translate(364, 14)">
              <rect
                width="124"
                height="56"
                rx="6"
                fill="#0B0B0E"
                stroke="rgba(255,255,255,0.28)"
              />
              <text x="62" y="20" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontFamily="JetBrains Mono">
                GRAFANA UI
              </text>
              {/* Mini Telemetry Waveform */}
              <path
                d="M 16 40 Q 28 26, 40 38 T 64 34 T 88 40 T 108 30"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="1.2"
              />
            </g>

            {/* Node 3B: Zabbix Alerting */}
            <g transform="translate(364, 95)">
              <rect
                width="124"
                height="54"
                rx="6"
                fill="#0B0B0E"
                stroke="rgba(255,255,255,0.22)"
              />
              <text x="62" y="23" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontFamily="JetBrains Mono">
                ZABBIX ENGINE
              </text>
              <text x="62" y="38" textAnchor="middle" fill="#A1A1AA" fontSize="8" fontFamily="JetBrains Mono">
                SLA & INCIDENT TRIGGERS
              </text>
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
                <path d="M 0 1 L 10 5 L 0 9 z" fill="rgba(255,255,255,0.65)" />
              </marker>
            </defs>

            {/* Sequential Pipeline Links */}
            <path
              d="M 118 82 L 150 82"
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="1.2"
              markerEnd="url(#arrow-white-3)"
            />
            <path
              d="M 262 82 L 294 82"
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="1.2"
              markerEnd="url(#arrow-white-3)"
            />
            <path
              d="M 396 82 L 418 82"
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="1.2"
              markerEnd="url(#arrow-white-3)"
            />

            {/* Animated End-to-End Request/Sync Loop */}
            <path
              d="M 118 82 L 418 82"
              stroke="#FFFFFF"
              strokeWidth="1.5"
              fill="none"
              className="animate-data-flow"
            />
            <path
              d="M 445 112 Q 265 152, 65 112"
              stroke="rgba(255,255,255,0.25)"
              strokeWidth="1.1"
              strokeDasharray="4 6"
              fill="none"
            />

            {/* Stage 1: React + TS Client */}
            <g transform="translate(10, 52)">
              <rect width="108" height="60" rx="6" fill="#0B0B0E" stroke="rgba(255,255,255,0.28)" />
              <text x="54" y="25" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontFamily="JetBrains Mono">
                REACT + TS
              </text>
              <text x="54" y="40" textAnchor="middle" fill="#A1A1AA" fontSize="8" fontFamily="JetBrains Mono">
                CLIENT SPA
              </text>
            </g>

            {/* Stage 2: Firebase Auth Guard */}
            <g transform="translate(152, 52)">
              <rect width="110" height="60" rx="6" fill="#0B0B0E" stroke="rgba(255,255,255,0.28)" />
              <text x="55" y="25" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontFamily="JetBrains Mono">
                FIREBASE AUTH
              </text>
              <text x="55" y="40" textAnchor="middle" fill="#A1A1AA" fontSize="8" fontFamily="JetBrains Mono">
                JWT / SESSION
              </text>
            </g>

            {/* Stage 3: Node.js Runtime */}
            <g transform="translate(296, 52)">
              <rect width="100" height="60" rx="6" fill="#0B0B0E" stroke="rgba(255,255,255,0.28)" />
              <text x="50" y="25" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontFamily="JetBrains Mono">
                NODE.JS API
              </text>
              <text x="50" y="40" textAnchor="middle" fill="#A1A1AA" fontSize="8" fontFamily="JetBrains Mono">
                CONTROLLERS
              </text>
            </g>

            {/* Stage 4: Firestore Real-Time DB */}
            <g transform="translate(420, 52)">
              <rect width="70" height="60" rx="6" fill="#0B0B0E" stroke="rgba(255,255,255,0.38)" />
              <text x="35" y="25" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontFamily="JetBrains Mono">
                REALTIME
              </text>
              <text x="35" y="40" textAnchor="middle" fill="#A1A1AA" fontSize="8" fontFamily="JetBrains Mono">
                DB SYNC
              </text>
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
                <path d="M 0 1 L 10 5 L 0 9 z" fill="rgba(255,255,255,0.65)" />
              </marker>
            </defs>

            {/* API Pipeline Lines */}
            <path
              d="M 118 44 L 175 74"
              stroke="rgba(255,255,255,0.2)"
              strokeWidth="1.2"
              fill="none"
              markerEnd="url(#arrow-white-4)"
            />
            <path
              d="M 118 122 L 175 92"
              stroke="rgba(255,255,255,0.2)"
              strokeWidth="1.2"
              fill="none"
              markerEnd="url(#arrow-white-4)"
            />
            <path
              d="M 315 82 L 366 82"
              stroke="rgba(255,255,255,0.25)"
              strokeWidth="1.3"
              fill="none"
              markerEnd="url(#arrow-white-4)"
            />

            {/* Animated Order Execution Flow */}
            <path
              d="M 118 44 L 175 74 L 315 82 L 366 82"
              stroke="#FFFFFF"
              strokeWidth="1.5"
              fill="none"
              className="animate-data-flow"
            />
            <path
              d="M 118 122 L 175 92 L 315 82"
              stroke="#A1A1AA"
              strokeWidth="1.3"
              fill="none"
              className="animate-data-flow-slow"
            />

            {/* Client Feeds */}
            <g transform="translate(12, 18)">
              <rect width="106" height="48" rx="6" fill="#0B0B0E" stroke="rgba(255,255,255,0.22)" />
              <text x="53" y="21" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontFamily="JetBrains Mono">
                ORDER CLIENT
              </text>
              <text x="53" y="35" textAnchor="middle" fill="#A1A1AA" fontSize="7.5" fontFamily="JetBrains Mono">
                REST PAYLOADS
              </text>
            </g>

            <g transform="translate(12, 98)">
              <rect width="106" height="48" rx="6" fill="#0B0B0E" stroke="rgba(255,255,255,0.22)" />
              <text x="53" y="21" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontFamily="JetBrains Mono">
                MARKET FEED
              </text>
              <text x="53" y="35" textAnchor="middle" fill="#A1A1AA" fontSize="7.5" fontFamily="JetBrains Mono">
                TICK STREAM
              </text>
            </g>

            {/* Core Engine: Node.js + Express */}
            <g transform="translate(177, 46)">
              <rect width="138" height="72" rx="6" fill="#0B0B0E" stroke="rgba(255,255,255,0.36)" />
              <text x="69" y="26" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontFamily="JetBrains Mono">
                NODE.JS + EXPRESS
              </text>
              <text x="69" y="42" textAnchor="middle" fill="#A1A1AA" fontSize="8" fontFamily="JetBrains Mono">
                CORE TRADING API
              </text>
              <text x="69" y="56" textAnchor="middle" fill="#52525B" fontSize="7.5" fontFamily="JetBrains Mono">
                VALIDATION & ROUTING
              </text>
            </g>

            {/* State & Persistence */}
            <g transform="translate(368, 52)">
              <rect width="120" height="60" rx="6" fill="#0B0B0E" stroke="rgba(255,255,255,0.28)" />
              <text x="60" y="25" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontFamily="JetBrains Mono">
                DATA ENGINE
              </text>
              <text x="60" y="40" textAnchor="middle" fill="#A1A1AA" fontSize="8" fontFamily="JetBrains Mono">
                STATE & LEDGER SYNC
              </text>
            </g>
          </svg>
        )}
      </div>
    </div>
  );
};

