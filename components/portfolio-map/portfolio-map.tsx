"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { PortfolioMapState, DisciplineId } from "@/types/portfolio-map";
import {
  getDisciplines,
  disciplineHref,
  activityHref,
  contentHref,
} from "@/lib/portfolio-hierarchy";
import { HierarchyBreadcrumb } from "@/components/portfolio/hierarchy-breadcrumb";
import { HierarchyMapNodes } from "@/components/portfolio-map/hierarchy-map-nodes";
import type { BreadcrumbItem, Discipline } from "@/types/portfolio-hierarchy";
import { getDevProjects, getPortfolioActivities } from "@/lib/supabase-queries";
import { buildUnifiedHierarchy } from "@/lib/admin-hierarchy-service";
import { projectIsPublished } from "@/lib/portfolio-projects";
import { PortfolioLowerSection } from "@/components/portfolio-map/portfolio-lower-section";
import { SiteFooter } from "@/components/site-footer";
import { useLanguage } from "@/components/providers/language-provider";

const NODE_META: Record<DisciplineId, { label: string; color: string }> = {
  developer: { label: "Developer", color: "#2563eb" },
  illustrator: { label: "Illustrator", color: "#7c3aed" },
  musician: { label: "Musician", color: "#db2777" },
  blogger: { label: "Blogger", color: "#059669" },
  investor: { label: "Investor", color: "#d97706" },
  photographer: { label: "Photographer", color: "#0ea5e9" },
};

const SERVICE_LOGOS = [
  { name: "GitHub", image: "/github-icon.webp" },
  { name: "Vercel", image: "/vercel.svg" },
  { name: "Instagram", image: "/instagram-icon.png" },
  { name: "YouTube", image: "/youtube-logo.png" },
  { name: "X", image: "/x-logo.png" },
  { name: "TypeScript" },
  { name: "Next.js" },
  { name: "Supabase" },
  { name: "Cloudflare" },
  { name: "note" },
];

