import React, { useState, useEffect, useRef, useCallback } from "react";
import axios from "axios";
import { useLang } from "./i18n";

const SAMPLES = Array.from({ length: 13 }, (_, i) => i + 1);

const prettyLabel = (label = "") =>
  label.replace(/[_-]+/g, " ").replace(/\s+/g, " ").trim();

// Translate known potato classes; fall back to the raw label otherwise
const diseaseLabel = (cls, t) => {
  const c = (cls || "").toLowerCase();
  if (c.includes("healthy")) return t.labels.healthy;
  if (c.includes("early")) return t.labels.early;
  if (c.includes("late")) return t.labels.late;
  return prettyLabel(cls);
};

export const ImageUpload = () => {
  const { t } = useLang();

  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedSample, setSelectedSample] = useState(null);
  // Either a raw server message (string) or { key } pointing at t.errors
  const [error, setError] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [cameraOpen, setCameraOpen] = useState(false);

  const inputRef = useRef(null);
  const cameraInputRef = useRef(null);
  const videoRef = useRef(null);
  const streamRef = useRef(null);

  const url = process.env.REACT_APP_API_URL;

  // Free object URLs when the preview changes or the component unmounts
  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  const stopStream = useCallback(() => {
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
  }, []);

  // Attach the camera stream once the <video> element is mounted
  useEffect(() => {
    if (cameraOpen && videoRef.current && streamRef.current) {
      videoRef.current.srcObject = streamRef.current;
      videoRef.current.play().catch(() => {});
    }
  }, [cameraOpen]);

  // Release the camera if the component unmounts
  useEffect(() => stopStream, [stopStream]);

  const stopCamera = () => {
    stopStream();
    setCameraOpen(false);
  };

  const setFile = (file, sampleNumber = null) => {
    setSelectedFile(file);
    setPreview(URL.createObjectURL(file));
    setSelectedSample(sampleNumber);
    setData(null);
    setError(null);
  };

  const openCamera = async () => {
    setError(null);

    // No live camera API (or insecure context): use the native camera/file picker
    if (!navigator.mediaDevices?.getUserMedia) {
      cameraInputRef.current?.click();
      return;
    }

    try {
      streamRef.current = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: "environment" } },
        audio: false,
      });
      setCameraOpen(true);
    } catch (err) {
      if (err.name === "NotAllowedError") {
        setError({ key: "camBlocked" });
      } else {
        cameraInputRef.current?.click();
      }
    }
  };

  const takePhoto = () => {
    const video = videoRef.current;
    if (!video || !video.videoWidth) return;

    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    canvas.getContext("2d").drawImage(video, 0, 0);

    canvas.toBlob(
      (blob) => {
        if (!blob) {
          setError({ key: "captureFail" });
          return;
        }
        stopCamera();
        setFile(new File([blob], "photo.jpg", { type: "image/jpeg" }));
      },
      "image/jpeg",
      0.92
    );
  };

  const selectSample = async (number) => {
    try {
      setError(null);
      const response = await fetch(`/samples/${number}.avif`);
      if (!response.ok) throw new Error("sample");
      const blob = await response.blob();
      setFile(new File([blob], `${number}.avif`, { type: "image/avif" }), number);
    } catch {
      setError({ key: "sampleLoad" });
    }
  };

  const onSelectFile = (event) => {
    const file = event.target.files?.[0];
    if (file) setFile(file);
  };

  const onDrop = (event) => {
    event.preventDefault();
    setIsDragging(false);
    const file = event.dataTransfer.files?.[0];
    if (file && file.type.startsWith("image/")) setFile(file);
    else setError({ key: "dropImage" });
  };

  // Convert to JPEG so the Flask side doesn't need AVIF support
  const convertToJpeg = async (file) => {
    const bitmap = await createImageBitmap(file);
    const canvas = document.createElement("canvas");
    canvas.width = bitmap.width;
    canvas.height = bitmap.height;
    canvas.getContext("2d").drawImage(bitmap, 0, 0);
    bitmap.close();

    return new Promise((resolve, reject) => {
      canvas.toBlob(
        (blob) => (blob ? resolve(blob) : reject(new Error("convert"))),
        "image/jpeg",
        0.92
      );
    });
  };

  const predict = async () => {
    if (!selectedFile) return;
    setIsLoading(true);
    setError(null);
    setData(null);

    try {
      let jpegBlob;
      try {
        jpegBlob = await convertToJpeg(selectedFile);
      } catch {
        setError({ key: "convert" });
        return;
      }

      const formData = new FormData();
      formData.append("file", jpegBlob, "image.jpg");

      const response = await axios.post(url, formData, {
        headers: { Accept: "application/json" },
      });
      setData(response.data);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.error || { key: "predict" });
    } finally {
      setIsLoading(false);
    }
  };

  const clearData = () => {
    setSelectedFile(null);
    setPreview(null);
    setSelectedSample(null);
    setData(null);
    setError(null);
    if (inputRef.current) inputRef.current.value = "";
    if (cameraInputRef.current) cameraInputRef.current.value = "";
  };

  const errorText =
    error && (typeof error === "string" ? error : t.errors[error.key]);
  const confidence = data
    ? Math.min(100, Math.max(0, Number(data.confidence)))
    : 0;
  const isHealthy = data?.class?.toLowerCase().includes("healthy");

  return (
    <div className="flex w-full flex-col gap-5">
      <div>
        <h2 className="text-xl font-semibold">{t.scanTitle}</h2>
        <p className="mt-1 text-sm text-white/70">{t.scanSub}</p>
      </div>

      {/* Dropzone / camera / preview */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={onDrop}
        className={`relative flex min-h-[180px] items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed transition sm:min-h-[220px]
          ${isDragging ? "border-lime-300 bg-lime-300/10" : "border-white/25 bg-black/20"}`}
      >
        {cameraOpen ? (
          <div className="relative w-full">
            <video
              ref={videoRef}
              playsInline
              muted
              className="max-h-[320px] min-h-[220px] w-full bg-black object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-4 bg-gradient-to-t from-black/70 to-transparent p-4">
              <button
                type="button"
                onClick={stopCamera}
                className="rounded-full border border-white/40 bg-black/30 px-4 py-2 text-sm transition hover:bg-black/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-lime-300"
              >
                {t.cancel}
              </button>
              <button
                type="button"
                onClick={takePhoto}
                aria-label={t.capture}
                className="h-14 w-14 rounded-full border-4 border-white bg-white/80 transition hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-lime-300"
              />
            </div>
          </div>
        ) : preview ? (
          <>
            <img
              src={preview}
              alt={t.selectedAlt}
              className="max-h-[240px] w-full object-contain sm:max-h-[320px]"
            />
            {isLoading && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm">
                <div className="flex items-center gap-3 text-sm">
                  <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-lime-300" />
                  {t.analyzing}
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="flex flex-col items-center gap-4 p-4 text-center text-sm text-white/80 sm:p-6">
            <svg className="h-10 w-10 text-lime-200" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 16V4m0 0L8 8m4-4 4 4" />
              <path d="M4 16v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
            </svg>
            <p>
              {t.addPhoto}
              <span className="hidden sm:inline">{t.dragHint}</span>
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              <button
                type="button"
                onClick={openCamera}
                disabled={isLoading}
                className="flex items-center gap-2 rounded-xl bg-lime-300 px-4 py-2.5 font-semibold text-emerald-950 transition hover:bg-lime-200 disabled:opacity-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3 8a2 2 0 0 1 2-2h2l1.5-2h7L17 6h2a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8Z" />
                  <circle cx="12" cy="13" r="3.5" />
                </svg>
                {t.takePhoto}
              </button>
              <button
                type="button"
                onClick={() => inputRef.current?.click()}
                disabled={isLoading}
                className="rounded-xl border border-white/30 px-4 py-2.5 font-semibold text-white transition hover:bg-white/10 disabled:opacity-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-lime-300"
              >
                {t.upload}
              </button>
            </div>
          </div>
        )}

        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          onChange={onSelectFile}
          disabled={isLoading}
          className="hidden"
        />
        <input
          ref={cameraInputRef}
          type="file"
          accept="image/*"
          capture="environment"
          onChange={onSelectFile}
          disabled={isLoading}
          className="hidden"
        />
      </div>

      {/* Actions */}
      {preview && !data && (
        <div className="flex flex-col gap-3 sm:flex-row">
          <button
            onClick={predict}
            disabled={isLoading}
            className="rounded-xl bg-lime-300 py-3 font-semibold text-emerald-950 transition hover:bg-lime-200 disabled:opacity-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-white sm:flex-1"
          >
            {isLoading ? t.analyzingBtn : t.diagnose}
          </button>
          <button
            onClick={clearData}
            disabled={isLoading}
            className="rounded-xl border border-white/25 px-4 py-3 text-sm transition hover:bg-white/10 disabled:opacity-50"
          >
            {t.clear}
          </button>
        </div>
      )}

      {/* Error */}
      {errorText && (
        <p role="alert" className="rounded-xl border border-red-300/30 bg-red-500/15 px-4 py-3 text-sm text-red-100">
          {errorText}
        </p>
      )}

      {/* Result */}
      {data && (
        <div className="rounded-2xl border border-white/20 bg-white/90 p-5 text-gray-900 shadow-lg">
          <p className="text-xs text-gray-500">{t.diagnosis}</p>
          <p className="mt-1 flex items-center gap-2 break-words text-xl font-semibold capitalize sm:text-2xl">
            <span
              className={`h-3 w-3 shrink-0 rounded-full ${isHealthy ? "bg-emerald-500" : "bg-amber-500"}`}
              aria-hidden="true"
            />
            {diseaseLabel(data.class, t)}
          </p>

          <div className="mt-4">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">{t.confidence}</span>
              <span dir="ltr" className="font-semibold">
                {confidence.toFixed(2)}%
              </span>
            </div>
            <div className="mt-1 h-2 overflow-hidden rounded-full bg-gray-200">
              <div
                className={`h-full rounded-full transition-all duration-700 ${isHealthy ? "bg-emerald-500" : "bg-amber-500"}`}
                style={{ width: `${confidence}%` }}
              />
            </div>
          </div>

          <button
            onClick={clearData}
            className="mt-5 w-full rounded-xl bg-emerald-900 py-2.5 font-semibold text-white transition hover:bg-emerald-800"
          >
            {t.scanAnother}
          </button>
        </div>
      )}

      {/* Samples */}
      <div>
        <p className="mb-2 text-sm text-white/70">{t.orSample}</p>
        <div className="flex snap-x gap-2 overflow-x-auto pb-2">
          {SAMPLES.map((number) => (
            <button
              key={number}
              onClick={() => selectSample(number)}
              disabled={isLoading}
              aria-label={t.sampleAria(number)}
              className={`h-14 w-14 shrink-0 snap-start overflow-hidden rounded-xl border-2 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-lime-300 sm:h-16 sm:w-16
                ${selectedSample === number ? "border-lime-300" : "border-white/20 hover:border-white/60"}`}
            >
              <img
                src={`/samples/${number}.avif`}
                alt=""
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};