import { useEffect, useState } from "react";

export default function App() {
  const sorryMessages = [
    "sorry chinni thalli 😔",
    "sorry bujjithalli 😔",
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  // Change message every 1 second (infinite)
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % sorryMessages.length);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="container">
      {/* Highlighted SORRY */}
      <h2 className="title">For U Bujjodu....</h2>
      <h1 className="sorry-title">SORRY 😔</h1>

      {/* Infinite changing sorry text */}
      <p className="sorry-text">
        {sorryMessages[currentIndex]}
      </p>

      {/* Rose Image */}
      <img
        src="https://static.vecteezy.com/system/resources/previews/041/493/805/non_2x/ai-generated-vibrant-red-roses-bouquet-png.png"
        alt="Sorry Roses"
        className="rose"
      />

      {/* Bold ending text */}
      <div className="ending">
        <b>"kshaminchey chinni thalli"</b>
        <b>"prayaschitham chesukunta"</b>
      </div>
    </div>
  );
}
