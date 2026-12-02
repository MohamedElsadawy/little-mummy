import { useRef, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Pause } from "lucide-react";

export default function HeroVideo() {
  const videoRef = useRef(null);
  const sectionRef = useRef(null);

  const [isPlaying, setIsPlaying] = useState(true);
  const [showControls, setShowControls] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [pausedByUser, setPausedByUser] = useState(false);
  const [isVideoReady, setIsVideoReady] = useState(false);
  const [bufferProgress, setBufferProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [volume, setVolume] = useState(0.7);
  const [isMuted, setIsMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const clickTimeout = useRef(null);

  const scrollToContent = () => {
    const nextSection = document.getElementById("subscribe");
    if (nextSection) {
      nextSection.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const timeUpdate = () => setCurrentTime(video.currentTime);
    const loadedMeta = () => setDuration(video.duration);

    video.addEventListener("timeupdate", timeUpdate);
    video.addEventListener("loadedmetadata", loadedMeta);

    return () => {
      video.removeEventListener("timeupdate", timeUpdate);
      video.removeEventListener("loadedmetadata", loadedMeta);
    };
  }, []);

  /* ===============================
     Play / Pause
  =============================== */
  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      video.play();
      setIsPlaying(true);
      setPausedByUser(false);
    } else {
      video.pause();
      setIsPlaying(false);
      setPausedByUser(true);
    }
  };

  /* ===============================
     Progress Ring Logic
  =============================== */
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const updateProgress = () => {
      if (video.duration) {
        setProgress(video.currentTime / video.duration);
      }
    };

    video.addEventListener("timeupdate", updateProgress);
    video.addEventListener("loadeddata", () => setIsLoading(false));

    return () => {
      video.removeEventListener("timeupdate", updateProgress);
    };
  }, []);

  useEffect(() => {
    if (showControls) {
      const t = setTimeout(() => setShowControls(false), 2000);
      return () => clearTimeout(t);
    }
  }, [showControls]);

  /* ===============================
     Pause on Scroll Away
  =============================== */
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        const video = videoRef.current;
        if (!video) return;

        // خرج من الهيرو
        if (!entry.isIntersecting) {
          video.pause();
          setIsPlaying(false);
        }

        // رجع للهيرو
        if (entry.isIntersecting && !pausedByUser) {
          // video.play();
          setIsPlaying(true);
        }
      },
      { threshold: 0.5 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, [pausedByUser]);

  useEffect(() => {
    const handleActivity = () => {
      setShowControls(true);
    };

    window.addEventListener("mousemove", handleActivity);
    window.addEventListener("scroll", handleActivity, { passive: true });
    window.addEventListener("touchstart", handleActivity);
    window.addEventListener("keydown", handleActivity);

    return () => {
      window.removeEventListener("mousemove", handleActivity);
      window.removeEventListener("scroll", handleActivity);
      window.removeEventListener("touchstart", handleActivity);
      window.removeEventListener("keydown", handleActivity);
    };
  }, []);

  useEffect(() => {
    const onChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  /* ===============================
     SVG Progress Ring
  =============================== */
  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - progress);
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleCanPlayThrough = () => {
      setIsVideoReady(true);
      // video.play();
      setIsPlaying(true);
    };

    const handleProgress = () => {
      try {
        if (video.buffered.length > 0 && video.duration) {
          const bufferedEnd = video.buffered.end(video.buffered.length - 1);
          const percent = (bufferedEnd / video.duration) * 100;
          setBufferProgress(percent);
        }
        // eslint-disable-next-line no-empty
      } catch (e) {}
    };

    video.addEventListener("canplaythrough", handleCanPlayThrough);
    video.addEventListener("progress", handleProgress);

    return () => {
      video.removeEventListener("canplaythrough", handleCanPlayThrough);
      video.removeEventListener("progress", handleProgress);
    };
  }, []);

  const handleSeek = (e) => {
    const video = videoRef.current;
    if (!video) return;

    const time = (e.target.value / 100) * duration;
    video.currentTime = time;
    setCurrentTime(time);
  };
  // audio control
  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  const changeVolume = (e) => {
    const video = videoRef.current;
    if (!video) return;

    const vol = e.target.value;
    video.volume = vol;
    video.muted = vol === 0;
    setVolume(vol);
    setIsMuted(video.muted);
  };

  const triggerControls = () => {
    setShowControls(true);
  };
  // full screen controler
  const toggleFullscreen = () => {
    const video = videoRef.current;
    const section = sectionRef.current;
    if (!video || !section) return;

    // iOS Safari
    if (video.webkitEnterFullscreen) {
      video.webkitEnterFullscreen();
      return;
    }

    // Normal browsers
    if (!document.fullscreenElement) {
      section.requestFullscreen?.();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen?.();
      setIsFullscreen(false);
    }
  };

  const handleClick = () => {
    triggerControls();

    if (clickTimeout.current) {
      // Double click
      clearTimeout(clickTimeout.current);
      clickTimeout.current = null;
      toggleFullscreen();
    } else {
      // Single click (wait to see if another click comes)
      clickTimeout.current = setTimeout(() => {
        togglePlay();
        clickTimeout.current = null;
      }, 220);
    }
  };

  return (
    <section
      ref={sectionRef}
      className="
  relative w-full overflow-hidden
  md:min-h-screen
"
      onClick={handleClick}
      onMouseMove={triggerControls}
      onTouchStart={triggerControls}
    >
      {/* Skeleton */}
      <AnimatePresence>
        {!isVideoReady && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0 z-30 bg-neutral-900 flex flex-col items-center justify-center"
          >
            {/* Spinner */}
            <div className="w-14 h-14 border-4 border-white/20 border-t-white rounded-full animate-spin mb-4" />

            {/* Buffer Text */}
            <p className="text-white/70 text-sm">
              Loading video… {Math.round(bufferProgress)}%
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Video */}
      <video
        ref={videoRef}
        src="/hero/intro.mp4"
        autoPlay
        playsInline
        preload="auto"
        className="
    w-full h-full
    object-contain
    md:absolute md:inset-0
    md:object-cover
  "
      />

      <AnimatePresence>
        {showControls && isVideoReady && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.25 }}
            className="absolute bottom-4 left-1/2 -translate-x-1/2 w-[95%] md:w-[80%] bg-black/60 backdrop-blur-md rounded-xl px-4 py-3 z-20"
          >
            {/* Timeline */}
            <input
              type="range"
              min="0"
              max="100"
              value={duration ? (currentTime / duration) * 100 : 0}
              onChange={handleSeek}
              className="w-full accent-white mb-2"
            />

            <div className="flex items-center justify-between gap-4 text-white">
              {/* Play / Pause */}
              <button onClick={togglePlay}>
                {isPlaying ? <Pause size={20} /> : <Play size={20} />}
              </button>

              {/* Time */}
              <span className="text-xs opacity-70">
                {Math.floor(currentTime)} / {Math.floor(duration)} sec
              </span>

              {/* Volume */}
              <div className="flex items-center gap-2">
                <button onClick={toggleMute}>{isMuted ? "🔇" : "🔊"}</button>
                <button onClick={toggleFullscreen}>
                  {isFullscreen ? "⤢" : "⛶"}
                </button>

                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={volume}
                  onChange={changeVolume}
                  className="w-20 accent-white"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/20 pointer-events-none" />

      {/* Center Controls */}
      <AnimatePresence>
        {(showControls || !isPlaying) && !isLoading && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none"
          >
            <div className="relative w-24 h-24 flex items-center justify-center">
              {/* Progress Ring */}
              <svg className="absolute w-full h-full rotate-[-90deg]">
                <circle
                  cx="50%"
                  cy="50%"
                  r={radius}
                  stroke="rgba(255,255,255,0.2)"
                  strokeWidth="4"
                  fill="none"
                />
                <circle
                  cx="50%"
                  cy="50%"
                  r={radius}
                  stroke="#fff"
                  strokeWidth="4"
                  fill="none"
                  strokeDasharray={circumference}
                  strokeDashoffset={offset}
                  strokeLinecap="round"
                />
              </svg>

              {/* Play / Pause Icon */}
              <div className="bg-black/50 backdrop-blur-md p-4 rounded-full text-white shadow-lg">
                {isPlaying ? <Pause size={28} /> : <Play size={28} />}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
