"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Mail, MessageSquare, Edit3, Send } from "lucide-react"
import { useParams } from "next/navigation"

export default function SummaryPreviewPage() {
  const params = useParams()
  const [patient, setPatient] = useState(null)
  const [consultation, setConsultation] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Mock data - replace with actual API calls
        const mockPatient = {
          id: params.id,
          name: "Sophia Clark",
          dateOfBirth: "1988-05-15",
          gender: "Female",
          contactNumber: "+1-555-123-4567",
        }

        const mockConsultation = {
          id: "1",
          date: "2024-07-26",
          time: "10:00 AM",
          chiefComplaint: "Persistent headaches",
          symptoms: "Headaches, dizziness, blurred vision",
          diagnosis: "Migraine with aura",
          treatmentPlan: "Lifestyle modifications, medication",
          medications: "Ibuprofen, Triptans",
          followUp: "Schedule a follow-up in 2 weeks",
          summary:
            "During the consultation, Sophia Clark presented with symptoms of a persistent cough and fatigue. A physical examination revealed mild congestion in the chest. Based on the assessment, a diagnosis of a mild respiratory infection was made. Sophia was advised to rest, stay hydrated, and take over-the-counter cough syrup as needed. A follow-up appointment was scheduled for two weeks to monitor progress.",
        }

        setPatient(mockPatient)
        setConsultation(mockConsultation)
      } catch (error) {
        console.error("Error fetching data:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [params.id])

  const handleEditAgain = () => {
    // Navigate back to consultation editing
    console.log("Edit again clicked")
  }

  const handleApproveAndSend = async () => {
    try {
      // API call to approve and send summary
      console.log("Approve and send clicked")
    } catch (error) {
      console.error("Error approving summary:", error)
    }
  }

  const handleSendViaEmail = async () => {
    try {
      // API call to send via email
      console.log("Send via email clicked")
    } catch (error) {
      console.error("Error sending email:", error)
    }
  }

  const handleSendViaSMS = async () => {
    try {
      // API call to send via SMS
      console.log("Send via SMS clicked")
    } catch (error) {
      console.error("Error sending SMS:", error)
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
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-medical-text-primary">Summary Preview</h1>
          <p className="text-medical-text-secondary">
            This is a preview of the summary that will be sent to the patient. Please review and approve or edit again.
          </p>
        </div>

        {/* Patient Information */}
        <Card className="shadow-medical">
          <CardContent className="p-6">
            <h2 className="text-xl font-semibold text-medical-text-primary mb-4">Patient Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <div>
                  <span className="text-sm font-medium text-medical-text-secondary">Name</span>
                  <p className="text-medical-text-primary">{patient?.name}</p>
                </div>
                <div>
                  <span className="text-sm font-medium text-medical-text-secondary">Gender</span>
                  <p className="text-medical-text-primary">{patient?.gender}</p>
                </div>
              </div>
              <div className="space-y-3">
                <div>
                  <span className="text-sm font-medium text-medical-text-secondary">Date of Birth</span>
                  <p className="text-medical-text-primary">{patient?.dateOfBirth}</p>
                </div>
                <div>
                  <span className="text-sm font-medium text-medical-text-secondary">Contact Number</span>
                  <p className="text-medical-text-primary">{patient?.contactNumber}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Consultation Summary */}
        <Card className="shadow-medical">
          <CardContent className="p-6">
            <h2 className="text-xl font-semibold text-medical-text-primary mb-4">Consultation Summary</h2>
            <p className="text-medical-text-primary leading-relaxed">{consultation?.summary}</p>
          </CardContent>
        </Card>

        {/* Consultation Details */}
        <Card className="shadow-medical">
          <CardContent className="p-6">
            <h2 className="text-xl font-semibold text-medical-text-primary mb-4">Consultation Details</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div>
                  <span className="text-sm font-medium text-medical-text-secondary">Date</span>
                  <p className="text-medical-text-primary">{consultation?.date}</p>
                </div>
                <div>
                  <span className="text-sm font-medium text-medical-text-secondary">Chief Complaint</span>
                  <p className="text-medical-text-primary">{consultation?.chiefComplaint}</p>
                </div>
                <div>
                  <span className="text-sm font-medium text-medical-text-secondary">Diagnosis</span>
                  <p className="text-medical-text-primary">{consultation?.diagnosis}</p>
                </div>
                <div>
                  <span className="text-sm font-medium text-medical-text-secondary">Medications</span>
                  <p className="text-medical-text-primary">{consultation?.medications}</p>
                </div>
                <div>
                  <span className="text-sm font-medium text-medical-text-secondary">Follow-up</span>
                  <p className="text-medical-text-primary">{consultation?.followUp}</p>
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <span className="text-sm font-medium text-medical-text-secondary">Time</span>
                  <p className="text-medical-text-primary">{consultation?.time}</p>
                </div>
                <div>
                  <span className="text-sm font-medium text-medical-text-secondary">Symptoms</span>
                  <p className="text-medical-text-primary">{consultation?.symptoms}</p>
                </div>
                <div>
                  <span className="text-sm font-medium text-medical-text-secondary">Treatment Plan</span>
                  <p className="text-medical-text-primary">{consultation?.treatmentPlan}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-between">
          <Button variant="outline" onClick={handleEditAgain} className="flex items-center gap-2 bg-transparent">
            <Edit3 className="h-4 w-4" />
            Edit Again
          </Button>

          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              onClick={handleApproveAndSend}
              className="bg-medical-primary hover:bg-medical-primary-dark text-white flex items-center gap-2"
            >
              <Send className="h-4 w-4" />
              Approve & Send
            </Button>
            <Button
              onClick={handleSendViaEmail}
              className="bg-medical-primary hover:bg-medical-primary-dark text-white flex items-center gap-2"
            >
              <Mail className="h-4 w-4" />
              Send via Email
            </Button>
            <Button variant="outline" onClick={handleSendViaSMS} className="flex items-center gap-2 bg-transparent">
              <MessageSquare className="h-4 w-4" />
              Send via SMS
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}