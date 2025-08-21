"use client"

import { redirect } from "next/navigation"
import { useParams } from "next/navigation"

export default function PatientSummaryRedirect() {
  const params = useParams()

  // Redirect to the summary page with the patient ID
  redirect(`/dashboard/summary/${params.id}`)
}
