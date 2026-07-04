import { AbsoluteFill, interpolate, useCurrentFrame, spring, useVideoConfig, Img, Audio } from 'remotion';

export const Scene2Naive: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fadeIn = interpolate(frame, [0, 15], [0, 1], { extrapolateRight: 'clamp' });
  const fadeOut = interpolate(frame, [200, 240], [1, 0], { extrapolateLeft: 'clamp' });
  const warningFlash = Math.sin(frame * 0.15) > 0.7 ? 0.15 : 0;

  const arrow1 = interpolate(frame, [40, 70], [0, 1], { extrapolateRight: 'clamp' });
  const arrow2 = interpolate(frame, [80, 110], [0, 1], { extrapolateRight: 'clamp' });
  const arrow3 = interpolate(frame, [120, 150], [0, 1], { extrapolateRight: 'clamp' });
  const arrow4 = interpolate(frame, [160, 190], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{
      backgroundColor: '#0a0e27', color: '#c8d6e5', fontFamily: 'Segoe UI, sans-serif',
      justifyContent: 'center', alignItems: 'center', padding: 40,
      opacity: fadeIn, boxShadow: warningFlash > 0 ? 'inset 0 0 200px rgba(233,69,96,0.3)' : 'none',
    }}>
      <h2 style={{ fontSize: 48, color: '#e94560', marginBottom: 10, opacity: fadeIn }}>❌ The Naive Approach</h2>
      <p style={{ fontSize: 22, color: '#667799', marginBottom: 30, opacity: fadeIn }}>Sequential Tool Calls — 4+ round-trips per resolution</p>

      <svg viewBox="0 0 600 350" style={{ width: '90%', maxWidth: 600, height: 'auto', opacity: fadeIn }}>
        <rect x="20" y="10" width="120" height="50" rx="8" fill="#1a1f4e" stroke="#e8c766" strokeWidth="1.5"/>
        <text x="80" y="40" fill="#c8d6e5" fontSize="14" textAnchor="middle">🤖 Agent</text>

        <rect x="460" y="10" width="120" height="50" rx="8" fill="#1a1f4e" stroke="#667799" strokeWidth="1.5"/>
        <text x="520" y="40" fill="#c8d6e5" fontSize="14" textAnchor="middle">🗄️ API</text>

        {/* Arrow 1 */}
        <line x1="140" y1="35" x2="250" y2="35" stroke={warningFlash > 0 ? '#e94560' : '#e94560'} strokeWidth="2" markerEnd="url(#arrow-red)"/>
        <text x="195" y="28" fill="#e94560" fontSize="11" textAnchor="middle" opacity={arrow1}>get_customer(id)</text>

        {/* Arrow 2 */}
        <line x1="140" y1="95" x2="250" y2="95" stroke="#e94560" strokeWidth="2"/>
        <text x="195" y="88" fill="#e94560" fontSize="11" textAnchor="middle" opacity={arrow2}>lookup_order(id)</text>

        {/* Arrow 3 */}
        <line x1="140" y1="155" x2="250" y2="155" stroke="#e94560" strokeWidth="2"/>
        <text x="195" y="148" fill="#e94560" fontSize="11" textAnchor="middle" opacity={arrow3}>get_customer(id) again</text>

        {/* Arrow 4 */}
        <line x1="140" y1="215" x2="250" y2="215" stroke="#e94560" strokeWidth="2"/>
        <text x="195" y="208" fill="#e94560" fontSize="11" textAnchor="middle" opacity={arrow4}>lookup_order(id) again</text>

        <text x="300" y="310" fill="#e94560" fontSize="16" fontWeight="bold" textAnchor="middle" opacity={fadeIn}>💥 4 sequential round-trips</text>
        <text x="300" y="335" fill="#ff6666" fontSize="14" textAnchor="middle" opacity={fadeIn}>Coordinator must intervene after each crash</text>
      </svg>

      {frame > 190 && (
        <div style={{
          position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: 'rgba(233,69,96,0.12)', pointerEvents: 'none',
        }}>
          <div style={{ border: '3px solid #e94560', borderRadius: 16, padding: '30 50', textAlign: 'center', background: 'rgba(233,69,96,0.1)' }}>
            <h2 style={{ color: '#e94560', fontSize: 48, margin: 0 }}>⚠️ SYSTEM COMPROMISED</h2>
            <p style={{ color: '#ff6666', fontSize: 24 }}>Coordinator intervention required</p>
          </div>
        </div>
      )}

      {frame > 190 && arrow4 > 0.5 && (
        <defs>
          <marker id="arrow-red" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="8" markerHeight="8" orient="auto">
            <path d="M0,0 L10,5 L0,10 Z" fill="#e94560"/>
          </marker>
        </defs>
      )}
    </AbsoluteFill>
  );
};
