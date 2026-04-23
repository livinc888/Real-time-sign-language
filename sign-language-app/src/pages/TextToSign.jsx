import React, { useState, useRef } from "react";
import { ArrowLeftIcon, PlayIcon, StopIcon } from "@heroicons/react/24/outline";

const TextToSign = () => {

  const [inputText, setInputText] = useState("");
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentLetter, setCurrentLetter] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [history, setHistory] = useState([]);

  const timerRef = useRef(null);
  const stoppedRef = useRef(false); // helps stop recursion safely

  const getASLImage = (letter) => {
    const lower = letter.toLowerCase();
    return `/asl_dataset/${lower}.jpeg`;
  };

  const handlePlay = () => {
    if (!inputText.trim()) return;

    clearTimeout(timerRef.current);

    stoppedRef.current = false;

    setHistory([]);
    setCurrentIndex(0);
    setIsPlaying(true);

    playNextLetter(0);
  };

  const playNextLetter = (index) => {

    if (stoppedRef.current) return;

    if (index >= inputText.length) {
      setIsPlaying(false);
      setCurrentLetter("");
      return;
    }

    const letter = inputText[index];

    if (letter !== " ") {
      const upper = letter.toUpperCase();
      setCurrentLetter(upper);
      setHistory((prev) => [...prev, upper]);
    }

    setCurrentIndex(index);

    timerRef.current = setTimeout(() => {
      playNextLetter(index + 1);
    }, 1500);
  };

  const handleStop = () => {

    stoppedRef.current = true;

    clearTimeout(timerRef.current);

    setIsPlaying(false);
    setCurrentLetter("");
    setCurrentIndex(0);
  };

  const handleInputChange = (e) => {

    const value = e.target.value.toUpperCase();

    setInputText(value);

    if (isPlaying) {
      handleStop();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center gap-3">
          <ArrowLeftIcon className="h-5 w-5 text-gray-700"/>
          <h1 className="text-xl font-semibold text-gray-900">
            Text to Sign
          </h1>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

          {/* TEXT INPUT */}
          <div className="bg-white rounded-lg shadow p-6">

            <h2 className="text-lg font-semibold mb-4">
              Text Input
            </h2>

            <textarea
              value={inputText}
              onChange={handleInputChange}
              placeholder="Enter text to convert to sign language..."
              className="w-full h-32 p-3 border rounded-md"
              maxLength={50}
            />

            <div className="flex justify-between items-center mt-4">

              <span className="text-sm text-gray-500">
                {inputText.length}/50 characters
              </span>

              <div className="flex gap-2">

                <button
                  onClick={handlePlay}
                  disabled={!inputText.trim() || isPlaying}
                  className="bg-blue-600 text-white px-4 py-2 rounded-md flex items-center gap-2"
                >
                  <PlayIcon className="h-4 w-4"/>
                  Play
                </button>

                {isPlaying && (
                  <button
                    onClick={handleStop}
                    className="bg-red-600 text-white px-4 py-2 rounded-md flex items-center gap-2"
                  >
                    <StopIcon className="h-4 w-4"/>
                    Stop
                  </button>
                )}

              </div>

            </div>

          </div>

          {/* SIGN DISPLAY */}
          <div className="bg-white rounded-lg shadow p-6">

            <h2 className="text-lg font-semibold mb-4">
              Sign Language Display
            </h2>

            <div className="flex items-center justify-center h-64 bg-gray-100 rounded-lg">

              {currentLetter ? (

                <div className="text-center">

                  <img
                    src={getASLImage(currentLetter)}
                    alt={currentLetter}
                    className="w-40 h-40 rounded-lg mx-auto mb-3"
                    onError={(e)=>{
                      e.target.style.display="none";
                    }}
                  />

                  <div className="text-3xl font-bold">
                    {currentLetter}
                  </div>

                </div>

              ) : (

                <div className="text-gray-500">
                  Enter text and click Play
                </div>

              )}

            </div>

          </div>

        </div>

        {/* HISTORY */}
        {history.length > 0 && (

          <div className="mt-8 bg-white rounded-lg shadow p-6">

            <h2 className="text-lg font-semibold mb-4">
              Sign History
            </h2>

            <div className="flex flex-wrap gap-4">

              {history.map((letter, index) => (

                <div key={index} className="text-center">

                  <img
                    src={getASLImage(letter)}
                    alt={letter}
                    className="w-16 h-16"
                    onError={(e)=>{
                      e.target.style.display="none";
                    }}
                  />

                  <p className="font-bold">
                    {letter}
                  </p>

                </div>

              ))}

            </div>

          </div>

        )}

      </main>

    </div>
  );
};

export default TextToSign;