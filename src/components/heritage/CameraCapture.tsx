/**
 * CameraCapture — live getUserMedia camera with capture / retake / upload.
 *
 * - Requests camera permission on mount.
 * - Falls back gracefully to file-upload if camera is unavailable.
 * - Stops all media tracks when unmounted, capturing, uploading, or switching cameras.
 * - Supports both desktop and mobile (uses `facingMode: environment` on mobile).
 */

import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Camera,
  RotateCcw,
  Upload,
  AlertTriangle,
  SwitchCamera,
  X,
} from 'lucide-react';
import { Button } from '../ui/Button';

type CameraState = 'requesting' | 'live' | 'captured' | 'no-camera' | 'error';
type CaptureSource = 'camera' | 'upload';

interface Props {
  onCapture: (blob: Blob, previewUrl: string) => void;
  onClose?: () => void;
}

function getCameraErrorMessage(err: unknown): string {
  const name =
    err instanceof DOMException
      ? err.name
      : typeof err === 'object' && err !== null && 'name' in err
        ? String((err as { name?: unknown }).name)
        : '';
  const msg = err instanceof Error ? err.message : String(err);

  if (
    name === 'NotAllowedError' ||
    name === 'PermissionDeniedError' ||
    msg.includes('NotAllowedError') ||
    msg.includes('Permission')
  ) {
    return 'Camera permission denied. Please allow camera access in your browser settings, or upload an image instead.';
  }
  if (
    name === 'NotFoundError' ||
    name === 'DevicesNotFoundError' ||
    msg.includes('NotFoundError') ||
    msg.includes('DevicesNotFound')
  ) {
    return 'No camera was found on this device. You can upload an image instead.';
  }
  if (
    name === 'NotReadableError' ||
    name === 'TrackStartError' ||
    msg.includes('NotReadableError') ||
    msg.includes('TrackStart')
  ) {
    return 'Camera is in use by another application. Close other camera apps and retry, or upload an image.';
  }
  if (name === 'SecurityError') {
    return 'Camera access requires HTTPS or localhost. You can upload an image instead.';
  }
  return msg ? `Camera unavailable: ${msg}` : 'Camera unavailable.';
}

