import { AbsoluteFill, interpolate, useCurrentFrame, spring, useVideoConfig, Img, Audio } from 'remotion';

export const Scene3Resilient: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fadeIn = interpolate(frame, [0, 15], [0, 1], { extrapolateRight: 'clamp' });
  const fadeOut = interpolate(frame, [250, 280], [1, 0], { extrapolateLeft: 'clamp' });

  const pillar1 = spring({ fps, frame: frame - 30, config: { damping: 14 } });
  const pillar2 = spring({ fps, frame: frame - 50, config: { damping: 14 } });
  const pillar3 = spring({ fps, frame: frame - 70, config: { damping: 14 } });

  return (
    <AbsoluteFill style={{
      backgroundColor: '#0a0e27', color: '#c8d6e5', fontFamily: 'Segoe UI, sans-serif',
      justifyContent: 'center', alignItems: 'center', padding: 40, opacity: fadeIn,
    }}>
      <h2 style={{ fontSize: 48, color: '#00d4aa', marginBottom: 10 }}>✅ The Resilient Architecture</h2>
      <p style={{ fontSize: 22, color: '#667799', marginBottom: 20 }}>Composite Tool Bundling — 1 round-trip per resolution</p>

      <svg viewBox="0 0 600 300" style={{ width: '90%', maxWidth: 600, height: 'auto' }}>
        <rect x="20" y="10" width="120" height="50" rx="8" fill="#1a1f4e" stroke="#e8c766" strokeWidth="1.5"/>
        <text x="80" y="40" fill="#c8d6e5" fontSize="14" textAnchor="middle">🤖 Agent</text>

        <rect x="460" y="10" width="150" height="50" rx="8" fill="#1a1f4e" stroke="#00d4aa" strokeWidth="2"/>
        <text x="535" y="40" fill="#00d4aa" fontSize="14" textAnchor="middle" fontWeight="bold">🗄️ Composite API</text>

        {/* Single composite arrow */}
        <line x1="140" y1="35" x2="300" y2="35" stroke="#00d4aa" strokeWidth="3"/>
        <rect x="240" y="55" width="180" height="30" rx="6" fill="rgba(0,212,170,0.15)" stroke="#00d4aa" strokeWidth="1"/>
        <text x="330" y="75" fill="#00d4aa" fontSize="12" textAnchor="middle" fontWeight="bold">getCustomerWithOrders(id)</text>
        <text x="330" y="105" fill="#66ff99" fontSize="11" textAnchor="middle">1 call → {customer, orders} ✅</text>

        <text x="300" y="200" fill="#00d4aa" fontSize="16" fontWeight="bold" textAnchor="middle">✅ Single round-trip resolves both dependencies</text>
        <text x="300" y="230" fill="#66ff99" fontSize="14" textAnchor="middle">Zero coordinator interventions needed</text>

        <text x="300" y="270" fill="#667799" fontSize="12" textAnchor="middle">🔒 Composite tool bundles customer + order data</text>
      </svg>

      <div style={{ display: 'flex', gap: 20, marginTop: 20, flexWrap: 'wrap', justifyContent: 'center', width: '100%', maxWidth: 700 }}>
        <div style={{
          background: '#1a1f4e', borderRadius: 16, padding: 20, textAlign: 'center',
          border: '2px solid #00d4aa', transform: `scale(${pillar1})`, minWidth: 180, flex: 1,
        }}>
          <div style={{ fontSize: 36, marginBottom: 8 }}>🔗</div>
          <h3 style={{ fontSize: 18, color: '#00d4aa', margin: '0 0 6 0' }}>Composite Tool</h3>
          <p style={{ fontSize: 13, color: '#667799', margin: 0 }}>Bundles getCustomer + getOrders</p>
        </div>
        <div style={{
          background: '#1a1f4e', borderRadius: 16, padding: 20, textAlign: 'center',
          border: '2px solid #e8c766', transform: `scale(${pillar2})`, minWidth: 180, flex: 1,
        }}>
          <div style={{ fontSize: 36, marginBottom: 8 }}>⚡</div>
          <h3 style={{ fontSize: 18, color: '#e8c766', margin: '0 0 6 0' }}>Single Round-Trip</h3>
          <p style={{ fontSize: 13, color: '#667799', margin: 0 }}>Both lookups in one API call</p>
        </div>
        <div style={{
          background: '#1a1f4e', borderRadius: 16, padding: 20, textAlign: 'center',
          border: '2px solid #66ff99', transform: `scale(${pillar3})`, minWidth: 180, flex: 1,
        }}>
          <div style={{ fontSize: 36, marginBottom: 8 }}>🛡️</div>
          <h3 style={{ fontSize: 18, color: '#66ff99', margin: '0 0 6 0' }}>No Coordinator Overhead</h3>
          <p style={{ fontSize: 13, color: '#667799', margin: 0 }}>Clean resolution path</p>
        </div>
      </div>
    </AbsoluteFill>
  );
};