function ServiceMarquee() {
  const logos = [...SERVICE_LOGOS, ...SERVICE_LOGOS];
  return (
    <div className="overflow-hidden border-y border-black/10 bg-[#fafaf8] py-5" aria-label="Services and tools">
      <div className="flex w-max animate-marquee items-center gap-3">
        {logos.map((service, index) => (
          <div key={`${service.name}-${index}`} className="flex h-10 items-center gap-2 rounded-full border border-black/10 bg-white px-4 text-[10px] font-bold uppercase tracking-[.14em] text-black/55 shadow-sm sm:h-12 sm:gap-3 sm:px-5 sm:text-xs sm:tracking-[.16em]">
            {service.image ? <img src={service.image} alt="" className="h-5 w-5 object-contain" /> : null}
            <span>{service.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function PortfolioMap() {
  const { language, setLanguage, localize } = useLanguage();
  const [state, setState] = useState<PortfolioMapState>({
    selectedNode: null,
    viewMode: "map",
    breadcrumb: ["HOME"],
  });

  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const [isMounted, setIsMounted] = useState(false);
  const [textVisible, setTextVisible] = useState(false);
  const [liveDisciplines, setLiveDisciplines] = useState<Discipline[]>([]);
  const svgRef = useRef<SVGSVGElement>(null);

  const disciplines = getDisciplines();

  const centerX = 50;
  const centerY = 50;
  const hoverZoom = 1.45;

  const disciplinePositions: Record<DisciplineId, { x: number; y: number }> = {
    developer:    { x: 50, y: 18 },      // top (0°)
    illustrator:  { x: 77.7, y: 34 },    // top-right (60°)
    musician:     { x: 77.7, y: 66 },     // bottom-right (120°)
    blogger:      { x: 50, y: 82 },       // bottom (180°)
    investor:     { x: 22.3, y: 66 },     // bottom-left (240°)
    photographer: { x: 22.3, y: 34 },     // top-left (300°)
  };
  const focusPosition = hoveredNode && hoveredNode !== "central"
    ? disciplinePositions[hoveredNode as DisciplineId]
    : null;

  const hoveredDiscipline = hoveredNode && hoveredNode !== "central"
    ? liveDisciplines.find((d) => d.id === hoveredNode) || null
    : null;

  // Calculate hexagon vertices
  const getHexagonVertices = (cx: number, cy: number, size: number) => {
    const vertices = [];
    for (let i = 0; i < 6; i++) {
      const angle = (i * 60 - 90) * (Math.PI / 180);
      const x = cx + size * Math.cos(angle);
      const y = cy + size * Math.sin(angle);
      vertices.push({ x, y });
    }
    return vertices;
  };

  // Calculate edge midpoints and outward normals
  const getEdgeData = (vertices: Array<{ x: number; y: number }>) => {
    const edges = [];
    for (let i = 0; i < 6; i++) {
      const v1 = vertices[i];
      const v2 = vertices[(i + 1) % 6];
      
      // Midpoint
      const midX = (v1.x + v2.x) / 2;
      const midY = (v1.y + v2.y) / 2;
      
      // Edge vector
      const edgeX = v2.x - v1.x;
      const edgeY = v2.y - v1.y;
      
      // Outward normal (perpendicular to edge, pointing outward from center)
      const normalX = -edgeY;
      const normalY = edgeX;
      const length = Math.sqrt(normalX * normalX + normalY * normalY);
      const normalizedNormalX = normalX / length;
      const normalizedNormalY = normalY / length;
      
      // Edge length
      const edgeLength = Math.sqrt(edgeX * edgeX + edgeY * edgeY);
      
      edges.push({
        index: i,
        midpoint: { x: midX, y: midY },
        normal: { x: normalizedNormalX, y: normalizedNormalY },
        length: edgeLength,
      });
    }
    return edges;
  };

  // Central hexagon vertices used for line start and initial node positions
  const centralVertices = getHexagonVertices(centerX, centerY, 15);

  // Map discipline IDs to vertex indices (top, top-right, bottom-right, bottom, bottom-left, top-left)
  const disciplineEdgeMap: Record<DisciplineId, number> = {
    developer: 0,     // top vertex
    illustrator: 1,   // top-right vertex
    musician: 2,      // bottom-right vertex
    blogger: 3,       // bottom vertex
    investor: 4,      // bottom-left vertex
    photographer: 5,  // top-left vertex
  };

  // Calculate initial positions for all disciplines (at central hexagon vertices before expansion)
  const initialPositions: Record<DisciplineId, { x: number; y: number }> = {
    developer: centralVertices[0],
    illustrator: centralVertices[1],
    musician: centralVertices[2],
    blogger: centralVertices[3],
    investor: centralVertices[4],
    photographer: centralVertices[5],
  };

  // Animation trigger on mount
  useEffect(() => {
    setIsMounted(true);
    // Text fade-in only after the shapes have settled into their final
    // positions (shape transition is 1200ms + 100ms delay = ~1300ms).
    const textTimer = setTimeout(() => setTextVisible(true), 1400);
    return () => clearTimeout(textTimer);
  }, []);

  // Fetch live hierarchy from Supabase (reflects Admin edits)
  useEffect(() => {
    Promise.all([getDevProjects(), getPortfolioActivities()])
      .then(([projects, activities]) => {
        const published = projects.filter(projectIsPublished);
        setLiveDisciplines(buildUnifiedHierarchy(published, activities).disciplines);
      })
      .catch(() => {
        // Fallback: use static hierarchy
        setLiveDisciplines(getDisciplines());
      });
  }, []);

  const breadcrumbItems: BreadcrumbItem[] = state.breadcrumb.map((label, index) => {
    if (index === 0) return { label: "HOME", href: "/" };
    const discipline = disciplines.find((d) => d.name.toUpperCase() === label.toUpperCase());
    if (discipline && index === state.breadcrumb.length - 1) {
      return { label: discipline.name.toUpperCase() };
    }
    if (discipline) {
      return { label: discipline.name.toUpperCase(), href: disciplineHref(discipline.id) };
    }
    return { label };
  });

  const handleNodeClick = (nodeId: string, disciplineId?: DisciplineId) => {
    setState((prev) => ({
      ...prev,
      selectedNode: nodeId,
      breadcrumb: disciplineId ? ["HOME", NODE_META[disciplineId].label] : ["HOME"],
    }));
  };

  const handleDisciplineClick = (disciplineId: DisciplineId) => {
    window.location.href = disciplineHref(disciplineId);
  };

  const handleCentralNodeClick = () => {
    window.location.href = "/profile";
  };

  const handleHomeClick = () => {
    setState({
      selectedNode: null,
      viewMode: "map",
      breadcrumb: ["HOME"],
    });
  };

  const toggleViewMode = () => {
    setState((prev) => ({
      ...prev,
      viewMode: prev.viewMode === "map" ? "list" : "map",
    }));
  };

  const createHexagonPath = (cx: number, cy: number, size: number) => {
    const points = [];
    for (let i = 0; i < 6; i++) {
      const angle = (i * 60 - 90) * (Math.PI / 180);
      const x = cx + size * Math.cos(angle);
      const y = cy + size * Math.sin(angle);
      points.push(`${x},${y}`);
    }
    return `M ${points.join(" L ")} Z`;
  };

  return (
    <div className="relative w-full min-h-screen overflow-visible bg-white">
      <section className="relative h-[100svh] min-h-[640px] w-full overflow-hidden" role="region" aria-label="Portfolio Map Explorer">
      <nav className="absolute left-0 right-0 top-0 z-10 border-b border-black/10 bg-white/90 px-4 py-3 backdrop-blur-md sm:px-8 sm:py-4 lg:px-12" aria-label="Portfolio Navigation">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
          <HierarchyBreadcrumb items={breadcrumbItems} />

          <div className="flex items-center gap-1.5 sm:gap-3">
            <button
              type="button"
              onClick={() => setLanguage(language === "ja" ? "en" : "ja")}
              aria-label={language === "ja" ? "Switch to English" : "日本語に切り替え"}
              className="text-[8px] sm:text-[10px] font-bold uppercase tracking-widest border border-black/15 rounded-full px-2 sm:px-4 py-1 sm:py-2 hover:border-black hover:bg-black hover:text-white transition-all focus:outline-none focus:ring-2 focus:ring-black"
            >
              {language === "ja" ? "EN" : "JA"}
            </button>
            <Link
              href={localize("/profile")}
              className="text-[8px] sm:text-[10px] font-bold uppercase tracking-widest border border-black/15 rounded-full px-2 sm:px-4 py-1 sm:py-2 hover:border-black hover:bg-black hover:text-white transition-all focus:outline-none focus:ring-2 focus:ring-black"
            >
              Profile / Contact
            </Link>
            <button
              onClick={toggleViewMode}
              aria-label={`Switch to ${state.viewMode === "map" ? "List" : "Map"} view`}
              className="text-[8px] sm:text-[10px] font-bold uppercase tracking-widest border border-black/15 rounded-full px-2 sm:px-4 py-1 sm:py-2 hover:border-black hover:bg-black hover:text-white transition-all focus:outline-none focus:ring-2 focus:ring-black"
            >
              {state.viewMode === "map" ? "List" : "Map"}
            </button>
            <button
              onClick={handleHomeClick}
              aria-label="Reset view to portfolio home"
              className="text-[8px] sm:text-[10px] font-bold uppercase tracking-widest bg-black text-white rounded-full px-2 sm:px-4 py-1 sm:py-2 hover:bg-gray-800 transition-all focus:outline-none focus:ring-2 focus:ring-black"
            >
              Home
            </button>
          </div>
        </div>
      </nav>

      {state.viewMode === "map" && (
        <svg
          ref={svgRef}
          className="h-full w-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="xMidYMid meet"
          role="img"
          aria-label="Interactive portfolio hexagonal discipline map"
          onMouseLeave={() => setHoveredNode(null)}
        >
          <g
            style={{
              transform: focusPosition
                ? `translate(${centerX - focusPosition.x * hoverZoom}px, ${centerY - focusPosition.y * hoverZoom}px) scale(${hoverZoom})`
                : "translate(0px, 0px) scale(1)",
              transformOrigin: "0 0",
              transition: "transform 500ms cubic-bezier(0.4, 0, 0.2, 1)",
            }}
          >
          {/* Connection lines - rendered first (bottom layer) */}
          {Object.entries(disciplinePositions).map(([disciplineId, pos]) => {
            const isSelected = state.selectedNode === disciplineId;
            const isHovered = hoveredNode === disciplineId;
            const isCentralSelected = state.selectedNode === "central";
            const isCentralHovered = hoveredNode === "central";
            const edgeIndex = disciplineEdgeMap[disciplineId as DisciplineId];
            
            const vertex = centralVertices[edgeIndex];

            return (
              <line
                key={`line-${disciplineId}`}
                x1={vertex.x}
                y1={vertex.y}
                x2={isMounted ? pos.x : vertex.x}
                y2={isMounted ? pos.y : vertex.y}
                stroke={
                  isSelected || isHovered
                    ? "#2563eb"
                    : isCentralHovered
                      ? "#2563eb"
                      : isCentralSelected
                        ? "#000"
                        : "#e5e5e5"
                }
                strokeWidth={
                  isSelected || isHovered
                    ? "0.6"
                    : isCentralHovered
                      ? "0.4"
                      : isCentralSelected
                        ? "0.3"
                        : "0.2"
                }
                strokeDasharray={isSelected || isHovered ? "none" : undefined}
                className="transition-all"
                style={{
                  transitionDuration: isMounted ? "1200ms" : "0ms",
                  transitionDelay: isMounted ? "100ms" : "0ms",
                  transitionTimingFunction: "cubic-bezier(0.4, 0, 0.2, 1)",
                }}
              />
            );
          })}

          {/* Surrounding hexagons - rendered before central (behind layer) */}
          {Object.entries(disciplinePositions).map(([disciplineId, pos]) => {
            const isSelected = state.selectedNode === disciplineId;
            const isHovered = hoveredNode === disciplineId;
            const meta = NODE_META[disciplineId as DisciplineId];
            const initialPos = initialPositions[disciplineId as DisciplineId];
            const edgeIndex = disciplineEdgeMap[disciplineId as DisciplineId];
            
            // Calculate rotation for animation (±5-15 degrees based on edge index)
            const rotation = isMounted ? 0 : (edgeIndex % 2 === 0 ? 10 : -10);
            
            // Initial size matches central hexagon for edge-to-edge contact
            const initialSize = 15;
            const finalSize = 7;

            return (
              <g
                key={`pentagon-${disciplineId}`}
                className="cursor-pointer focus:outline-none"
                role="button"
                tabIndex={0}
                aria-label={`View ${meta.label} discipline projects`}
                onClick={() => {
                  handleNodeClick(disciplineId, disciplineId as DisciplineId);
                  handleDisciplineClick(disciplineId as DisciplineId);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleNodeClick(disciplineId, disciplineId as DisciplineId);
                    handleDisciplineClick(disciplineId as DisciplineId);
                  }
                }}
                onMouseEnter={() => setHoveredNode(disciplineId)}
              >
                <g
                  style={{
                    transform: `translate(${isMounted ? pos.x : initialPos.x}px, ${isMounted ? pos.y : initialPos.y}px) rotate(${rotation}deg)`,
                    transformOrigin: "center",
                    transition: "transform",
                    transitionDuration: isMounted ? "1200ms" : "0ms",
                    transitionDelay: isMounted ? "100ms" : "0ms",
                    transitionTimingFunction: "cubic-bezier(0.4, 0, 0.2, 1)",
                  }}
                >
                  <path
                    d={createHexagonPath(0, 0, isMounted ? finalSize : initialSize)}
                    fill={isSelected || isHovered ? "#000" : "#fff"}
                    stroke={isSelected || isHovered ? "#000" : meta.color}
                    strokeWidth={isSelected || isHovered ? "0.3" : "0.2"}
                    style={{
                      transition: "d",
                      transitionDuration: isMounted ? "1200ms" : "0ms",
                      transitionDelay: isMounted ? "100ms" : "0ms",
                      transitionTimingFunction: "cubic-bezier(0.4, 0, 0.2, 1)",
                    }}
                  />
                </g>
                <text
                  x={isMounted ? pos.x : initialPos.x}
                  y={isMounted ? pos.y : initialPos.y}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  className={`font-black uppercase pointer-events-none ${
                    meta.label.length >= 11
                      ? "tracking-tight"
                      : meta.label.length >= 9
                        ? "tracking-normal"
                        : "tracking-wider"
                  }`}
                  fill={isSelected || isHovered ? "#fff" : "#000"}
                  textLength={
                    meta.label.length >= 11
                      ? isMounted ? 10.2 : 18
                      : undefined
                  }
                  lengthAdjust={meta.label.length >= 11 ? "spacingAndGlyphs" : undefined}
                  style={{ 
                    fontSize: isMounted
                      ? meta.label.length >= 12
                        ? "1.05px"
                        : meta.label.length >= 10
                          ? "1.2px"
                          : "1.4px"
                      : "2px",
                    opacity: textVisible ? 1 : 0,
                    transition: "font-size 1200ms, x 1200ms, y 1200ms, opacity 400ms",
                    transitionDelay: isMounted ? "100ms" : "0ms",
                    transitionTimingFunction: "cubic-bezier(0.4, 0, 0.2, 1)",
                  }}
                >
                  {meta.label}
                </text>
              </g>
            );
          })}

          {/* Central hexagon - rendered last (top layer, in front) */}
          <g
            className="cursor-pointer focus:outline-none"
            role="button"
            tabIndex={0}
            aria-label="Ryusei Tsukamoto Profile Page"
            onClick={() => {
              handleNodeClick("central");
              handleCentralNodeClick();
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                handleNodeClick("central");
                handleCentralNodeClick();
              }
            }}
            onMouseEnter={() => setHoveredNode("central")}
          >
            <path
              d={createHexagonPath(centerX, centerY, 15)}
              fill={
                state.selectedNode === "central" || hoveredNode === "central" ? "#000" : "#fff"
              }
              stroke={hoveredNode === "central" || state.selectedNode === "central" ? "#2563eb" : "#000"}
              strokeWidth={hoveredNode === "central" || state.selectedNode === "central" ? "0.6" : "0.4"}
              className="transition-all"
              style={{ 
                transitionDuration: "300ms",
                transitionTimingFunction: "cubic-bezier(0.4, 0, 0.2, 1)" 
              }}
            />
            <text
              x={centerX}
              y={centerY - 2}
              textAnchor="middle"
              dominantBaseline="middle"
              className="font-black uppercase tracking-wider pointer-events-none"
              fill={
                state.selectedNode === "central" || hoveredNode === "central" ? "#fff" : "#000"
              }
              style={{ fontSize: "2.5px" }}
            >
              RYUSEI
            </text>
            <text
              x={centerX}
              y={centerY + 2.5}
              textAnchor="middle"
              dominantBaseline="middle"
              className="font-black uppercase tracking-wider pointer-events-none"
              fill={
                state.selectedNode === "central" || hoveredNode === "central" ? "#fff" : "#000"
              }
              style={{ fontSize: "2.5px" }}
            >
              TSUKAMOTO
            </text>
          </g>
          {/* Hovered discipline's child hierarchy rendered as map nodes */}
          {focusPosition && hoveredDiscipline && (
            <HierarchyMapNodes
              discipline={hoveredDiscipline}
              disciplinePos={focusPosition}
              centerX={centerX}
              centerY={centerY}
            />
          )}
          </g>
        </svg>
      )}



      {state.viewMode === "list" && (
        <div className="mx-auto h-full max-w-4xl overflow-y-auto px-3 pb-12 pt-20 sm:px-6 sm:pt-24">
          <h1 className="text-xl sm:text-3xl font-black uppercase tracking-tighter mb-6 sm:mb-10">
            Portfolio
          </h1>
          <div className="space-y-8 sm:space-y-10">
            {disciplines.map((discipline) => (
              <section key={discipline.id}>
                <Link
                  href={localize(disciplineHref(discipline.id))}
                  className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4 group"
                >
                  <div
                    className="w-2 h-2 sm:w-3 sm:h-3 rounded-full"
                    style={{ backgroundColor: discipline.color }}
                  />
                  <h2 className="text-sm sm:text-xl font-black uppercase tracking-tight group-hover:text-blue-600 transition-colors">
                    {discipline.name}
                  </h2>
                </Link>

                {discipline.activities.length === 0 ? (
                  <p className="text-xs text-gray-400 pl-4 sm:pl-6">Coming soon</p>
                ) : (
                  <ul className="space-y-3 pl-4 sm:pl-6 border-l border-black/10">
                    {discipline.activities.map((activity) => (
                      <li key={activity.id}>
                        <Link
                          href={localize(activityHref(discipline.id, activity.slug))}
                          className="text-sm sm:text-base font-bold tracking-tight hover:text-blue-600 transition-colors"
                        >
                          {activity.name}
                        </Link>
                        {activity.contents.length > 0 && (
                          <ul className="mt-2 space-y-1.5 pl-4 border-l border-black/5">
                            {activity.contents.map((content) => (
                              <li key={content.id}>
                                <Link
                                  href={localize(
                                    contentHref(
                                      discipline.id,
                                      activity.slug,
                                      content.slug
                                    )
                                  )}
                                  className="text-xs sm:text-sm text-gray-600 hover:text-black transition-colors"
                                >
                                  {content.name}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>
        </div>
      )}
      </section>

      {/* Bottom Status Bar */}
      <footer className="z-10 flex items-center justify-between border-t border-black/10 bg-white/90 px-4 py-2.5 backdrop-blur-md sm:px-8 text-[10px] font-bold uppercase tracking-widest text-black/50">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse" />
          <span>Interactive Portfolio Map</span>
        </div>
        <div className="hidden md:flex items-center gap-6 text-[9px] text-black/40">
          <span>Click a node to explore</span>
          <span>•</span>
          <Link href={localize("/profile")} className="hover:text-black transition-colors">
            Ryusei Tsukamoto Profile & Contact
          </Link>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/admin"
            className="flex items-center gap-1.5 rounded-full border border-black/10 bg-black/5 px-2.5 py-1 text-[9px] hover:border-black hover:bg-black hover:text-white transition-all"
            aria-label="Admin Dashboard"
          >
            <span className="h-1 w-1 rounded-full bg-black/40" />
            <span>Admin</span>
          </Link>
        </div>
      </footer>
      <PortfolioLowerSection />
      <SiteFooter />
    </div>
  );
}
