import React, { useState, useRef } from "react";

export default function RecordingsPage({ owner }) {
  const [recording, setRecording] = useState(false);
  const [blob, setBlob] = useState(null);
  const [previewURL, setPreviewURL] = useState(null);
  const [recCount, setRecCount] = useState(0);
  const [showConfirm, setShowConfirm] = useState(false);

  const mediaRecorderRef = useRef(null);
  const chunksRef = useRef([]);
  const mimeRef = useRef("audio/webm");

  const startRec = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const mimeType = MediaRecorder.isTypeSupported("audio/webm;codecs=opus")
      ? "audio/webm;codecs=opus"
      : "audio/webm";
    mimeRef.current = mimeType;

    const mr = new MediaRecorder(stream, { mimeType });
    mediaRecorderRef.current = mr;
    chunksRef.current = [];
    mr.ondataavailable = (e) => {
      if (e.data.size > 0) chunksRef.current.push(e.data);
    };
    mr.onstop = () => {
      const b = new Blob(chunksRef.current, { type: mimeRef.current });
      setBlob(b);
      setPreviewURL(URL.createObjectURL(b));
      setShowConfirm(true);
    };
    mr.start();
    setRecording(true);
  };

  const stopRec = () => {
    mediaRecorderRef.current?.stop();
    setRecording(false);
  };

  const resetRec = () => {
    setBlob(null);
    setPreviewURL(null);
    setShowConfirm(false);
  };

  const uploadRecToBackend = async () => {
    if (!blob) return;
    const ext = mimeRef.current.split("/")[1] || "webm";
    const fileName = `rec_${new Date()
      .toISOString()
      .replace(/[:.]/g, "-")}.${ext}`;
    const formData = new FormData();
    formData.append("file", blob, fileName);
    formData.append("username", owner);

    const token = localStorage.getItem("token");

    const res = await fetch("http://localhost:5000/upload_recording", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    });

    const data = await res.json();
    alert(data.message);
    resetRec();
    setRecCount(0);
  };

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Rekaman Suara</h1>

      {!recording && !blob && (
        <button
          onClick={startRec}
          className="px-4 py-2 rounded-lg bg-emerald-600 text-white"
        >
          🎤 Mulai Rekam
        </button>
      )}

      {recording && (
        <button
          onClick={stopRec}
          className="px-4 py-2 rounded-lg bg-rose-600 text-white"
        >
          ⏹ Stop Rekaman
        </button>
      )}

      {previewURL && (
        <div className="mt-4">
          <audio controls src={previewURL}></audio>
        </div>
      )}

      {showConfirm && (
        <div className="mt-4 p-4 bg-gray-700 rounded-xl text-center">
          <p className="mb-3">
            Apakah mau kirim rekaman ini ke pelatih atau rekam ulang?
          </p>
          <div className="flex justify-center gap-3">
            <button
              onClick={uploadRecToBackend}
              className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white"
            >
              ✅ Kirim ke Pelatih
            </button>
            <button
              onClick={() => {
                if (recCount < 1) {
                  resetRec();
                  setRecCount(recCount + 1);
                } else {
                  alert(
                    "Kesempatan rekam ulang sudah habis. Harus kirim ke pelatih."
                  );
                }
              }}
              className={`px-4 py-2 rounded-lg ${
                recCount < 1
                  ? "bg-rose-600 hover:bg-rose-700"
                  : "bg-gray-500 cursor-not-allowed"
              } text-white`}
              disabled={recCount >= 1}
            >
              🔁 Rekam Ulang
            </button>
          </div>
          <p className="mt-2 text-sm text-gray-300">
            Kesempatan rekam ulang: {1 - recCount} kali tersisa
          </p>
        </div>
      )}
    </div>
  );
}
