import { useState, useEffect, useRef, useCallback } from 'react';
import { Movie } from '@/types';
import { useApp } from '@/context/AppContext';

interface VideoPlayerProps {
  movie: Movie;
  onClose: () => void;
}

export default function VideoPlayer({ movie, onClose }: VideoPlayerProps) {
  const { updateProgress, getProgress } = useApp();
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(() => getProgress(movie.id));
  const [volume, setVolume] = useState(80);
  const [muted, setMuted] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [quality, setQuality] = useState<'4K' | '1080p' | '720p'>('1080p');
  const [showQualityMenu, setShowQualityMenu] = useState(false);
  const intervalRef = useRef<number | null>(null);
  const hideTimerRef = useRef<number | null>(null);

  const tick = useCallback(() => {
    setProgress((p) => {
      const next = p >= 100 ? 0 : p + 0.08;
      updateProgress({ movieId: movie.id, progress: next, lastWatched: new Date() });
      return next;
    });
  }, [movie.id, updateProgress]);

  useEffect(() => {
    if (playing) {
      intervalRef.current = window.setInterval(tick, 100);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [playing, tick]);

  // Auto-hide controls
  const resetHideTimer = useCallback(() => {
    if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    setShowControls(true);
    if (playing) {
      hideTimerRef.current = window.setTimeout(() => setShowControls(false), 3000);
    }
  }, [playing]);

  useEffect(() => { resetHideTimer(); }, [playing, resetHideTimer]);
  useEffect(() => () => { if (hideTimerRef.current) clearTimeout(hideTimerRef.current); }, []);

  // Keyboard controls
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      switch (e.key) {
        case ' ':
        case 'k':
          e.preventDefault();
          setPlaying((p) => !p);
          break;
        case 'Escape':
          onClose();
          break;
        case 'm':
          setMuted((m) => !m);
          break;
        case 'ArrowRight':
          setProgress((p) => Math.min(100, p + 5));
          break;
        case 'ArrowLeft':
          setProgress((p) => Math.max(0, p - 5));
          break;
        case 'f':
          setFullscreen((f) => !f);
          break;
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const formatTime = (pct: number) => {
    const totalMins = parseInt(movie.duration.replace(/h.*/, '')) * 60 +
      parseInt(movie.duration.replace(/.*h /, '').replace('m', '') || '0');
    const current = Math.floor((pct / 100) * totalMins);
    const h = Math.floor(current / 60);
    const m = current % 60;
    return `${h > 0 ? h + ':' : ''}${String(m).padStart(2, '0')}:00`;
  };

  const totalTime = movie.duration.replace('h ', ':').replace('m', ':00');

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: '#000',
        zIndex: 500,
        display: 'flex',
        flexDirection: 'column',
      }}
      onMouseMove={resetHideTimer}
      onClick={() => setPlaying((p) => !p)}
    >
      {/* Video area */}
      <div
        style={{
          flex: 1,
          position: 'relative',
          background: movie.backdrop,
          overflow: 'hidden',
        }}
      >
        {/* Abstract scene */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              width: '400px',
              height: '400px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(255,255,255,0.03) 0%, transparent 70%)',
              animation: playing ? 'pulse 3s ease infinite' : 'none',
            }}
          />
        </div>

        {/* Letterbox bars */}
        {fullscreen && (
          <>
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '6%', background: '#000' }} />
            <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '6%', background: '#000' }} />
          </>
        )}

        {/* Big play indicator */}
        {!playing && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              pointerEvents: 'none',
            }}
          >
            <div
              style={{
                width: '80px',
                height: '80px',
                borderRadius: '50%',
                background: 'rgba(232,160,0,0.85)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 0 60px rgba(232,160,0,0.4)',
              }}
            >
              <svg width="28" height="28" viewBox="0 0 24 24" fill="black">
                <path d="M5 3l14 9-14 9z" />
              </svg>
            </div>
          </div>
        )}
      </div>

      {/* Controls */}
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          background: 'linear-gradient(transparent, rgba(0,0,0,0.95))',
          padding: '60px 40px 28px',
          transition: 'opacity 0.3s ease',
          opacity: showControls ? 1 : 0,
          pointerEvents: showControls ? 'auto' : 'none',
        }}
      >
        {/* Progress bar */}
        <div
          style={{
            marginBottom: '16px',
            cursor: 'pointer',
            padding: '6px 0',
          }}
          onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const p = ((e.clientX - rect.left) / rect.width) * 100;
            setProgress(Math.max(0, Math.min(100, p)));
          }}
        >
          <div
            style={{
              height: '4px',
              background: 'rgba(255,255,255,0.2)',
              borderRadius: '2px',
              position: 'relative',
            }}
          >
            {/* Buffered */}
            <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: `${Math.min(100, progress + 15)}%`, background: 'rgba(255,255,255,0.15)', borderRadius: '2px' }} />
            {/* Progress */}
            <div
              style={{
                position: 'absolute',
                left: 0,
                top: 0,
                bottom: 0,
                width: `${progress}%`,
                background: 'linear-gradient(90deg, var(--gold), var(--gold-light))',
                borderRadius: '2px',
              }}
            />
            {/* Thumb */}
            <div
              style={{
                position: 'absolute',
                top: '50%',
                left: `${progress}%`,
                transform: 'translate(-50%, -50%)',
                width: '14px',
                height: '14px',
                borderRadius: '50%',
                background: 'var(--gold)',
                boxShadow: '0 0 8px rgba(232,160,0,0.6)',
              }}
            />
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          {/* Play/pause */}
          <button
            onClick={() => setPlaying((p) => !p)}
            style={{
              width: '42px',
              height: '42px',
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.12)',
              border: '1px solid rgba(255,255,255,0.2)',
              color: '#fff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              transition: 'background 0.15s',
              flexShrink: 0,
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.22)')}
            onMouseLeave={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.12)')}
          >
            {playing ? (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="white">
                <rect x="6" y="4" width="4" height="16" rx="1" />
                <rect x="14" y="4" width="4" height="16" rx="1" />
              </svg>
            ) : (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="white">
                <path d="M5 3l14 9-14 9z" />
              </svg>
            )}
          </button>

          {/* Skip buttons */}
          {[
            { label: '−10s', action: () => setProgress((p) => Math.max(0, p - 2)) },
            { label: '+10s', action: () => setProgress((p) => Math.min(100, p + 2)) },
          ].map(({ label, action }) => (
            <button
              key={label}
              onClick={action}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--text-secondary)',
                fontFamily: 'var(--font-display)',
                fontSize: '0.72rem',
                letterSpacing: '0.08em',
                cursor: 'pointer',
                padding: '4px 6px',
                borderRadius: '4px',
                transition: 'color 0.15s',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#fff')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-secondary)')}
            >
              {label}
            </button>
          ))}

          {/* Volume */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <button
              onClick={() => setMuted((m) => !m)}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--text-secondary)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                {muted ? (
                  <><path d="M11 5 6 9H2v6h4l5 4z" /><line x1="23" y1="9" x2="17" y2="15" /><line x1="17" y1="9" x2="23" y2="15" /></>
                ) : volume > 50 ? (
                  <><path d="M11 5 6 9H2v6h4l5 4z" /><path d="M19.07 4.93a10 10 0 0 1 0 14.14" /><path d="M15.54 8.46a5 5 0 0 1 0 7.07" /></>
                ) : (
                  <><path d="M11 5 6 9H2v6h4l5 4z" /><path d="M15.54 8.46a5 5 0 0 1 0 7.07" /></>
                )}
              </svg>
            </button>
            <input
              type="range"
              min="0"
              max="100"
              value={muted ? 0 : volume}
              onChange={(e) => { setVolume(Number(e.target.value)); setMuted(false); }}
              style={{ width: '80px', accentColor: 'var(--gold)' }}
            />
          </div>

          {/* Time display */}
          <span style={{ color: 'var(--text-secondary)', fontSize: '0.78rem', fontFamily: 'var(--font-display)', letterSpacing: '0.05em' }}>
            {formatTime(progress)} / {totalTime}
          </span>

          <div style={{ flex: 1 }} />

          {/* Title */}
          <span style={{ fontFamily: 'var(--font-serif)', fontSize: '0.9rem', color: '#ddd' }}>
            {movie.title}
          </span>

          {/* Quality selector */}
          <div style={{ position: 'relative' }}>
            <button
              onClick={() => setShowQualityMenu((q) => !q)}
              style={{
                background: 'none',
                border: '1px solid rgba(255,255,255,0.2)',
                color: 'var(--text-secondary)',
                fontFamily: 'var(--font-display)',
                fontSize: '0.72rem',
                letterSpacing: '0.1em',
                padding: '4px 10px',
                borderRadius: '4px',
                cursor: 'pointer',
              }}
            >
              {quality}
            </button>
            {showQualityMenu && (
              <div
                style={{
                  position: 'absolute',
                  bottom: 'calc(100% + 8px)',
                  right: 0,
                  background: 'var(--bg-elevated)',
                  border: '1px solid var(--border)',
                  borderRadius: '6px',
                  overflow: 'hidden',
                  minWidth: '90px',
                  animation: 'fadeIn 0.15s ease',
                }}
              >
                {(['4K', '1080p', '720p'] as const).map((q) => (
                  <button
                    key={q}
                    onClick={() => { setQuality(q); setShowQualityMenu(false); }}
                    style={{
                      display: 'block',
                      width: '100%',
                      padding: '8px 14px',
                      fontFamily: 'var(--font-display)',
                      fontSize: '0.78rem',
                      letterSpacing: '0.08em',
                      color: q === quality ? 'var(--gold)' : 'var(--text-secondary)',
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      textAlign: 'left',
                      transition: 'background 0.15s',
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.06)')}
                    onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Fullscreen */}
          <button
            onClick={() => setFullscreen((f) => !f)}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--text-secondary)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {fullscreen ? (
                <><path d="M8 3v3a2 2 0 0 1-2 2H3" /><path d="M21 8h-3a2 2 0 0 1-2-2V3" /><path d="M3 16h3a2 2 0 0 1 2 2v3" /><path d="M16 21v-3a2 2 0 0 1 2-2h3" /></>
              ) : (
                <><path d="M8 3H5a2 2 0 0 0-2 2v3" /><path d="M21 8V5a2 2 0 0 0-2-2h-3" /><path d="M3 16v3a2 2 0 0 0 2 2h3" /><path d="M16 21h3a2 2 0 0 0 2-2v-3" /></>
              )}
            </svg>
          </button>

          {/* Close */}
          <button
            onClick={onClose}
            style={{
              width: '34px',
              height: '34px',
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.1)',
              border: '1px solid rgba(255,255,255,0.15)',
              color: '#fff',
              fontSize: '1rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'background 0.15s',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.2)')}
            onMouseLeave={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.1)')}
          >
            ✕
          </button>
        </div>

        {/* Keyboard hint */}
        <div style={{ textAlign: 'center', marginTop: '8px', color: 'var(--text-muted)', fontSize: '0.65rem', fontFamily: 'var(--font-display)', letterSpacing: '0.15em' }}>
          SPACE: play/pause · M: mute · ←→: seek · F: fullscreen · ESC: close
        </div>
      </div>
    </div>
  );
}
