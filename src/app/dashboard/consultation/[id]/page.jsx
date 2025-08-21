"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Send, Paperclip, Mic } from "lucide-react"
import { useParams } from "next/navigation"
import Link from "next/link"

export default function ConsultationTranscriptPage() {
  const params = useParams()
  const [messages, setMessages] = useState([])
  const [newMessage, setNewMessage] = useState("")
  const [patient, setPatient] = useState(null)
  const [summary, setSummary] = useState(null)
  const [perceptionPreference, setPerceptionPreference] = useState("Visual")
  const [atHomeRemedies, setAtHomeRemedies] = useState([])
  const [loading, setLoading] = useState(true)
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Mock data - replace with actual API calls
        const mockPatient = {
          id: params.id,
          name: "Sarah Miller",
          gender: "Female",
          age: 30,
          dateOfBirth: "July 15, 1993",
          allergies: ["None"],
          medicalHistory: ["None"],
          avatar: "/placeholder.svg?height=80&width=80",
        }

        const mockMessages = [
          {
            id: "1",
            sender: "patient",
            content:
              "Hi Dr. Evans, I've been feeling really tired lately and have had a persistent cough. It's been going on for about two weeks now.",
            timestamp: "10:00 AM",
            senderName: "Sarah Miller",
          },
          {
            id: "2",
            sender: "doctor",
            content: "I see, Sarah. Can you tell me more about the cough? Is it dry or productive? Any other symptoms?",
            timestamp: "10:01 AM",
            senderName: "Dr. Evans",
          },
          {
            id: "3",
            sender: "patient",
            content:
              "It's mostly dry, but sometimes I cough up a little mucus. I've also had a mild headache and some body aches, like I have the flu, but no fever.",
            timestamp: "10:02 AM",
            senderName: "Sarah Miller",
          },
          {
            id: "4",
            sender: "doctor",
            content: "Okay. Have you been around anyone who's been sick recently?",
            timestamp: "10:03 AM",
            senderName: "Dr. Evans",
          },
          {
            id: "5",
            sender: "patient",
            content: "Yes, my daughter had a cold last week, but she seems to be over it now.",
            timestamp: "10:04 AM",
            senderName: "Sarah Miller",
          },
          {
            id: "6",
            sender: "doctor",
            content:
              "Alright. Based on your symptoms, it sounds like you might have a mild upper respiratory infection, possibly a cold. We'll do a quick check to be sure.",
            timestamp: "10:05 AM",
            senderName: "Dr. Evans",
          },
          {
            id: "7",
            sender: "patient",
            content: "Okay, that sounds good.",
            timestamp: "10:06 AM",
            senderName: "Sarah Miller",
          },
        ]

        const mockSummary = {
          reasonForVisit: "Persistent cough and fatigue",
          symptoms: "Dry cough, mild headache, body aches",
          diagnosis: "Mild upper respiratory infection",
          treatment: "Rest, fluids, over-the-counter cough suppressant",
          followUp: "None needed unless symptoms worsen",
        }

        const mockRemedies = [
          { id: "1", label: "Honey and lemon tea", checked: true },
          { id: "2", label: "Rest and hydration", checked: true },
          { id: "3", label: "Over-the-counter cough suppressant", checked: false },
        ]

        setPatient(mockPatient)
        setMessages(mockMessages)
        setSummary(mockSummary)
        setAtHomeRemedies(mockRemedies)
      } catch (error) {
        console.error("Error fetching data:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [params.id])

  const handleSendMessage = async () => {
    if (!newMessage.trim()) return

    const message = {
      id: Date.now().toString(),
      sender: "doctor",
      content: newMessage,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      senderName: "Dr. Evans",
    }

    setMessages((prev) => [...prev, message])
    setNewMessage("")

    // Here you would typically send the message to your backend
    try {
      // await sendMessage(message)
      console.log("Message sent:", message)
    } catch (error) {
      console.error("Error sending message:", error)
    }
  }

  const handleRemedyChange = (remedyId, checked) => {
    setAtHomeRemedies((prev) => prev.map((remedy) => (remedy.id === remedyId ? { ...remedy, checked } : remedy)))
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-medical-primary"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex">
        {/* Main Content */}
        <div className="flex-1 p-6">
          {/* Breadcrumb */}
          <nav className="flex items-center space-x-2 text-sm text-medical-text-secondary mb-4">
            <Link href="/dashboard/patients" className="hover:text-medical-primary">
              Patients
            </Link>
            <span>/</span>
            <Link href={`/dashboard/patients/${patient?.id}`} className="hover:text-medical-primary">
              {patient?.name}
            </Link>
            <span>/</span>
            <span className="text-medical-text-primary">Consultation</span>
          </nav>

          {/* Header */}
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-medical-text-primary">Consultation with {patient?.name}</h1>
            <p className="text-medical-text-secondary">October 26, 2023, 10:00 AM</p>
          </div>

          {/* Transcript */}
          <Card className="shadow-medical mb-6">
            <CardHeader>
              <CardTitle className="text-lg">Transcript</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="h-96 overflow-y-auto p-6 space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.sender === "doctor" ? "justify-end" : "justify-start"}`}
                  >
                    <div className="flex items-start space-x-3 max-w-xs lg:max-w-md">
                      {message.sender === "patient" && (
                        <Avatar className="w-8 h-8 flex-shrink-0">
                          <AvatarImage src={patient?.avatar || "/placeholder.svg"} />
                          <AvatarFallback>{patient?.name?.charAt(0)}</AvatarFallback>
                        </Avatar>
                      )}
                      <div
                        className={`rounded-lg p-3 ${
                          message.sender === "doctor"
                            ? "bg-medical-primary text-white"
                            : "bg-chat-patient text-medical-text-primary"
                        }`}
                      >
                        <div className="text-xs opacity-70 mb-1">{message.senderName}</div>
                        <p className="text-sm">{message.content}</p>
                      </div>
                      {message.sender === "doctor" && (
                        <Avatar className="w-8 h-8 flex-shrink-0">
                          <AvatarFallback>DE</AvatarFallback>
                        </Avatar>
                      )}
                    </div>
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>

              {/* Message Input */}
              <div className="border-t p-4">
                <div className="flex items-center space-x-2">
                  <Input
                    placeholder="Type your query here"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                    className="flex-1"
                  />
                  <Button size="sm" variant="outline">
                    <Paperclip className="h-4 w-4" />
                  </Button>
                  <Button size="sm" variant="outline">
                    <Mic className="h-4 w-4" />
                  </Button>
                  <Button
                    onClick={handleSendMessage}
                    size="sm"
                    className="bg-medical-primary hover:bg-medical-primary-dark text-white"
                  >
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Summary */}
          <Card className="shadow-medical">
            <CardHeader>
              <CardTitle className="text-lg">Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-medical-text-secondary text-sm">Reason for Visit</h4>
                    <p className="text-medical-text-primary">{summary?.reasonForVisit}</p>
                  </div>
                  <div>
                    <h4 className="font-medium text-medical-text-secondary text-sm">Diagnosis</h4>
                    <p className="text-medical-text-primary">{summary?.diagnosis}</p>
                  </div>
                  <div>
                    <h4 className="font-medium text-medical-text-secondary text-sm">Follow-up</h4>
                    <p className="text-medical-text-primary">{summary?.followUp}</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-medical-text-secondary text-sm">Symptoms</h4>
                    <p className="text-medical-text-primary">{summary?.symptoms}</p>
                  </div>
                  <div>
                    <h4 className="font-medium text-medical-text-secondary text-sm">Treatment</h4>
                    <p className="text-medical-text-primary">{summary?.treatment}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Sidebar */}
        <div className="w-80 bg-white border-l border-medical-border-light p-6 space-y-6">
          {/* Patient Details */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Patient Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center">
                <Avatar className="w-20 h-20 mx-auto mb-3">
                  <AvatarImage src={patient?.avatar || "/placeholder.svg"} />
                  <AvatarFallback className="text-lg">{patient?.name?.charAt(0)}</AvatarFallback>
                </Avatar>
                <h3 className="font-semibold text-medical-text-primary">{patient?.name}</h3>
                <p className="text-sm text-medical-text-secondary">
                  {patient?.gender}, {patient?.age}
                </p>
              </div>

              <div className="space-y-3">
                <div>
                  <h4 className="font-medium text-medical-text-secondary text-sm">Date of Birth</h4>
                  <p className="text-medical-text-primary">{patient?.dateOfBirth}</p>
                </div>
                <div>
                  <h4 className="font-medium text-medical-text-secondary text-sm">Allergies</h4>
                  <p className="text-medical-text-primary">{patient?.allergies?.join(", ")}</p>
                </div>
                <div>
                  <h4 className="font-medium text-medical-text-secondary text-sm">Medical History</h4>
                  <p className="text-medical-text-primary">{patient?.medicalHistory?.join(", ")}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Perception Preference */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Perception Preference</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex space-x-2">
                {["Visual", "Auditory", "Kinesthetic"].map((type) => (
                  <Badge
                    key={type}
                    variant={perceptionPreference === type ? "default" : "outline"}
                    className={`cursor-pointer ${
                      perceptionPreference === type
                        ? "bg-medical-primary hover:bg-medical-primary-dark"
                        : "hover:bg-medical-secondary"
                    }`}
                    onClick={() => setPerceptionPreference(type)}
                  >
                    {type}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* At-Home Remedies */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">At-Home Remedies</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {atHomeRemedies.map((remedy) => (
                  <div key={remedy.id} className="flex items-center space-x-2">
                    <Checkbox
                      id={remedy.id}
                      checked={remedy.checked}
                      onCheckedChange={(checked) => handleRemedyChange(remedy.id, checked)}
                    />
                    <label htmlFor={remedy.id} className="text-sm text-medical-text-primary cursor-pointer flex-1">
                      {remedy.label}
                    </label>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}