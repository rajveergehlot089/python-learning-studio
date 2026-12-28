import { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  Captions,
  ChevronLeft,
  ChevronRight,
  Code2,
  Maximize,
  Pause,
  Play,
  Search,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { scenesData } from '../data/courseData';
import foundationClassesJson from '../data/foundation-classes.json';

interface VideoPlayerViewProps {
  savedTime: number;
  savedSceneIndex: number;
  onSavePosition: (time: number, sceneIndex: number) => void;
  onOpenInPlayground: (code: string) => void;
}

const SPEEDS = [0.75, 1, 1.25, 1.5, 2];

function formatTime(secs: number): string {
  if (!Number.isFinite(secs) || secs < 0) return '0:00';
  const m = Math.floor(secs / 60);
  const s = Math.floor(secs % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export function VideoPlayerView({
  savedTime,
  savedSceneIndex,
  onSavePosition,
  onOpenInPlayground,
}: VideoPlayerViewProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(savedTime || 0);
  const [duration, setDuration] = useState(0);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [captionsEnabled, setCaptionsEnabled] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [activeSceneIdx, setActiveSceneIdx] = useState(
    Math.min(Math.max(0, savedSceneIndex || 0), scenesData.scenes.length - 1),
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [rightTab, setRightTab] = useState<'chapters' | 'transcript'>('chapters');
  const [videoSourceId, setVideoSourceId] = useState<'masterclass' | string>('masterclass');
  const [classLang, setClassLang] = useState<'hinglish' | 'english'>('hinglish');

  const foundationClasses = foundationClassesJson.classes;
  const activeFoundation = foundationClasses.find((c) => c.id === videoSourceId) ?? null;
  const hasMultiLang = Boolean(
    activeFoundation && 'steps' in activeFoundation && Array.isArray((activeFoundation as { steps?: unknown[] }).steps) && (activeFoundation as { steps: unknown[] }).steps.length > 0
  );

  const activeVideoSrc = activeFoundation
    ? `/video/classes/${activeFoundation.id}${hasMultiLang ? `-${classLang}` : ''}.mp4`
    : videoSourceId === 'masterclass-hinglish'
      ? '/video/python-masterclass-hinglish-1080p.mp4'
      : '/video/python-masterclass-1080p.mp4';
  const activeVttSrc = activeFoundation
    ? `/video/classes/${activeFoundation.id}${hasMultiLang ? `-${classLang}` : ''}.vtt`
    : videoSourceId === 'masterclass-hinglish'
      ? '/video/python-masterclass-hinglish.vtt'
      : '/video/python-masterclass.vtt';

  const scenes = scenesData.scenes;
  const activeScene = scenes[activeSceneIdx] ?? scenes[0];
  const displayItem = activeFoundation ?? activeScene;

  const sceneStartTimes = useMemo(() => {
    const total = duration > 0 ? duration : scenes.length * 60;
    const slice = total / scenes.length;
    return scenes.map((_, idx) => Math.floor(idx * slice));
  }, [duration, scenes]);

  const filteredScenes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return scenes;
    return scenes.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.classRef.toLowerCase().includes(q) ||
        s.narration.toLowerCase().includes(q),
    );
  }, [scenes, searchQuery]);

  // Sync captions track mode
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !video.textTracks || video.textTracks.length === 0) return;
    video.textTracks[0].mode = captionsEnabled ? 'showing' : 'hidden';
  }, [captionsEnabled, activeVideoSrc]);

  const handleLoadedMetadata = () => {
    const video = videoRef.current;
    if (!video) return;
    setVideoError(false);
    setDuration(video.duration || 0);
    if (savedTime > 0 && savedTime < (video.duration || Infinity)) {
      video.currentTime = savedTime;
      setCurrentTime(savedTime);
    }
    if (video.textTracks && video.textTracks.length > 0) {
      video.textTracks[0].mode = captionsEnabled ? 'showing' : 'hidden';
    }
  };

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video) return;
    const t = video.currentTime;
    setCurrentTime(t);

    // Determine active scene based on timestamp
    let foundIdx = 0;
    for (let i = sceneStartTimes.length - 1; i >= 0; i--) {
      if (t >= sceneStartTimes[i]) {
        foundIdx = i;
        break;
      }
    }
    if (foundIdx !== activeSceneIdx) {
      setActiveSceneIdx(foundIdx);
    }
    onSavePosition(t, foundIdx);
  };

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video || videoError) return;
    if (video.paused) {
      video.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const handleSeek = (val: number) => {
    setCurrentTime(val);
    if (videoRef.current && !videoError) {
      videoRef.current.currentTime = val;
    }
    onSavePosition(val, activeSceneIdx);
  };

  const jumpToScene = (idx: number) => {
    const clamped = Math.min(Math.max(0, idx), scenes.length - 1);
    setActiveSceneIdx(clamped);
    const targetTime = sceneStartTimes[clamped] ?? 0;
    setCurrentTime(targetTime);
    if (videoRef.current && !videoError && duration > 0) {
      videoRef.current.currentTime = targetTime;
    }
    onSavePosition(targetTime, clamped);
  };

  const handleSpeedChange = (speed: number) => {
    setPlaybackRate(speed);
    if (videoRef.current) {
      videoRef.current.playbackRate = speed;
    }
  };

  const handleVolumeChange = (val: number) => {
    setVolume(val);
    setIsMuted(val === 0);
    if (videoRef.current) {
      videoRef.current.volume = val;
      videoRef.current.muted = val === 0;
    }
  };

  const toggleMute = () => {
    const next = !isMuted;
    setIsMuted(next);
    if (videoRef.current) {
      videoRef.current.muted = next;
    }
  };

  const toggleFullscreen = () => {
    const el = stageRef.current;
    if (!el) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => undefined);
    } else {
      el.requestFullscreen?.().catch(() => undefined);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      style={{ display: 'flex', flexDirection: 'column', gap: 20 }}
    >
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
        <div>
          <span className="badge badge-accent" style={{ marginBottom: 6 }}>
            {scenes.length}-Scene Masterclass Video
          </span>
          <h1 className="section-title" style={{ margin: 0, fontSize: '1.5rem' }}>
            {scenesData.courseTitle}
          </h1>
        </div>
        {savedTime > 0 && (
          <span className="badge badge-teal">
            Saved position: {formatTime(savedTime)} (Scene {activeSceneIdx + 1}/{scenes.length})
          </span>
        )}
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        <button
          type="button"
          className={`btn btn-sm ${videoSourceId === 'masterclass' ? 'btn-primary' : ''}`}
          onClick={() => {
            setVideoSourceId('masterclass');
            setVideoError(false);
            setIsPlaying(false);
          }}
        >
          Full Masterclass (English)
        </button>
        <button
          type="button"
          className={`btn btn-sm ${videoSourceId === 'masterclass-hinglish' ? 'btn-primary' : ''}`}
          onClick={() => {
            setVideoSourceId('masterclass-hinglish');
            setVideoError(false);
            setIsPlaying(false);
          }}
        >
          Full Masterclass (Hinglish — Playful)
        </button>
        {foundationClasses.map((fc) => (
          <button
            key={fc.id}
            type="button"
            className={`btn btn-sm ${videoSourceId === fc.id ? 'btn-primary' : ''}`}
            onClick={() => {
              setVideoSourceId(fc.id);
              setVideoError(false);
              setIsPlaying(false);
            }}
          >
            {fc.classRef}
          </button>
        ))}
      </div>

      {hasMultiLang && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Voiceover Language:</span>
          <button
            type="button"
            className={`btn btn-sm ${classLang === 'hinglish' ? 'btn-primary' : ''}`}
            onClick={() => {
              setClassLang('hinglish');
              setVideoError(false);
              setIsPlaying(false);
            }}
          >
            Hinglish (Teacher)
          </button>
          <button
            type="button"
            className={`btn btn-sm ${classLang === 'english' ? 'btn-primary' : ''}`}
            onClick={() => {
              setClassLang('english');
              setVideoError(false);
              setIsPlaying(false);
            }}
          >
            Simple English (Beginner)
          </button>
        </div>
      )}

      <div className="video-layout">
        {/* Left: Video Player + Active Scene Details */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="video-stage" ref={stageRef}>
            {videoError ? (
              <div
                style={{
                  aspectRatio: '16 / 9',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: 28,
                  textAlign: 'center',
                  background: 'linear-gradient(180deg, #0b1120 0%, #111827 100%)',
                  color: '#e2e8f0',
                }}
              >
                <AlertCircle size={36} style={{ color: '#f59e0b', marginBottom: 12 }} />
                <h3 style={{ margin: '0 0 8px', fontSize: '1.1rem' }}>
                  Masterclass Video Stream Not Loaded Yet
                </h3>
                <p style={{ margin: '0 0 14px', maxWidth: 480, fontSize: '0.88rem', color: '#94a3b8' }}>
                  <code className="mono">/video/python-masterclass-1080p.mp4</code> is not
                  available yet or still rendering. You can still browse all {scenes.length} scenes,
                  read the full narration transcript, and run every code snippet in the
                  Playground.
                </p>
                <button
                  type="button"
                  className="btn btn-sm btn-primary"
                  onClick={() => {
                    setVideoError(false);
                    videoRef.current?.load();
                  }}
                >
                  Retry Loading Video
                </button>
              </div>
            ) : (
              <video
                key={activeVideoSrc}
                ref={videoRef}
                className="video-element"
                src={activeVideoSrc}
                preload="metadata"
                onLoadedMetadata={handleLoadedMetadata}
                onTimeUpdate={handleTimeUpdate}
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                onError={() => setVideoError(true)}
                onClick={togglePlay}
              >
                <track
                  kind="captions"
                  src={activeVttSrc}
                  srcLang="en"
                  label="English"
                />
              </video>
            )}

            {/* Custom Controls */}
            <div className="video-controls">
              <input
                type="range"
                className="seek-slider"
                min={0}
                max={duration > 0 ? duration : scenes.length * 60}
                value={currentTime}
                onChange={(e) => handleSeek(Number(e.target.value))}
                aria-label="Seek video timeline"
              />

              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 10,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <button
                    type="button"
                    className="btn btn-sm btn-primary"
                    onClick={togglePlay}
                    disabled={videoError}
                    aria-label={isPlaying ? 'Pause' : 'Play'}
                  >
                    {isPlaying ? <Pause size={15} /> : <Play size={15} />}
                    <span>{isPlaying ? 'Pause' : 'Play'}</span>
                  </button>

                  <button
                    type="button"
                    className="icon-btn"
                    onClick={() => jumpToScene(activeSceneIdx - 1)}
                    disabled={activeSceneIdx === 0}
                    title="Previous chapter"
                    aria-label="Previous chapter"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    type="button"
                    className="icon-btn"
                    onClick={() => jumpToScene(activeSceneIdx + 1)}
                    disabled={activeSceneIdx === scenes.length - 1}
                    title="Next chapter"
                    aria-label="Next chapter"
                  >
                    <ChevronRight size={16} />
                  </button>

                  <span className="mono" style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginLeft: 4 }}>
                    {formatTime(currentTime)} / {formatTime(duration)}
                  </span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <button
                      type="button"
                      className="icon-btn"
                      onClick={toggleMute}
                      aria-label={isMuted ? 'Unmute' : 'Mute'}
                    >
                      {isMuted || volume === 0 ? <VolumeX size={15} /> : <Volume2 size={15} />}
                    </button>
                    <input
                      type="range"
                      min={0}
                      max={1}
                      step={0.05}
                      value={isMuted ? 0 : volume}
                      onChange={(e) => handleVolumeChange(Number(e.target.value))}
                      style={{ width: 70, accentColor: 'var(--accent)' }}
                      aria-label="Volume"
                    />
                  </div>

                  <select
                    value={playbackRate}
                    onChange={(e) => handleSpeedChange(Number(e.target.value))}
                    aria-label="Playback speed"
                    style={{
                      padding: '6px 8px',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid var(--border-strong)',
                      background: 'var(--bg-surface)',
                      color: 'var(--text-primary)',
                      fontSize: '0.8rem',
                      fontWeight: 600,
                    }}
                  >
                    {SPEEDS.map((s) => (
                      <option key={s} value={s}>
                        {s}x
                      </option>
                    ))}
                  </select>

                  <button
                    type="button"
                    className={`btn btn-sm ${captionsEnabled ? 'btn-teal' : ''}`}
                    onClick={() => setCaptionsEnabled((v) => !v)}
                    aria-pressed={captionsEnabled}
                    title="Toggle captions"
                  >
                    <Captions size={15} />
                    <span>CC</span>
                  </button>

                  <button
                    type="button"
                    className="icon-btn"
                    onClick={toggleFullscreen}
                    title="Fullscreen"
                    aria-label="Fullscreen"
                  >
                    <Maximize size={15} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Active Scene Code & Takeaways */}
          <div className="card card-pad">
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 10, marginBottom: 12 }}>
              <div>
                <span className="badge badge-accent" style={{ marginRight: 8 }}>
                  {activeFoundation ? `Class Video ${activeFoundation.number} / ${foundationClasses.length}` : `Scene ${activeScene.number} / ${scenes.length}`}
                </span>
                <span className="badge">{displayItem.classRef}</span>
              </div>
              <button
                type="button"
                className="btn btn-sm btn-primary"
                onClick={() => onOpenInPlayground(displayItem.codeSnippet)}
              >
                <Code2 size={14} />
                <span>Open Scene Code in Playground</span>
              </button>
            </div>

            <h2 style={{ fontSize: '1.2rem', fontWeight: 700, margin: '0 0 10px' }}>
              {displayItem.title}
            </h2>

            <pre className="code-block" style={{ marginBottom: 12 }}>
              {displayItem.codeSnippet}
            </pre>

            <div
              style={{
                padding: 12,
                borderRadius: 'var(--radius-sm)',
                background: 'var(--bg-subtle)',
                fontSize: '0.84rem',
                marginBottom: 14,
              }}
            >
              <strong>Verified Output:</strong>
              <pre className="mono" style={{ margin: '6px 0 0', whiteSpace: 'pre-wrap' }}>
                {activeScene.expectedOutput}
              </pre>
            </div>

            <div className="grid-2">
              <div>
                <h4 style={{ margin: '0 0 6px', fontSize: '0.88rem' }}>Key Takeaways</h4>
                <ul style={{ margin: 0, paddingLeft: 18, fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                  {activeScene.keyTakeaways.map((item) => (
                    <li key={item} style={{ marginBottom: 4 }}>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div
                style={{
                  padding: 12,
                  borderRadius: 'var(--radius-sm)',
                  background: 'var(--amber-soft)',
                  fontSize: '0.84rem',
                }}
              >
                <strong style={{ color: 'var(--amber)' }}>Common Mistake:</strong>
                <p style={{ margin: '4px 0 0', color: 'var(--text-primary)' }}>
                  {activeScene.commonMistake}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Chapter Nav & Searchable Transcript */}
        <aside className="card card-pad" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'flex', gap: 6 }}>
            <button
              type="button"
              className={`btn btn-sm ${rightTab === 'chapters' ? 'btn-primary' : ''}`}
              style={{ flex: 1 }}
              onClick={() => setRightTab('chapters')}
            >
              Chapters ({scenes.length})
            </button>
            <button
              type="button"
              className={`btn btn-sm ${rightTab === 'transcript' ? 'btn-primary' : ''}`}
              style={{ flex: 1 }}
              onClick={() => setRightTab('transcript')}
            >
              Transcript
            </button>
          </div>

          <div style={{ position: 'relative' }}>
            <Search
              size={15}
              style={{
                position: 'absolute',
                left: 10,
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--text-muted)',
              }}
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search chapters or transcript..."
              aria-label="Search chapters or transcript"
              style={{
                width: '100%',
                padding: '8px 10px 8px 32px',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--border-strong)',
                background: 'var(--bg-subtle)',
                color: 'var(--text-primary)',
                fontSize: '0.84rem',
              }}
            />
          </div>

          <div
            style={{
              maxHeight: 540,
              overflowY: 'auto',
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
              paddingRight: 4,
            }}
          >
            {rightTab === 'chapters' ? (
              filteredScenes.map((scene) => {
                const idx = scene.number - 1;
                const isActive = idx === activeSceneIdx;
                return (
                  <button
                    key={scene.id}
                    type="button"
                    onClick={() => jumpToScene(idx)}
                    style={{
                      textAlign: 'left',
                      padding: '10px 12px',
                      borderRadius: 'var(--radius-sm)',
                      border: `1px solid ${isActive ? 'var(--accent)' : 'var(--border-subtle)'}`,
                      background: isActive ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                      color: 'var(--text-primary)',
                      cursor: 'pointer',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginBottom: 3 }}>
                      <span style={{ fontWeight: 700, color: isActive ? 'var(--accent)' : 'var(--text-muted)' }}>
                        Scene {scene.number}
                      </span>
                      <span className="mono" style={{ color: 'var(--text-muted)' }}>
                        {formatTime(sceneStartTimes[idx] ?? 0)}
                      </span>
                    </div>
                    <div style={{ fontSize: '0.86rem', fontWeight: 600 }}>{scene.title}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      {scene.classRef}
                    </div>
                  </button>
                );
              })
            ) : (
              filteredScenes.map((scene) => {
                const idx = scene.number - 1;
                const isActive = idx === activeSceneIdx;
                return (
                  <div
                    key={scene.id}
                    onClick={() => jumpToScene(idx)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') jumpToScene(idx);
                    }}
                    style={{
                      padding: 12,
                      borderRadius: 'var(--radius-sm)',
                      border: `1px solid ${isActive ? 'var(--accent)' : 'var(--border-subtle)'}`,
                      background: isActive ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                      cursor: 'pointer',
                    }}
                  >
                    <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--accent)', marginBottom: 4 }}>
                      Scene {scene.number}: {scene.title}
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      {scene.narration}
                    </p>
                  </div>
                );
              })
            )}
          </div>
        </aside>
      </div>
    </motion.div>
  );
}
