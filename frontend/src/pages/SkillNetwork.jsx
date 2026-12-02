import { useState, useEffect, useMemo } from 'react';
import { getSkillCombinations } from '../services/combinationsService';

// Category color mappings for clean visual domain clustering
const DOMAIN_COLORS = {
  'Languages':       { bg: '#EFF6FF', text: '#1D4ED8', border: '#3B82F6', node: '#2563EB' },
  'Big Data & DB':   { bg: '#ECFDF5', text: '#047857', border: '#10B981', node: '#059669' },
  'Web & Frontend':  { bg: '#FFF7ED', text: '#C2410C', border: '#F97316', node: '#EA580C' },
  'Cloud & DevOps':  { bg: '#F5F3FF', text: '#6D28D9', border: '#8B5CF6', node: '#7C3AED' },
  'Mobile & Other':  { bg: '#FFF1F2', text: '#BE123C', border: '#F43F5E', node: '#E11D48' },
};

function getSkillDomain(name) {
  const n = (name || '').toLowerCase();
  if (n.includes('python') || n.includes('java') || n.includes('scala') || n.includes('c++') || n.includes(' r') || n === 'r') {
    return 'Languages';
  }
  if (n.includes('sql') || n.includes('spark') || n.includes('hadoop') || n.includes('hive') || n.includes('etl') || n.includes('data')) {
    return 'Big Data & DB';
  }
  if (n.includes('html') || n.includes('css') || n.includes('javascript') || n.includes('react') || n.includes('web')) {
    return 'Web & Frontend';
  }
  if (n.includes('docker') || n.includes('kubernetes') || n.includes('aws') || n.includes('cloud') || n.includes('devops') || n.includes('git')) {
    return 'Cloud & DevOps';
  }
  return 'Mobile & Other';
}

