import { AbsoluteFill, spring, useVideoConfig, interpolate, Img, Audio } from 'remotion';
import { useCurrentFrame } from 'remotion';

export const Scene1Title: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOpacity = interpolate(frame, [0, 15], [0, 1], { extrapolateRight: 'clamp' });
  const subtitleOpacity = interpolate(frame, [20, 35], [0, 1], { extrapolateRight: 'clamp' });
  const badgeScale = spring({ fps, frame: frame - 10, config: { damping: 12 } });
  const fadeOut = interpolate(frame, [120, 150], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ backgroundColor: '#0a0e27', color: '#c8d6e5', fontFamily: 'Segoe UI, sans-serif', justifyContent: 'center', alignItems: 'center', opacity: fadeOut }}>
      <div style={{ display: 'flex', gap: 12, marginBottom: 20, transform: `scale(${badgeScale})` }}>
        <span style={{ background: '#1a1f4e', color: '#00d4aa', padding: '8px 20px', borderRadius: 20, border: '1px solid #00d4aa', fontSize: 18 }}>
          🤖 Built with DeepSeek V4 Flash
        </span>
        <span style={{ background: '#1a1f4e', color: '#00d4aa', padding: '8px 20px', borderRadius: 20, border: '1px solid #00d4aa', fontSize: 18 }}>
          🎬 GSAP + Remotion
        </span>
      </div>
      <h1 style={{ fontSize: 64, color: '#00d4aa', textAlign: 'center', margin: 0, opacity: titleOpacity }}>
        ⚡ Composite Tool Pattern
      </h1>
      <h2 style={{ fontSize: 36, color: '#e8c766', textAlign: 'center', margin: '12px 0', opacity: subtitleOpacity }}>
        Reduce API round-trips with bundled lookups
      </h2>
      <p style={{ fontSize: 20, color: '#667799', textAlign: 'center', maxWidth: 700, opacity: subtitleOpacity }}>
        Claude AI Architect Exam — Demonstrate how composite tools eliminate sequential calls
      </p>
      <div style={{ display: 'flex', gap: 16, marginTop: 30, opacity: subtitleOpacity }}>
        <span style={{ border: '1px solid #e94560', color: '#e94560', padding: '8px 20px', borderRadius: 20, fontSize: 16 }}>
          ❌ Sequential Calls
        </span>
        <span style={{ fontSize: 20, color: '#667799' }}>→</span>
        <span style={{ border: '1px solid #00d4aa', color: '#00d4aa', padding: '8px 20px', borderRadius: 20, fontSize: 16 }}>
          ✅ Composite Tool
        </span>
      </div>
    </AbsoluteFill>
  );
};
