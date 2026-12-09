// The hand-drawn pen of the app (Sketch.swift), for the page: outlines that wander by about half a
// pixel, drawn in two passes, and the tape-measure rule under the header. Text and icons stay
// crisp; only outlines wobble. The wobble depends on the seed and the distance along the outline,
// never on the size, so an outline doesn't shimmer when the page resizes. No SVG filters.

// The SVG namespace, taken from the icon sheet every page has.
let SVG = "";
const STEP = 6;
const LARGEST = 4000;

// What gets an outline, and what gets a rule along its bottom edge instead.
const OUTLINED = ".button, .sheet, .notice, .tag, .pill, .lang__current, .theme-toggle, .command, .code";
const RULED = ".card, .row";

type Point = { x: number; y: number };

function phases(seed: number): [number, number, number] {
  const phase = (i: number) => (((seed * 7919 + i * 104729) % 628) + 628) % 628 / 100;
  return [phase(0), phase(1), phase(2)];
}

function noise(distance: number, p: [number, number, number]): number {
  return (
    Math.sin(distance * 0.045 + p[0]) +
    0.4 * Math.sin(distance * 0.11 + p[1]) +
    0.15 * Math.sin(distance * 0.27 + p[2])
  ) / 1.55;
}

// Points every STEP px around a rounded rectangle: straight edges, arcs at the corners.
function outline(x: number, y: number, w: number, h: number, radius: number): Point[] {
  const r = Math.max(0, Math.min(radius, w / 2, h / 2));
  const points: Point[] = [];
  const line = (a: Point, b: Point) => {
    const n = Math.max(1, Math.round(Math.hypot(b.x - a.x, b.y - a.y) / STEP));
    for (let i = 0; i < n; i++) points.push({ x: a.x + ((b.x - a.x) * i) / n, y: a.y + ((b.y - a.y) * i) / n });
  };
  const arc = (cx: number, cy: number, from: number) => {
    if (r === 0) return;
    const n = Math.max(1, Math.round((r * Math.PI) / 2 / STEP));
    for (let i = 0; i < n; i++) {
      const t = from + (Math.PI / 2) * (i / n);
      points.push({ x: cx + r * Math.cos(t), y: cy + r * Math.sin(t) });
    }
  };
  line({ x: x + r, y }, { x: x + w - r, y });
  arc(x + w - r, y + r, -Math.PI / 2);
  line({ x: x + w, y: y + r }, { x: x + w, y: y + h - r });
  arc(x + w - r, y + h - r, 0);
  line({ x: x + w - r, y: y + h }, { x: x + r, y: y + h });
  arc(x + r, y + h - r, Math.PI / 2);
  line({ x, y: y + h - r }, { x, y: y + r });
  arc(x + r, y + r, Math.PI);
  return points;
}

// Nudges each point along its normal by smooth noise, then joins them with quadratic curves
// through their midpoints.
function wobbly(points: Point[], closed: boolean, wobble: number, seed: number): string {
  const p = phases(seed);
  const n = points.length;
  let distance = 0;
  const moved = points.map((point, i) => {
    const before = points[i > 0 ? i - 1 : closed ? n - 1 : i] ?? point;
    const after = points[i < n - 1 ? i + 1 : closed ? 0 : i] ?? point;
    if (i > 0) distance += Math.hypot(point.x - (points[i - 1]?.x ?? 0), point.y - (points[i - 1]?.y ?? 0));
    const length = Math.hypot(after.x - before.x, after.y - before.y) || 1;
    const offset = wobble * 0.5 * noise(distance, p);
    return { x: point.x - ((after.y - before.y) / length) * offset, y: point.y + ((after.x - before.x) / length) * offset };
  });
  const f = (q: Point) => `${q.x.toFixed(1)} ${q.y.toFixed(1)}`;
  const mid = (a: Point, b: Point): Point => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });
  const first = moved[0];
  const last = moved[n - 1];
  if (!first || !last) return "";
  if (closed) {
    let d = `M${f(mid(last, first))}`;
    moved.forEach((q, i) => (d += ` Q${f(q)} ${f(mid(q, moved[(i + 1) % n] ?? first))}`));
    return `${d}Z`;
  }
  let d = `M${f(first)}`;
  for (let i = 1; i < n - 1; i++) {
    const q = moved[i];
    const next = moved[i + 1];
    if (q && next) d += ` Q${f(q)} ${f(mid(q, next))}`;
  }
  return `${d} L${f(last)}`;
}

function path(d: string, className: string): Element {
  const element = document.createElementNS(SVG, "path");
  element.setAttribute("d", d);
  element.setAttribute("class", className);
  return element;
}

