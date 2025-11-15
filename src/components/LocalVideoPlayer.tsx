"use client"

import { useState } from "react"

export default function LocalVideoPlayer({
  videoPath,
  onVideoComplete,
  onNextClicked,
}: any) {

  const [isFinished, setIsFinished] = useState(false)

  const handleEnded = () => {
    setIsFinished(true)
    if (onVideoComplete) onVideoComplete()
  }

  return (
    <div className="space-y-4">
      <video
        src={videoPath}
        controls
        className="w-full rounded-lg"
        onEnded={handleEnded}
      />

      {isFinished && (
        <button
          onClick={onNextClicked}
          className="bg-indigo-600 text-white px-4 py-2 rounded-lg"
        >
          Lanjut ke Kuis →
        </button>
      )}
    </div>
  )
}
