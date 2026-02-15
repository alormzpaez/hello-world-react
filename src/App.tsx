import { useRef, useState } from 'react'
import './App.css'

function App() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [photo, setPhoto] = useState<string | null>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);

  const startCamera = async () => {
    console.log("mediaDevices:", navigator.mediaDevices);

    if (!navigator.mediaDevices) {
      alert("mediaDevices no está disponible");
      return;
    }

    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: true,
      });

      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }

      setStream(mediaStream);
    } catch (error) {
      console.error("Error al acceder a la cámara:", error);
      alert("No se pudo acceder a la cámara");
    }
  };

  const takePhoto = () => {
    if (!videoRef.current || !canvasRef.current) return;

    const video = videoRef.current;
    const canvas = canvasRef.current;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const context = canvas.getContext("2d");
    context?.drawImage(video, 0, 0, canvas.width, canvas.height);

    const imageData = canvas.toDataURL("image/png");
    setPhoto(imageData);
  };

  const stopCamera = () => {
    stream?.getTracks().forEach((track) => track.stop());
  };

  return (
    <>
      <div style={{ textAlign: "center" }}>
        <h1>Hello World 📸</h1>

        <button onClick={startCamera}>Abrir Cámara</button>
        <button onClick={takePhoto}>Tomar Foto</button>
        <button onClick={stopCamera}>Cerrar Cámara</button>

        <div>
          <video
            ref={videoRef}
            autoPlay
            playsInline
            style={{ width: "300px", marginTop: "20px" }}
          />
        </div>

        <canvas ref={canvasRef} style={{ display: "none" }} />

        {photo && (
          <div>
            <h3>Miniatura:</h3>
            <img src={photo} alt="captura" width="150" />
          </div>
        )}
      </div>
    </>
  )
}

export default App