// The overlay covers the border box, one pixel wider on each side for the wobble.
function place(element: HTMLElement, svg: Element): { w: number; h: number } {
  const w = element.offsetWidth;
  const h = element.offsetHeight;
  const style = getComputedStyle(element);
  if (svg instanceof SVGElement) {
    svg.style.left = `${-1 - (parseFloat(style.borderLeftWidth) || 0)}px`;
    svg.style.top = `${-1 - (parseFloat(style.borderTopWidth) || 0)}px`;
    svg.style.width = `${w + 2}px`;
    svg.style.height = `${h + 2}px`;
  }
  return { w, h };
}

function drawOutline(element: HTMLElement, svg: Element, seed: number): void {
  const { w, h } = place(element, svg);
  svg.replaceChildren();
  if (w < 2 || h < 2 || Math.max(w, h) > LARGEST) return;
  svg.setAttribute("viewBox", `0 0 ${w + 2} ${h + 2}`);
  const radius = parseFloat(getComputedStyle(element).borderTopLeftRadius) || 0;
  const points = outline(1, 1, w, h, Math.min(radius, 40));
  svg.append(path(wobbly(points, true, 1.1, seed), "sketch__pen"), path(wobbly(points, true, 1.5, seed + 11), "sketch__echo"));
}

function drawRule(element: HTMLElement, svg: Element, seed: number): void {
  const { w, h } = place(element, svg);
  svg.replaceChildren();
  if (w < 4 || w > LARGEST) return;
  svg.setAttribute("viewBox", `0 0 ${w + 2} ${h + 2}`);
  const steps = Math.max(2, Math.round(w / STEP));
  const points = Array.from({ length: steps + 1 }, (_, i) => ({ x: 1 + (w * i) / steps, y: h + 0.5 }));
  svg.append(path(wobbly(points, false, 0.9, seed), "sketch__pen"));
}

// A tape measure: a wobbly baseline with a tick every --tick-gap, longer every 5 and 10 ticks.
function drawRuler(svg: Element): void {
  const w = svg.getBoundingClientRect().width;
  svg.replaceChildren();
  if (w < 4 || w > LARGEST) return;
  const gap = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--tick-gap")) || 8;
  svg.setAttribute("viewBox", `0 0 ${w} 10`);
  const steps = Math.max(2, Math.round(w / STEP));
  const base = Array.from({ length: steps + 1 }, (_, i) => ({ x: (w * i) / steps, y: 0.75 }));
  const p = phases(3);
  let ticks = "";
  for (let i = 0; i * gap <= w; i++) {
    const x = i * gap + 0.4 * noise(i * 8, p);
    const length = i % 10 === 0 ? 8 : i % 5 === 0 ? 5.5 : 3;
    ticks += `M${x.toFixed(1)} 1 L${(x + 0.3 * noise(i * 13, p)).toFixed(1)} ${(1 + length).toFixed(1)} `;
  }
  const line = path(wobbly(base, false, 0.9, 2), "sketch__pen");
  const marks = path(ticks, "sketch__echo");
  marks.setAttribute("opacity", "0.9");
  svg.append(line, marks);
}

function overlay(): Element {
  const svg = document.createElementNS(SVG, "svg");
  svg.setAttribute("class", "sketch");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("focusable", "false");
  return svg;
}

export function setUpSketch(root: ParentNode): void {
  SVG = root.querySelector("svg")?.namespaceURI ?? "";
  if (!SVG || !("ResizeObserver" in window)) return;
  const drawers = new Map<Element, () => void>();
  const observer = new ResizeObserver((entries) => entries.forEach((entry) => drawers.get(entry.target)?.()));

  let seed = 0;
  const attach = (element: HTMLElement, draw: (element: HTMLElement, svg: Element, seed: number) => void) => {
    // pre and code blocks scroll: their outline goes on a wrapper-free overlay that doesn't scroll
    // with the text, so they keep their CSS border.
    if (element.matches("pre, .code") && element.scrollWidth > element.clientWidth) return;
    const svg = overlay();
    const own = (seed += 7);
    element.classList.add("is-sketched");
    element.append(svg);
    drawers.set(element, () => draw(element, svg, own));
    observer.observe(element);
  };

  root.querySelectorAll<HTMLElement>(OUTLINED).forEach((element) => attach(element, drawOutline));
  root.querySelectorAll<HTMLElement>(RULED).forEach((element) => attach(element, drawRule));

  const header = root.querySelector(".header");
  if (header) {
    const wrapper = document.createElement("div");
    wrapper.className = "header__ruler";
    wrapper.setAttribute("aria-hidden", "true");
    const ruler = document.createElementNS(SVG, "svg");
    wrapper.append(ruler);
    header.append(wrapper);
    drawers.set(ruler, () => drawRuler(ruler));
    observer.observe(ruler);
  }
}
