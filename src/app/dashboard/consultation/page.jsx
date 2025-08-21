"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Calendar, Clock, User, MessageSquare, FileText } from "lucide-react"
import Link from "next/link"

export default function ConsultationPage() {
  const [consultations, setConsultations] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchConsultations = async () => {
      try {
        // Mock data - replace with actual API call
        const mockConsultations = [
          {
            id: "1",
            patientName: "Sarah Miller",
            patientAvatar: "/placeholder.svg?height=40&width=40",
            date: "2024-01-15",
            time: "10:00 AM",
            status: "completed",
            type: "follow-up",
            duration: "25 min",
            notes: "Persistent cough and fatigue discussion",
          },
          {
            id: "2",
            patientName: "John Smith",
            patientAvatar: "/placeholder.svg?height=40&width=40",
            date: "2024-01-15",
            time: "2:30 PM",
            status: "in-progress",
            type: "initial",
            duration: "ongoing",
            notes: "Initial consultation for chest pain",
          },
          {
            id: "3",
            patientName: "Emily Johnson",
            patientAvatar: "/placeholder.svg?height=40&width=40",
            date: "2024-01-16",
            time: "9:00 AM",
            status: "scheduled",
            type: "follow-up",
            duration: "30 min",
            notes: "Follow-up for medication review",
          },
        ]

        setConsultations(mockConsultations)
      } catch (error) {
        console.error("Error fetching consultations:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchConsultations()
  }, [])

  const getStatusColor = (status) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800"
      case "in-progress":
        return "bg-medical-primary text-white"
      case "scheduled":
        return "bg-blue-100 text-blue-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getTypeColor = (type) => {
    switch (type) {
      case "initial":
        return "bg-purple-100 text-purple-800"
      case "follow-up":
        return "bg-blue-100 text-blue-800"
      case "emergency":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-medical-primary"></div>
      </div>
    )
  }

  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-medical-text-primary">Consultations</h1>
          <p className="text-medical-text-secondary mt-1">Manage and review patient consultations</p>
        </div>
        <Button className="bg-medical-primary hover:bg-medical-primary-dark text-white">
          <MessageSquare className="h-4 w-4 mr-2" />
          New Consultation
        </Button>
      </div>

      <div className="grid gap-6">
        {consultations.map((consultation) => (
          <Card key={consultation.id} className="shadow-medical hover:shadow-medical-lg transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={consultation.patientAvatar || "/placeholder.svg"} />
                    <AvatarFallback className="bg-medical-secondary text-medical-text-secondary">
                      <User className="h-6 w-6" />
                    </AvatarFallback>
                  </Avatar>

                  <div className="space-y-1">
                    <h3 className="font-semibold text-medical-text-primary text-lg">
                      Consultation with {consultation.patientName}
                    </h3>
                    <div className="flex items-center space-x-4 text-sm text-medical-text-secondary">
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-4 w-4" />
                        <span>{consultation.date}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="h-4 w-4" />
                        <span>{consultation.time}</span>
                      </div>
                      <span>•</span>
                      <span>{consultation.duration}</span>
                    </div>
                    <p className="text-medical-text-secondary text-sm">{consultation.notes}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="flex flex-col items-end space-y-2">
                    <Badge className={getStatusColor(consultation.status)}>
                      {consultation.status.replace("-", " ")}
                    </Badge>
                    <Badge variant="outline" className={getTypeColor(consultation.type)}>
                      {consultation.type}
                    </Badge>
                  </div>

                  <div className="flex flex-col space-y-2">
                    <Link href={`/dashboard/consultation/${consultation.id}`}>
                      <Button size="sm" className="bg-medical-primary hover:bg-medical-primary-dark text-white">
                        <MessageSquare className="h-4 w-4 mr-1" />
                        View
                      </Button>
                    </Link>
                    <Link href={`/dashboard/summary/${consultation.id}`}>
                      <Button size="sm" variant="outline">
                        <FileText className="h-4 w-4 mr-1" />
                        Summary
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {consultations.length === 0 && (
        <Card className="shadow-medical">
          <CardContent className="p-12 text-center">
            <MessageSquare className="h-12 w-12 text-medical-text-muted mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-medical-text-primary mb-2">No consultations yet</h3>
            <p className="text-medical-text-secondary mb-4">Start your first consultation to see it here</p>
            <Button className="bg-medical-primary hover:bg-medical-primary-dark text-white">
              Start New Consultation
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}