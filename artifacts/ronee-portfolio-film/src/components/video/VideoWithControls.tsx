import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, ChevronUp, Pause, Play, Repeat, Volume2, VolumeX } from 'lucide-react';
import VideoTemplate, { SCENE_DURATIONS } from './VideoTemplate';

function rotateDurations(start: number): Record<string, number> {
  const keys = Object.keys(SCENE_DURATIONS);
  const rotated: Record<string, number> = {};
  keys.forEach((_, index) => {
    const key = keys[(start + index) % keys.length];
    rotated[key] = SCENE_DURATIONS[key as keyof typeof SCENE_DURATIONS];
  });
  return rotated;
}

function usePlaybackControls() {
  const sceneKeys = useMemo(() => Object.keys(SCENE_DURATIONS), []);
  const [activeIndex, setActiveIndex] = useState(0);
  const [locked, setLocked] = useState(false);
  const [paused, setPaused] = useState(false);
  const [muted, setMuted] = useState(false);
  const [mountKey, setMountKey] = useState(0);
  const [tick, setTick] = useState(0);
  const durations = useMemo(() => {
    const key = sceneKeys[activeIndex];
    if (locked) return { [`${key}_r1`]: SCENE_DURATIONS[key as keyof typeof SCENE_DURATIONS], [`${key}_r2`]: SCENE_DURATIONS[key as keyof typeof SCENE_DURATIONS] };
    return rotateDurations(activeIndex);
  }, [activeIndex, locked, sceneKeys]);
  const onSceneChange = useCallback((raw: string) => {
    const base = raw.replace(/_r[12]$/, '');
    const index = sceneKeys.indexOf(base);
    if (index >= 0) setActiveIndex(index);
    setTick((value) => value + 1);
  }, [sceneKeys]);
  const jumpTo = useCallback((index: number) => {
    setActiveIndex(index);
    setPaused(false);
    setMountKey((value) => value + 1);
    setTick((value) => value + 1);
  }, []);
  const toggleLock = useCallback(() => {
    setLocked((value) => !value);
    setPaused(false);
    setMountKey((value) => value + 1);
    setTick((value) => value + 1);
  }, []);
  const totalDuration = Object.values(SCENE_DURATIONS).reduce((sum, value) => sum + value, 0);
  const activeStart = sceneKeys.slice(0, activeIndex).reduce((sum, key) => sum + SCENE_DURATIONS[key as keyof typeof SCENE_DURATIONS], 0);
  return {
    sceneKeys, activeIndex, locked, paused, muted, setMuted, mountKey, tick, durations, onSceneChange, jumpTo, toggleLock,
    togglePause: () => setPaused((value) => !value),
    totalDuration, activeStart,
    activeDuration: SCENE_DURATIONS[sceneKeys[activeIndex] as keyof typeof SCENE_DURATIONS],
  };
}

export default function VideoWithControls() {
  const isIframed = typeof window !== 'undefined' && window.self !== window.top;
  const controls = usePlaybackControls();
  const [collapsed, setCollapsed] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [tapPinned, setTapPinned] = useState(false);
  const sensorRef = useRef<HTMLDivElement | null>(null);
  const [elapsed, setElapsed] = useState(0);
  const elapsedBase = useRef(0);

  useEffect(() => {
    if (controls.paused) return undefined;
    const started = performance.now();
    const id = window.setInterval(() => setElapsed(elapsedBase.current + performance.now() - started), 70);
    return () => {
      window.clearInterval(id);
      elapsedBase.current += performance.now() - started;
    };
  }, [controls.paused, controls.tick]);

  useEffect(() => {
    setElapsed(0);
    elapsedBase.current = 0;
  }, [controls.tick]);

  useEffect(() => {
    if (!(collapsed && tapPinned)) return;
    const onDown = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' && !sensorRef.current?.contains(event.target as Node)) setTapPinned(false);
    };
    document.addEventListener('pointerdown', onDown);
    return () => document.removeEventListener('pointerdown', onDown);
  }, [collapsed, tapPinned]);

  const handleJump = useCallback((index: number) => {
    controls.jumpTo(index);
    const filePath = `src/components/video/Scene${index + 1}.tsx`;
    window.parent.postMessage({
      type: 'REPLIT_VIDEO_SCENE_SELECTED',
      payload: { sceneIndex: index, sceneCount: controls.sceneKeys.length, sceneTitle: `Shot ${String(index + 1).padStart(2, '0')}`, filePath, lineNumber: 1 },
    }, '*');
  }, [controls]);

  if (!isIframed) return <VideoTemplate />;
  const barVisible = !collapsed || hovering || tapPinned;
  const canonicalElapsed = Math.min(controls.totalDuration, controls.activeStart + Math.min(elapsed, controls.activeDuration));
  const format = (milliseconds: number) => {
    const seconds = Math.floor(Math.max(0, milliseconds) / 1000);
    return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
  };

  return (
    <div className="film-controls-shell">
      <VideoTemplate
        key={controls.mountKey}
        durations={controls.durations}
        loop
        paused={controls.paused}
        muted={controls.muted}
        onSceneChange={controls.onSceneChange}
      />
      <div
        ref={sensorRef}
        className="control-sensor"
        onPointerEnter={(event) => { if (event.pointerType === 'mouse') setHovering(true); }}
        onPointerLeave={(event) => { if (event.pointerType === 'mouse') setHovering(false); }}
        onPointerDown={(event) => { if (event.pointerType !== 'mouse' && collapsed) setTapPinned(true); }}
      >
        <div className="sensor-fill" aria-hidden="true" />
        <div className={`control-bar ${barVisible ? 'is-visible' : ''}`} aria-hidden={!barVisible}>
          <button className="control-icon" aria-label={controls.paused ? 'Play' : 'Pause'} title={controls.paused ? 'Play' : 'Pause'} onClick={controls.togglePause}>
            {controls.paused ? <Play /> : <Pause />}
          </button>
          <button className={`control-icon ${controls.locked ? 'control-active' : ''}`} aria-label="Toggle scene loop" title="Loop current shot" aria-pressed={controls.locked} onClick={controls.toggleLock}>
            <Repeat />
          </button>
          <button className="control-icon" aria-label={controls.muted ? 'Unmute' : 'Mute'} title={controls.muted ? 'Unmute' : 'Mute'} onClick={() => controls.setMuted((value) => !value)}>
            {controls.muted ? <VolumeX /> : <Volume2 />}
          </button>
          <span className="control-divider" />
          <div className="progress-segments">
            {controls.sceneKeys.map((key, index) => (
              <button key={key} aria-label={`Jump to shot ${index + 1}`} aria-current={controls.activeIndex === index ? 'true' : undefined} onClick={() => handleJump(index)}>
                <span style={{ width: controls.activeIndex === index ? `${Math.min(100, (elapsed / controls.activeDuration) * 100)}%` : controls.activeIndex > index ? '100%' : '0%' }} />
              </button>
            ))}
          </div>
          <span className="control-count">{controls.activeIndex + 1}/{controls.sceneKeys.length}</span>
          <span className="control-time">{format(canonicalElapsed)} / {format(controls.totalDuration)}</span>
          <button
            className="control-icon control-chevron"
            aria-label={collapsed ? 'Show controls' : 'Hide controls'}
            aria-expanded={!collapsed}
            onClick={() => {
              setCollapsed((value) => !value);
              setHovering(false);
              setTapPinned(false);
            }}
          >
            {collapsed ? <ChevronUp /> : <ChevronDown />}
          </button>
        </div>
      </div>
    </div>
  );
}