export function CameraCapture({ onCapture, onClose }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const capturedBlobRef = useRef<Blob | null>(null);
  const previewUrlRef = useRef<string | null>(null);
  const mountedRef = useRef(true);
  const requestIdRef = useRef(0);

  const [state, setState] = useState<CameraState>('requesting');
  const [facingMode, setFacingMode] = useState<'environment' | 'user'>('environment');
  const [captureSource, setCaptureSource] = useState<CaptureSource>('camera');
  const [errorMsg, setErrorMsg] = useState('');
  const [captureError, setCaptureError] = useState('');
  const [preview, setPreview] = useState<string | null>(null);
  const [videoReady, setVideoReady] = useState(false);

  const stopStream = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setVideoReady(false);
  }, []);

  const clearPreview = useCallback(() => {
    if (previewUrlRef.current) {
      URL.revokeObjectURL(previewUrlRef.current);
      previewUrlRef.current = null;
    }
    capturedBlobRef.current = null;
    setPreview(null);
  }, []);

  // ── Start camera stream ──────────────────────────────────────────────────────
  const startCamera = useCallback(
    async (facing: 'environment' | 'user') => {
      const reqId = ++requestIdRef.current;
      stopStream();
      setCaptureError('');
      setErrorMsg('');
      setState('requesting');

      if (!navigator.mediaDevices?.getUserMedia) {
        setErrorMsg(
          'Camera access is unavailable in this browser or context. Open the site over localhost or HTTPS, or upload an image instead.',
        );
        setState('no-camera');
        return;
      }

      const requestStream = async (constraints: MediaStreamConstraints) =>
        navigator.mediaDevices.getUserMedia(constraints);

      try {
        let stream: MediaStream;
        try {
          stream = await requestStream({
            video: {
              facingMode: { ideal: facing },
              width: { ideal: 1280 },
              height: { ideal: 720 },
            },
            audio: false,
          });
        } catch (firstErr) {
          const errName =
            firstErr instanceof DOMException ? firstErr.name : '';
          if (
            errName === 'OverconstrainedError' ||
            errName === 'ConstraintNotSatisfiedError'
          ) {
            stream = await requestStream({ video: true, audio: false });
          } else {
            throw firstErr;
          }
        }

        // Discard stream if component unmounted or a newer camera request superseded this one.
        if (!mountedRef.current || reqId !== requestIdRef.current) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }

        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
        setState('live');
      } catch (err: unknown) {
        if (!mountedRef.current || reqId !== requestIdRef.current) return;
        setErrorMsg(getCameraErrorMessage(err));
        setState('no-camera');
      }
    },
    [stopStream],
  );

  // Attach stream & play whenever the live video view is active.
  useEffect(() => {
    const video = videoRef.current;
    const stream = streamRef.current;
    if (state === 'live' && video && stream) {
      if (video.srcObject !== stream) {
        video.srcObject = stream;
      }
      void video.play().catch(() => {
        // Ignore transient play interruptions when switching cameras or unmounting.
      });
    }
  }, [state]);

  // ── Mount / unmount ──────────────────────────────────────────────────────────
  useEffect(() => {
    mountedRef.current = true;
    void startCamera(facingMode);

    return () => {
      mountedRef.current = false;
      requestIdRef.current += 1;
      stopStream();
      clearPreview();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ── Capture still from video ─────────────────────────────────────────────────
  const capturePhoto = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas || !video.videoWidth || !video.videoHeight) {
      setCaptureError('Camera frame is not ready yet. Wait a moment and try again.');
      return;
    }

    setCaptureError('');
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      setCaptureError('Could not capture photo from camera.');
      return;
    }

    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    canvas.toBlob(
      (blob) => {
        if (!blob) {
          setCaptureError('Could not encode captured photo.');
          return;
        }
        clearPreview();
        const file = new File([blob], 'monument-capture.jpg', {
          type: 'image/jpeg',
        });
        const url = URL.createObjectURL(file);
        capturedBlobRef.current = file;
        previewUrlRef.current = url;
        setPreview(url);
        setCaptureSource('camera');
        setState('captured');
        stopStream();
      },
      'image/jpeg',
      0.92,
    );
  };

  // ── Retake ───────────────────────────────────────────────────────────────────
  const retake = () => {
    clearPreview();
    setCaptureError('');
    void startCamera(facingMode);
  };

  // ── File upload (inside camera flow or fallback) ─────────────────────────────
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setCaptureError('Please select a valid image file.');
      return;
    }

    setCaptureError('');
    requestIdRef.current += 1;
    stopStream();
    clearPreview();

    const url = URL.createObjectURL(file);
    capturedBlobRef.current = file;
    previewUrlRef.current = url;
    setPreview(url);
    setCaptureSource('upload');
    setState('captured');
  };

  // ── Flip camera (front/back) ─────────────────────────────────────────────────
  const flipCamera = () => {
    const next = facingMode === 'environment' ? 'user' : 'environment';
    setFacingMode(next);
    void startCamera(next);
  };

  // ── Confirm captured or uploaded image ───────────────────────────────────────
  const confirmCapture = () => {
    if (!preview || !capturedBlobRef.current) return;
    onCapture(capturedBlobRef.current, preview);
  };

  const canUseCamera = Boolean(navigator.mediaDevices?.getUserMedia);

  // ── Render ────────────────────────────────────────────────────────────────────
  return (
    <div className="relative w-full rounded-2xl overflow-hidden bg-stone-900 border border-stone-700">
      {/* Close button */}
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3 right-3 z-20 p-1.5 rounded-lg bg-black/60 text-stone-300 hover:text-white transition-colors"
          aria-label="Close camera"
        >
          <X className="h-4 w-4" />
        </button>
      )}

      {/* Hidden canvas for snapshot */}
      <canvas ref={canvasRef} className="hidden" aria-hidden="true" />

      {/* Live video view stays mounted outside AnimatePresence so videoRef is always ready */}
      <div className={state === 'live' ? 'block' : 'hidden'}>
        <div className="relative bg-black" style={{ aspectRatio: '4/3' }}>
          <video
            ref={videoRef}
            className={`w-full h-full object-cover ${facingMode === 'user' ? '-scale-x-100' : ''}`}
            autoPlay
            playsInline
            muted
            onLoadedMetadata={() => setVideoReady(true)}
            onCanPlay={() => setVideoReady(true)}
            aria-label="Live camera preview"
          />

          {/* Scan overlay corners */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute inset-6 border-2 border-yellow-500/40 rounded-2xl overflow-hidden">
              <div
                className="absolute left-0 right-0 h-0.5 bg-yellow-400/60"
                style={{
                  top: '50%',
                  boxShadow: '0 0 12px 2px rgba(251,191,36,0.5)',
                  animation: 'scanLine 2s ease-in-out infinite',
                }}
              />
            </div>
            {[
              'top-6 left-6 border-t-2 border-l-2 rounded-tl-lg',
              'top-6 right-6 border-t-2 border-r-2 rounded-tr-lg',
              'bottom-6 left-6 border-b-2 border-l-2 rounded-bl-lg',
              'bottom-6 right-6 border-b-2 border-r-2 rounded-br-lg',
            ].map((cls, i) => (
              <div key={i} className={`absolute w-6 h-6 border-yellow-400 ${cls}`} />
            ))}
          </div>

          {/* Hint text */}
          <div className="absolute bottom-4 left-0 right-0 text-center pointer-events-none">
            <p className="text-stone-300/80 text-xs drop-shadow">
              Point at a heritage monument
            </p>
          </div>
        </div>

        {captureError && (
          <p role="alert" className="px-4 py-2 bg-red-950/90 text-xs text-red-300 text-center">
            {captureError}
          </p>
        )}

        {/* Controls */}
        <div className="flex items-center justify-between px-6 py-4 bg-stone-950">
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="flex flex-col items-center gap-1 text-stone-400 hover:text-stone-200 transition-colors cursor-pointer"
            aria-label="Upload from device"
          >
            <Upload className="h-5 w-5" />
            <span className="text-[10px]">Upload</span>
          </button>

          <button
            type="button"
            onClick={capturePhoto}
            disabled={!videoReady}
            className="w-16 h-16 rounded-full bg-white flex items-center justify-center shadow-lg active:scale-95 transition-transform disabled:opacity-50 cursor-pointer"
            aria-label="Capture photo"
          >
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-yellow-400 to-yellow-600" />
          </button>

          <button
            type="button"
            onClick={flipCamera}
            className="flex flex-col items-center gap-1 text-stone-400 hover:text-stone-200 transition-colors cursor-pointer"
            aria-label="Flip camera"
          >
            <SwitchCamera className="h-5 w-5" />
            <span className="text-[10px]">Flip</span>
          </button>
        </div>
      </div>

      {/* Non-live states */}
      <AnimatePresence mode="wait">
        {state === 'requesting' && (
          <motion.div
            key="requesting"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center py-20 gap-4"
          >
            <div className="w-10 h-10 rounded-full border-2 border-yellow-500/30 border-t-yellow-500 animate-spin" />
            <p className="text-stone-400 text-sm">Requesting camera access…</p>
          </motion.div>
        )}

        {state === 'captured' && preview && (
          <motion.div
            key="captured"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="relative bg-black" style={{ aspectRatio: '4/3' }}>
              <img
                src={preview}
                alt={captureSource === 'upload' ? 'Uploaded monument preview' : 'Captured monument preview'}
                className="w-full h-full object-contain"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
            </div>

            <div className="flex flex-wrap gap-3 px-4 py-4 bg-stone-950">
              {captureSource === 'camera' ? (
                <Button
                  type="button"
                  variant="ghost"
                  className="flex-1 min-w-[120px]"
                  icon={<RotateCcw className="h-4 w-4" />}
                  onClick={retake}
                >
                  Retake
                </Button>
              ) : (
                <>
                  <Button
                    type="button"
                    variant="ghost"
                    className="flex-1 min-w-[120px]"
                    icon={<Upload className="h-4 w-4" />}
                    onClick={() => fileRef.current?.click()}
                  >
                    Choose Another
                  </Button>
                  {canUseCamera && (
                    <Button
                      type="button"
                      variant="ghost"
                      icon={<Camera className="h-4 w-4" />}
                      onClick={retake}
                    >
                      Camera
                    </Button>
                  )}
                </>
              )}

              <Button
                type="button"
                variant="gold"
                className="flex-1 min-w-[150px]"
                icon={<Camera className="h-4 w-4" />}
                onClick={confirmCapture}
              >
                Identify Monument
              </Button>
            </div>
          </motion.div>
        )}

        {(state === 'no-camera' || state === 'error') && (
          <motion.div
            key="no-camera"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center py-14 px-6 text-center gap-4"
          >
            <div className="w-14 h-14 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center justify-center">
              <AlertTriangle className="h-7 w-7 text-red-400" />
            </div>
            <div>
              <h3 className="text-stone-200 font-semibold mb-1">Camera Unavailable</h3>
              <p className="text-stone-400 text-sm leading-relaxed max-w-sm">
                {errorMsg}
              </p>
            </div>
            {captureError && (
              <p role="alert" className="text-xs text-red-300">
                {captureError}
              </p>
            )}
            <div className="flex flex-col gap-2 w-full max-w-xs">
              <Button
                type="button"
                variant="gold"
                className="w-full"
                icon={<Upload className="h-4 w-4" />}
                onClick={() => fileRef.current?.click()}
              >
                Upload Image Instead
              </Button>
              <Button
                type="button"
                variant="ghost"
                className="w-full"
                icon={<RotateCcw className="h-4 w-4" />}
                onClick={() => void startCamera(facingMode)}
              >
                Retry Camera
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hidden file input */}
      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFileUpload}
        aria-label="Upload image from device"
      />
    </div>
  );
}
