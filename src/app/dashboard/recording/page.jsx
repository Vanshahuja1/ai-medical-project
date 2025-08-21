"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent } from "@/components/ui/card"
import { Mic, MicOff, Play, Pause, Square } from "lucide-react"

export default function RecordingPage() {
  const [recordingState, setRecordingState] = useState({
    isRecording: false,
    isPaused: false,
    duration: 0,
    language: "",
  })

  const [mediaRecorder, setMediaRecorder] = useState(null)
  const [audioChunks, setAudioChunks] = useState([])
  const intervalRef = useRef(null)

  const languages = [
    { value: "en-US", label: "English (US)" },
    { value: "en-GB", label: "English (UK)" },
    { value: "es-ES", label: "Spanish" },
    { value: "fr-FR", label: "French" },
    { value: "de-DE", label: "German" },
    { value: "it-IT", label: "Italian" },
    { value: "pt-BR", label: "Portuguese" },
    { value: "zh-CN", label: "Chinese (Mandarin)" },
    { value: "ja-JP", label: "Japanese" },
    { value: "ko-KR", label: "Korean" },
  ]

  // Format duration to MM:SS:MS
  const formatDuration = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    const ms = Math.floor((seconds % 1) * 100)
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}:${ms.toString().padStart(2, "0")}`
  }

  // Start timer
  const startTimer = () => {
    intervalRef.current = setInterval(() => {
      setRecordingState((prev) => ({
        ...prev,
        duration: prev.duration + 0.1,
      }))
    }, 100)
  }

  // Stop timer
  const stopTimer = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
  }

  // Initialize media recorder
  const initializeMediaRecorder = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const recorder = new MediaRecorder(stream)

      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          setAudioChunks((prev) => [...prev, event.data])
        }
      }

      recorder.onstop = () => {
        // Handle recording stop
        console.log("Recording stopped")
      }

      setMediaRecorder(recorder)
      return recorder
    } catch (error) {
      console.error("Error accessing microphone:", error)
      alert("Unable to access microphone. Please check your permissions.")
      return null
    }
  }

  // Start recording
  const startRecording = async () => {
    if (!recordingState.language) {
      alert("Please select a language before starting the recording.")
      return
    }

    let recorder = mediaRecorder
    if (!recorder) {
      recorder = await initializeMediaRecorder()
      if (!recorder) return
    }

    recorder.start()
    setRecordingState((prev) => ({
      ...prev,
      isRecording: true,
      isPaused: false,
    }))
    startTimer()
  }

  // Pause recording
  const pauseRecording = () => {
    if (mediaRecorder && recordingState.isRecording) {
      mediaRecorder.pause()
      setRecordingState((prev) => ({
        ...prev,
        isPaused: true,
      }))
      stopTimer()
    }
  }

  // Resume recording
  const resumeRecording = () => {
    if (mediaRecorder && recordingState.isPaused) {
      mediaRecorder.resume()
      setRecordingState((prev) => ({
        ...prev,
        isPaused: false,
      }))
      startTimer()
    }
  }

  // Stop recording
  const stopRecording = () => {
    if (mediaRecorder && recordingState.isRecording) {
      mediaRecorder.stop()
      setRecordingState({
        isRecording: false,
        isPaused: false,
        duration: 0,
        language: recordingState.language,
      })
      stopTimer()

      // Stop all tracks to release microphone
      mediaRecorder.stream.getTracks().forEach((track) => track.stop())
    }
  }

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stopTimer()
      if (mediaRecorder) {
        mediaRecorder.stream.getTracks().forEach((track) => track.stop())
      }
    }
  }, [mediaRecorder])

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <div className="w-full max-w-2xl space-y-8">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold text-medical-text-primary">Start recording your consultation</h1>
        </div>

        {/* Language Selection */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-medical-text-secondary">Language</label>
          <Select
            value={recordingState.language}
            onValueChange={(value) =>
              setRecordingState((prev) => ({
                ...prev,
                language: value,
              }))
            }
            disabled={recordingState.isRecording}
          >
            <SelectTrigger className="w-full h-12 text-base">
              <SelectValue placeholder="Select language for recording" />
            </SelectTrigger>
            <SelectContent>
              {languages.map((lang) => (
                <SelectItem key={lang.value} value={lang.value}>
                  {lang.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Recording Status */}
        <Card className="shadow-medical-lg">
          <CardContent className="p-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <div
                    className={`w-16 h-16 rounded-lg flex items-center justify-center ${
                      recordingState.isRecording
                        ? recordingState.isPaused
                          ? "bg-yellow-100"
                          : "bg-medical-primary"
                        : "bg-gray-100"
                    }`}
                  >
                    {recordingState.isRecording ? (
                      recordingState.isPaused ? (
                        <Pause className="h-8 w-8 text-yellow-600" />
                      ) : (
                        <Mic className="h-8 w-8 text-white animate-pulse-green" />
                      )
                    ) : (
                      <MicOff className="h-8 w-8 text-gray-400" />
                    )}
                  </div>
                  {recordingState.isRecording && !recordingState.isPaused && (
                    <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full animate-pulse"></div>
                  )}
                </div>
                <div>
                  <p className="text-lg font-semibold text-medical-text-primary">
                    {recordingState.isRecording
                      ? recordingState.isPaused
                        ? "Recording paused"
                        : "Recording in progress"
                      : "Ready to record"}
                  </p>
                  <p className="text-2xl font-mono text-medical-primary font-bold">
                    {formatDuration(recordingState.duration)}
                  </p>
                </div>
              </div>

              {/* Recording Controls */}
              {recordingState.isRecording && (
                <div className="flex items-center space-x-2">
                  {recordingState.isPaused ? (
                    <Button
                      onClick={resumeRecording}
                      size="sm"
                      className="bg-medical-primary hover:bg-medical-primary-dark text-white"
                    >
                      <Play className="h-4 w-4" />
                    </Button>
                  ) : (
                    <Button onClick={pauseRecording} size="sm" variant="outline">
                      <Pause className="h-4 w-4" />
                    </Button>
                  )}
                  <Button onClick={stopRecording} size="sm" variant="destructive">
                    <Square className="h-4 w-4" />
                  </Button>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Start Recording Button */}
        {!recordingState.isRecording && (
          <div className="text-center">
            <Button
              onClick={startRecording}
              size="lg"
              className="bg-medical-primary hover:bg-medical-primary-dark text-white px-12 py-4 text-lg font-semibold"
              disabled={!recordingState.language}
            >
              <Mic className="h-5 w-5 mr-2" />
              Start Recording
            </Button>
            {!recordingState.language && (
              <p className="text-sm text-medical-text-muted mt-2">Please select a language to start recording</p>
            )}
          </div>
        )}

        {/* Recording Instructions */}
        <Card className="bg-medical-secondary border-medical-border-light">
          <CardContent className="p-6">
            <h3 className="font-semibold text-medical-text-primary mb-3">Recording Tips:</h3>
            <ul className="space-y-2 text-sm text-medical-text-secondary">
              <li>• Ensure you're in a quiet environment for best audio quality</li>
              <li>• Speak clearly and at a normal pace</li>
              <li>• The recording will automatically transcribe your consultation</li>
              <li>• You can pause and resume recording as needed</li>
              <li>• Make sure your microphone permissions are enabled</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}