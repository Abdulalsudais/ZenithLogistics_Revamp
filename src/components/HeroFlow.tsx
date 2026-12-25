import { useCallback, useLayoutEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { GripVertical } from 'lucide-react';

type FlowNodeId = 'origin' | 'hub' | 'destination';
type Position = { x: number; y: number };
type RouteAnchors = { start: Position; hubIn: Position; hubOut: Position; end: Position };
const initialPositions: Record<FlowNodeId, Position> = {
  origin: { x: 12, y: 72 },
  hub: { x: 50, y: 24 },
  destination: { x: 86, y: 51 },
};

const bound = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
function buildRoute({ start, hubIn, hubOut, end }: RouteAnchors) {
  const connector = (from: Position, to: Position) => {
    const bend = Math.max(28, Math.abs(to.x - from.x) * 0.42);
    const direction = Math.sign(to.x - from.x) || 1;
    return `C${from.x + bend * direction} ${from.y},${to.x - bend * direction} ${to.y},${to.x} ${to.y}`;
  };
  return `M${start.x} ${start.y} ${connector(start, hubIn)} M${hubOut.x} ${hubOut.y} ${connector(hubOut, end)}`;
}

export function HeroFlow() {
  const boardRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<Record<FlowNodeId, HTMLButtonElement | null>>({ origin: null, hub: null, destination: null });
  const activeDrag = useRef<FlowNodeId | null>(null);
  const [positions, setPositions] = useState(initialPositions);
  const [dragging, setDragging] = useState<FlowNodeId | null>(null);
  const [anchors, setAnchors] = useState<RouteAnchors>({ start: { x: 96, y: 187 }, hubIn: { x: 236, y: 62 }, hubOut: { x: 324, y: 62 }, end: { x: 438, y: 133 } });
  const path = buildRoute(anchors);

  const measureRoute = useCallback(() => {
    const board = boardRef.current;
    if (!board) return;
    const boardRect = board.getBoundingClientRect();
    const getPort = (node: FlowNodeId, selector: string): Position | null => {
      const port = nodeRefs.current[node]?.querySelector<HTMLElement>(selector);
      if (!port) return null;
      const rect = port.getBoundingClientRect();
      return { x: ((rect.left + rect.width / 2 - boardRect.left) / boardRect.width) * 560, y: ((rect.top + rect.height / 2 - boardRect.top) / boardRect.height) * 260 };
    };
    const start = getPort('origin', '.port-out');
    const hubIn = getPort('hub', '.port-in');
    const hubOut = getPort('hub', '.port-out');
    const end = getPort('destination', '.port-in');
    if (start && hubIn && hubOut && end) setAnchors({ start, hubIn, hubOut, end });
  }, []);

  useLayoutEffect(() => { measureRoute(); }, [positions, measureRoute]);
  useLayoutEffect(() => {
    const board = boardRef.current;
    if (!board || typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(measureRoute);
    observer.observe(board);
    Object.values(nodeRefs.current).forEach((element) => { if (element) observer.observe(element); });
    return () => observer.disconnect();
  }, [measureRoute]);

  const updatePosition = (node: FlowNodeId, x: number, y: number) => {
    setPositions((current) => ({ ...current, [node]: { x: bound(x, 14, 86), y: bound(y, 13, 87) } }));
  };
  const onPointerDown = (node: FlowNodeId, event: PointerEvent<HTMLButtonElement>) => {
    event.preventDefault();
    activeDrag.current = node;
    setDragging(node);
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const onPointerMove = (event: PointerEvent<HTMLButtonElement>) => {
    if (!activeDrag.current || !boardRef.current) return;
    const rect = boardRef.current.getBoundingClientRect();
    updatePosition(activeDrag.current, ((event.clientX - rect.left) / rect.width) * 100, ((event.clientY - rect.top) / rect.height) * 100);
  };
  const stopDrag = () => {
    activeDrag.current = null;
    setDragging(null);
  };
  const onNodeKeyDown = (node: FlowNodeId, event: KeyboardEvent<HTMLButtonElement>) => {
    const moves: Record<string, Position> = { ArrowLeft: { x: -2, y: 0 }, ArrowRight: { x: 2, y: 0 }, ArrowUp: { x: 0, y: -4 }, ArrowDown: { x: 0, y: 4 } };
    const move = moves[event.key];
    if (!move) return;
    event.preventDefault();
    setPositions((current) => ({ ...current, [node]: { x: bound(current[node].x + move.x, 14, 86), y: bound(current[node].y + move.y, 13, 87) } }));
  };

  const node = (id: FlowNodeId, title: string, detail: string, port: 'out' | 'both' | 'in') => <button
    key={id}
    type="button"
    className={`flow-node node-${id} ${dragging === id ? 'is-dragging' : ''}`}
    ref={(element) => { nodeRefs.current[id] = element; }}
    style={{ left: `${positions[id].x}%`, top: `${positions[id].y}%` }}
    aria-label={`${title}, ${detail}. Drag to reroute, or focus and use arrow keys to move.`}
    onPointerDown={(event) => onPointerDown(id, event)}
    onPointerMove={onPointerMove}
    onPointerUp={stopDrag}
    onPointerCancel={stopDrag}
    onKeyDown={(event) => onNodeKeyDown(id, event)}
  >
    <GripVertical className="flow-node-grip" size={13} aria-hidden="true" />
    <strong>{title}</strong><span>{detail}</span>
    {(port === 'in' || port === 'both') && <i className="flow-node-port port-in" aria-hidden="true" />}
    {(port === 'out' || port === 'both') && <i className="flow-node-port port-out" aria-hidden="true" />}
  </button>;

  return <div className="hero-panel">
    <div className="panel-top"><span className="panel-label">CONNECTED LOGISTICS NETWORK</span><span className="status">BUILT AROUND YOUR CARGO</span></div>
    <div className="hero-flow-board" ref={boardRef}>
      <img className="hero-3d-logo" src="/images/zenith-3d-logo.png" alt="Zenith 3D logistics mark" />
      <svg viewBox="0 0 560 260" preserveAspectRatio="none" role="img" aria-label="Draggable connected workflow from pickup through a logistics hub to delivery">
        <defs><linearGradient id="routeGlow" x1="0" x2="1"><stop offset="0" stopColor="#041e96" /><stop offset="1" stopColor="#059669" /></linearGradient></defs>
        <path className="route-grid" d="M25 40H535M25 90H535M25 140H535M25 190H535M25 240H535M55 20V250M155 20V250M255 20V250M355 20V250M455 20V250" />
        <path className="route-shadow" d={path} /><path id="heroRoutePath" className="route-path" d={path} />
        <circle className="route-particle" r="5"><animateMotion dur="7s" repeatCount="indefinite" rotate="auto"><mpath href="#heroRoutePath" /></animateMotion></circle>
      </svg>
      {node('origin', 'Pickup', 'Chennai', 'out')}
      {node('hub', 'Coordinate', 'Zenith hub', 'both')}
      {node('destination', 'Deliver', 'Worldwide', 'in')}
    </div>
    <div className="route-caption"><div><strong>Plan your movement</strong><span>Share origin and destination</span></div><div className="route-caption-right"><strong>Talk to a specialist</strong><span>Get a tailored response</span></div></div>
    <div className="panel-bottom"><div><b>Freight</b><span>Air, ocean & road</span></div><div><b>Storage</b><span>Warehousing support</span></div><div><b>Trade</b><span>Customs expertise</span></div></div>
  </div>;
}
