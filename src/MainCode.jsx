import { useEffect, useState } from "react";

export default function App() {
  const sorryMessages = [
    "sorry chinni thalli 😔",
    "sorry bujjithalli 😔",
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % sorryMessages.length);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="page">
      {/* LEFT CONTENT */}
      <div className="content">
        <h1 className="sorry-title">SORRY 😔</h1>

        <p className="sorry-text">
          {sorryMessages[currentIndex]}
        </p>

        <img
          src="https://static.vecteezy.com/system/resources/previews/041/493/805/non_2x/ai-generated-vibrant-red-roses-bouquet-png.png"
          alt="Sorry Roses"
          className="rose"
        />

        <div className="ending">
          <b>"kshaminchey chinni thalli"</b>
          <b>"prayaschitham chesukunta"</b>
        </div>
      </div>

      {/* RIGHT IMAGE */}
      <div className="image-box">
        <img
          src="/mnt/data/1dd67209-faad-4c9c-abee-c0b084ca6e09.JPG"
          alt="Memory"
          className="couple-img"
        />
      </div>
    </div>
  );
}