export default function SkillNetwork() {
  const [source, setSource] = useState('industry'); // 'industry' | 'survey'
  const [rawRules, setRawRules] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedNode, setSelectedNode] = useState(null);
  const [hoveredNode, setHoveredNode] = useState(null);
  const [minLift, setMinLift] = useState(1.0);
  const [searchTerm, setSearchTerm] = useState('');

  // Load rules when data source changes
  useEffect(() => {
    async function fetchRules() {
      setLoading(true);
      try {
        const res = await getSkillCombinations({ source, limit: 60 });
        setRawRules(res.associationRules || []);
      } catch (err) {
        console.error('Failed to load rules:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchRules();
  }, [source]);

  // Compute graph nodes and edges
  const { nodes, edges, allSkillNames, maxLiftFound, hubSkill } = useMemo(() => {
    const nodeMap = new Map();
    const edgeList = [];
    let maxLift = 1.0;

    // Filter rules by lift threshold
    const filtered = rawRules.filter((r) => (Number(r.lift) || 1.0) >= minLift);

    filtered.forEach((r) => {
      // Robust extraction of antecedent and consequent lists
      const ants = Array.isArray(r.antecedents) && r.antecedents.length > 0
        ? r.antecedents
        : (r.antecedent ? String(r.antecedent).split(',').map((s) => s.trim()) : []);

      const cons = Array.isArray(r.consequents) && r.consequents.length > 0
        ? r.consequents
        : (r.consequent ? String(r.consequent).split(',').map((s) => s.trim()) : []);

      if (ants.length === 0 || cons.length === 0) return;

      const liftVal = Number(r.lift) || 1.0;
      if (liftVal > maxLift) maxLift = liftVal;

      // Create pairwise edges between skills in this rule
      ants.forEach((a) => {
        cons.forEach((c) => {
          if (!a || !c || a.toLowerCase() === c.toLowerCase()) return;

          // Add or update nodes
          if (!nodeMap.has(a)) {
            const domain = getSkillDomain(a);
            nodeMap.set(a, { id: a, label: a, domain, degree: 0 });
          }
          if (!nodeMap.has(c)) {
            const domain = getSkillDomain(c);
            nodeMap.set(c, { id: c, label: c, domain, degree: 0 });
          }

          nodeMap.get(a).degree += 1;
          nodeMap.get(c).degree += 1;

          // Prevent duplicate edges in visualization
          const edgeId = `${a}-->${c}`;
          const reverseId = `${c}-->${a}`;
          const existing = edgeList.find((e) => e.id === edgeId || e.id === reverseId);

          if (!existing) {
            edgeList.push({
              id: edgeId,
              source: a,
              target: c,
              lift: liftVal,
              confidence: Number(r.confidence) || 0.5,
              support: Number(r.support) || 0.05,
              note: r.note || '',
            });
          }
        });
      });
    });

    const nodeArray = Array.from(nodeMap.values());
    const count = nodeArray.length;

    // Find the hub skill (most connected)
    let hub = null;
    let maxDegree = -1;
    nodeArray.forEach((n) => {
      if (n.degree > maxDegree) {
        maxDegree = n.degree;
        hub = n.id;
      }
    });

    // Smart 2D layout:
    // Center point: (400, 270)
    // Multi-tier concentric radial layout grouped by domain
    const centerX = 400;
    const centerY = 270;
    const baseRadius = count > 14 ? 200 : 160;

    // Sort nodes so same-domain skills cluster next to each other
    nodeArray.sort((a, b) => a.domain.localeCompare(b.domain) || b.degree - a.degree);

    nodeArray.forEach((node, idx) => {
      const angle = (idx / (count || 1)) * 2 * Math.PI - Math.PI / 2;
      // High degree hubs pull slightly inward
      const pull = Math.min(0.28, (node.degree / (maxDegree || 1)) * 0.28);
      const r = baseRadius * (1 - pull);

      node.x = centerX + r * Math.cos(angle);
      node.y = centerY + r * Math.sin(angle);
      node.radius = Math.max(16, Math.min(28, 14 + (node.degree / (maxDegree || 1)) * 14));
    });

    return {
      nodes: nodeArray,
      edges: edgeList,
      allSkillNames: nodeArray.map((n) => n.id).sort(),
      maxLiftFound: maxLift,
      hubSkill: hub,
    };
  }, [rawRules, minLift]);

  const activeSkill = hoveredNode || selectedNode;

  // Connected edges for the active skill
  const activeEdges = useMemo(() => {
    if (!activeSkill) return [];
    return edges
      .filter((e) => e.source === activeSkill || e.target === activeSkill)
      .sort((a, b) => b.lift - a.lift);
  }, [edges, activeSkill]);

  // Set of connected neighbor node IDs
  const activeNeighborIds = useMemo(() => {
    const s = new Set();
    if (!activeSkill) return s;
    s.add(activeSkill);
    activeEdges.forEach((e) => {
      s.add(e.source);
      s.add(e.target);
    });
    return s;
  }, [activeEdges, activeSkill]);

  return (
    <div className="page-container" style={{ paddingBottom: 'var(--space-8)' }}>
      {/* ─── Header ─── */}
      <div className="page-header" style={{ marginBottom: 20 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 14 }}>
          <div>
            <h1 className="page-title" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span>🕸️</span> Skill Association Network Graph
            </h1>
            <p className="page-subtitle">
              Interactive topological visualization of market co-occurrences. Node radius represents connectivity,
              color designates technical domain, and edge thickness represents association <strong>Lift</strong> ($P(A \cap B) / [P(A) \cdot P(B)]$).
            </p>
          </div>

          {/* Data Source Selector */}
          <div style={{ display: 'flex', background: 'var(--color-bg)', padding: 4, borderRadius: 10, border: '1px solid var(--color-border)' }}>
            <button
              onClick={() => { setSource('industry'); setSelectedNode(null); }}
              style={{
                padding: '6px 14px',
                borderRadius: 8,
                fontSize: 12,
                fontWeight: 700,
                border: 'none',
                cursor: 'pointer',
                background: source === 'industry' ? 'var(--color-primary)' : 'transparent',
                color: source === 'industry' ? '#FFFFFF' : 'var(--color-text-muted)',
                transition: 'all 0.15s ease',
              }}
            >
              🏢 Industry Jobs (10,000 Postings)
            </button>
            <button
              onClick={() => { setSource('survey'); setSelectedNode(null); }}
              style={{
                padding: '6px 14px',
                borderRadius: 8,
                fontSize: 12,
                fontWeight: 700,
                border: 'none',
                cursor: 'pointer',
                background: source === 'survey' ? '#0F766E' : 'transparent',
                color: source === 'survey' ? '#FFFFFF' : 'var(--color-text-muted)',
                transition: 'all 0.15s ease',
              }}
            >
              🎓 Student Survey (N=202)
            </button>
          </div>
        </div>
      </div>

      {/* ─── KPI Metric Cards ─── */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 14, marginBottom: 20 }}>
        <div className="card" style={{ padding: '14px 18px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
            Tracked Skill Nodes
          </div>
          <div style={{ fontSize: 24, fontWeight: 800, color: 'var(--color-primary)', marginTop: 4 }}>
            {nodes.length}
          </div>
          <div style={{ fontSize: 11, color: 'var(--color-text-muted)', marginTop: 2 }}>
            Categorized across 5 IT domains
          </div>
        </div>

        <div className="card" style={{ padding: '14px 18px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
            Active Co-Occurrence Edges
          </div>
          <div style={{ fontSize: 24, fontWeight: 800, color: '#0F766E', marginTop: 4 }}>
            {edges.length}
          </div>
          <div style={{ fontSize: 11, color: 'var(--color-text-muted)', marginTop: 2 }}>
            Rules meeting Lift &gt;= {minLift.toFixed(1)}x
          </div>
        </div>

        <div className="card" style={{ padding: '14px 18px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
            Peak Association Lift
          </div>
          <div style={{ fontSize: 24, fontWeight: 800, color: '#DC2626', marginTop: 4 }}>
            {maxLiftFound.toFixed(2)}x
          </div>
          <div style={{ fontSize: 11, color: 'var(--color-text-muted)', marginTop: 2 }}>
            Highest affinity tech pairing
          </div>
        </div>

        <div className="card" style={{ padding: '14px 18px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
            Central Hub Skill
          </div>
          <div style={{ fontSize: 20, fontWeight: 800, color: 'var(--color-text)', marginTop: 4, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {hubSkill || '—'}
          </div>
          <div style={{ fontSize: 11, color: 'var(--color-text-muted)', marginTop: 2 }}>
            Most connected bridge in the graph
          </div>
        </div>
      </div>

      {/* ─── Controls & Domain Legend Bar ─── */}
      <div
        className="card"
        style={{
          padding: '14px 20px',
          marginBottom: 20,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 16,
        }}
      >
        {/* Lift Filter Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--color-text)' }}>Min Lift:</span>
            <input
              type="range"
              min="1.0"
              max={source === 'industry' ? '20.0' : '2.0'}
              step={source === 'industry' ? '0.5' : '0.1'}
              value={minLift}
              onChange={(e) => setMinLift(parseFloat(e.target.value))}
              style={{ width: 130, cursor: 'pointer' }}
            />
            <span
              style={{
                fontSize: 12,
                fontWeight: 800,
                color: 'var(--color-primary)',
                background: 'var(--color-primary-faint)',
                padding: '2px 8px',
                borderRadius: 999,
                border: '1px solid #BFDBFE',
              }}
            >
              {minLift.toFixed(1)}x
            </span>
          </div>

          {/* Quick presets */}
          <div style={{ display: 'flex', gap: 5 }}>
            {[
              { label: 'All', val: 1.0 },
              { label: '2x+', val: 2.0 },
              { label: '5x+', val: 5.0 },
              ...(source === 'industry' ? [{ label: '15x+ (Extreme)', val: 15.0 }] : []),
            ].map((preset) => (
              <button
                key={preset.label}
                onClick={() => setMinLift(preset.val)}
                style={{
                  padding: '3px 8px',
                  borderRadius: 6,
                  fontSize: 11,
                  fontWeight: 600,
                  border: minLift === preset.val ? '1px solid var(--color-primary)' : '1px solid var(--color-border)',
                  background: minLift === preset.val ? 'var(--color-primary)' : 'var(--color-bg)',
                  color: minLift === preset.val ? '#FFFFFF' : 'var(--color-text-muted)',
                  cursor: 'pointer',
                }}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        {/* Skill Jump Search Dropdown */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--color-text-muted)' }}>Focus Skill:</span>
          <select
            value={selectedNode || ''}
            onChange={(e) => setSelectedNode(e.target.value || null)}
            style={{
              padding: '6px 12px',
              borderRadius: 8,
              border: '1px solid var(--color-border)',
              background: 'var(--color-surface)',
              color: 'var(--color-text)',
              fontSize: 12,
              fontWeight: 600,
              cursor: 'pointer',
              minWidth: 160,
            }}
          >
            <option value="">-- All Skills --</option>
            {allSkillNames.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          {selectedNode && (
            <button
              onClick={() => setSelectedNode(null)}
              style={{
                background: 'transparent',
                border: 'none',
                color: '#DC2626',
                fontSize: 12,
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              Reset ✕
            </button>
          )}
        </div>
      </div>

      {/* Domain Color Legend */}
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 16, alignItems: 'center' }}>
        <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>
          Domain Clusters:
        </span>
        {Object.entries(DOMAIN_COLORS).map(([dName, style]) => (
          <span
            key={dName}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              fontSize: 11,
              fontWeight: 600,
              padding: '3px 10px',
              borderRadius: 999,
              background: style.bg,
              color: style.text,
              border: `1px solid ${style.border}`,
            }}
          >
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: style.node }} />
            {dName}
          </span>
        ))}
      </div>

      {/* ─── Main Grid: Network Canvas + Rule Inspector ─── */}
      <div className="network-grid">
        {/* SVG Graph Canvas Card */}
        <div
          className="card network-canvas-card"
          style={{
            position: 'relative',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 0,
            background: 'radial-gradient(circle at center, #FFFFFF 0%, var(--color-bg) 100%)',
          }}
        >
          {loading ? (
            <div style={{ padding: 40, textAlign: 'center', color: 'var(--color-text-muted)' }}>
              <div style={{ fontSize: 24, marginBottom: 8 }}>⚙️</div>
              <div style={{ fontWeight: 600 }}>Calculating topological co-occurrences...</div>
            </div>
          ) : nodes.length === 0 ? (
            <div style={{ padding: 40, textAlign: 'center', color: 'var(--color-text-muted)' }}>
              <div style={{ fontSize: 32, marginBottom: 8 }}>🔍</div>
              <div style={{ fontWeight: 700, fontSize: 16 }}>No skills meet Lift &gt;= {minLift.toFixed(1)}x</div>
              <div style={{ fontSize: 13, marginTop: 4 }}>Lower the Lift slider above to reveal more association links.</div>
              <button
                onClick={() => setMinLift(1.0)}
                style={{
                  marginTop: 12,
                  padding: '6px 14px',
                  borderRadius: 8,
                  border: 'none',
                  background: 'var(--color-primary)',
                  color: '#fff',
                  cursor: 'pointer',
                  fontSize: 12,
                  fontWeight: 600,
                }}
              >
                Reset Lift to 1.0x
              </button>
            </div>
          ) : (
            <svg
              viewBox="0 0 800 540"
              style={{ width: '100%', height: '100%', minHeight: 520, maxHeight: 600 }}
            >
              <defs>
                {/* Glow Filter for hovered nodes */}
                <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="4" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>

              {/* ─── Render Edges ─── */}
              <g className="edges-group">
                {edges.map((e) => {
                  const sNode = nodes.find((n) => n.id === e.source);
                  const tNode = nodes.find((n) => n.id === e.target);
                  if (!sNode || !tNode) return null;

                  const isConnected = activeSkill && (e.source === activeSkill || e.target === activeSkill);
                  const isDimmed = activeSkill && !isConnected;

                  // Scale edge thickness smoothly
                  const strokeWidth = Math.max(1.2, Math.min(5.5, 1 + (e.lift / (maxLiftFound || 1)) * 4.5));

                  return (
                    <line
                      key={e.id}
                      x1={sNode.x}
                      y1={sNode.y}
                      x2={tNode.x}
                      y2={tNode.y}
                      stroke={isConnected ? 'var(--color-primary)' : 'var(--color-border)'}
                      strokeWidth={isConnected ? strokeWidth + 2 : strokeWidth}
                      strokeOpacity={isDimmed ? 0.08 : (isConnected ? 0.95 : 0.4)}
                      strokeDasharray={isConnected ? 'none' : 'none'}
                      style={{ transition: 'all 0.2s ease' }}
                    >
                      <title>{`${e.source} ➔ ${e.target} | Lift: ${e.lift.toFixed(2)}x | Conf: ${(e.confidence * 100).toFixed(0)}%`}</title>
                    </line>
                  );
                })}
              </g>

              {/* ─── Render Nodes ─── */}
              <g className="nodes-group">
                {nodes.map((n) => {
                  const isSelected = n.id === selectedNode;
                  const isHovered = n.id === hoveredNode;
                  const isNeighbor = activeSkill && activeNeighborIds.has(n.id);
                  const isDimmed = activeSkill && !isNeighbor;
                  const domainStyle = DOMAIN_COLORS[n.domain] || DOMAIN_COLORS['Mobile & Other'];

                  const isHighlighted = isSelected || isHovered;

                  return (
                    <g
                      key={n.id}
                      onClick={() => setSelectedNode(selectedNode === n.id ? null : n.id)}
                      onMouseEnter={() => setHoveredNode(n.id)}
                      onMouseLeave={() => setHoveredNode(null)}
                      style={{ cursor: 'pointer', opacity: isDimmed ? 0.25 : 1, transition: 'opacity 0.2s ease' }}
                    >
                      {/* Selection / Highlight Outer Ring */}
                      {(isHighlighted || (isNeighbor && !isHighlighted)) && (
                        <circle
                          cx={n.x}
                          cy={n.y}
                          r={n.radius + (isHighlighted ? 6 : 3)}
                          fill="none"
                          stroke={isHighlighted ? domainStyle.node : domainStyle.border}
                          strokeWidth={isHighlighted ? 2.5 : 1.5}
                          strokeDasharray={isHighlighted ? 'none' : '3 2'}
                          filter={isHighlighted ? 'url(#glow)' : undefined}
                        />
                      )}

                      {/* Main Node Circle */}
                      <circle
                        cx={n.x}
                        cy={n.y}
                        r={n.radius}
                        fill={isHighlighted ? domainStyle.node : domainStyle.bg}
                        stroke={isHighlighted ? '#FFFFFF' : domainStyle.border}
                        strokeWidth={isHighlighted ? 2 : 1.5}
                        style={{ transition: 'all 0.2s ease' }}
                      />

                      {/* Text Label */}
                      <text
                        x={n.x}
                        y={n.y + 4}
                        textAnchor="middle"
                        fill={isHighlighted ? '#FFFFFF' : domainStyle.text}
                        fontSize={n.radius > 22 ? 11 : 9.5}
                        fontWeight={isHighlighted ? 800 : 700}
                        pointerEvents="none"
                        style={{ userSelect: 'none' }}
                      >
                        {n.label.length > 13 ? `${n.label.substring(0, 11)}..` : n.label}
                      </text>
                    </g>
                  );
                })}
              </g>
            </svg>
          )}

          {/* Bottom Canvas Helper Badge */}
          <div
            style={{
              position: 'absolute',
              bottom: 12,
              left: 14,
              fontSize: 11,
              color: 'var(--color-text-muted)',
              background: 'rgba(255, 255, 255, 0.9)',
              padding: '4px 10px',
              borderRadius: 6,
              border: '1px solid var(--color-border)',
              boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
            }}
          >
            💡 Click on any skill node to pin & inspect adjacent pairing rules.
          </div>
        </div>

        {/* ─── Right Panel: Affinity Rule Inspector ─── */}
        <div className="card" style={{ padding: 22, display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <h3 style={{ fontSize: 16, fontWeight: 700, margin: 0, color: 'var(--color-text)' }}>
              🔍 Affinity Rule Inspector
            </h3>
            {activeSkill && (
              <span
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  color: 'var(--color-primary)',
                  background: 'var(--color-primary-faint)',
                  padding: '2px 8px',
                  borderRadius: 999,
                }}
              >
                {activeEdges.length} Connections
              </span>
            )}
          </div>

          {activeSkill ? (
            <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
              {/* Selected Node Profile Card */}
              <div
                style={{
                  padding: '14px 16px',
                  borderRadius: 10,
                  background: 'var(--color-primary-faint, #eff6ff)',
                  border: '1px solid #BFDBFE',
                  marginBottom: 16,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--color-primary)', textTransform: 'uppercase' }}>
                    Active Skill Node
                  </span>
                  <span
                    style={{
                      fontSize: 11,
                      fontWeight: 600,
                      background: '#FFFFFF',
                      padding: '2px 8px',
                      borderRadius: 999,
                      border: '1px solid #BFDBFE',
                      color: 'var(--color-primary)',
                    }}
                  >
                    {getSkillDomain(activeSkill)}
                  </span>
                </div>
                <div style={{ fontSize: 20, fontWeight: 800, color: 'var(--color-text)', marginTop: 4 }}>
                  {activeSkill}
                </div>
                <div style={{ fontSize: 12, color: 'var(--color-text-muted)', marginTop: 4 }}>
                  Linked to <strong>{activeEdges.length}</strong> complementary technical requirements.
                </div>
              </div>

              {/* Connected Rules List */}
              <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--color-text-muted)', textTransform: 'uppercase', marginBottom: 8 }}>
                Ranked Co-Occurring Rules (By Lift)
              </div>

              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 10,
                  overflowY: 'auto',
                  maxHeight: 380,
                  paddingRight: 4,
                }}
              >
                {activeEdges.map((e, idx) => {
                  const partner = e.source === activeSkill ? e.target : e.source;
                  const isHighLift = e.lift >= 5.0;

                  return (
                    <div
                      key={idx}
                      style={{
                        padding: '12px 14px',
                        borderRadius: 10,
                        background: 'var(--color-bg)',
                        border: '1px solid var(--color-border)',
                        transition: 'border-color 0.15s ease',
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                        <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--color-text)' }}>
                          {e.source} ➔ {e.target}
                        </span>
                        <span
                          style={{
                            fontSize: 12,
                            fontWeight: 800,
                            padding: '2px 8px',
                            borderRadius: 6,
                            background: isHighLift ? '#FEF2F2' : '#F0FDF4',
                            color: isHighLift ? '#DC2626' : '#16A34A',
                            border: `1px solid ${isHighLift ? '#FECACA' : '#BBF7D0'}`,
                          }}
                        >
                          Lift: {e.lift.toFixed(2)}x
                        </span>
                      </div>

                      <div style={{ display: 'flex', gap: 14, fontSize: 11, color: 'var(--color-text-muted)' }}>
                        <span>Confidence: <strong style={{ color: 'var(--color-text)' }}>{(e.confidence * 100).toFixed(1)}%</strong></span>
                        <span>Support: <strong style={{ color: 'var(--color-text)' }}>{(e.support * 100).toFixed(1)}%</strong></span>
                      </div>

                      {e.note && (
                        <div style={{ fontSize: 11, color: 'var(--color-text-muted)', marginTop: 6, lineHeight: 1.4 }}>
                          {e.note}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <div
              style={{
                textAlign: 'center',
                padding: '60px 20px',
                color: 'var(--color-text-muted)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                flex: 1,
              }}
            >
              <div style={{ fontSize: 40, marginBottom: 12 }}>👆</div>
              <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--color-text)' }}>No Skill Node Selected</div>
              <div style={{ fontSize: 13, marginTop: 6, maxWidth: 260, lineHeight: 1.5 }}>
                Hover or click on any skill node in the graph, or pick a skill from the focus dropdown above.
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
