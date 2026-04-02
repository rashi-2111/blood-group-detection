"use client"

import { useSearchParams } from "next/navigation"
import { useRef, useState } from "react"
import { Navigation } from "@/components/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { CheckCircle, Download } from "lucide-react"
import html2canvas from "html2canvas"
import jsPDF from "jspdf"

export default function ResultsPage() {
  const searchParams = useSearchParams()
  const resultsRef = useRef<HTMLDivElement>(null)
  const bloodGroup = searchParams.get("bloodGroup")
  const confidence = searchParams.get("confidence")
  const [isCapturing, setIsCapturing] = useState(false)

  const handleDownloadImage = () => {
    if (resultsRef.current) {
      setIsCapturing(true)
      // Add a temporary class to force HSL colors during capture
      resultsRef.current.classList.add('capture-mode')
      
      html2canvas(resultsRef.current, {
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#ffffff',
        scale: 2,
        logging: false,
        onclone: (clonedDoc) => {
          // Ensure the cloned document uses safe colors
          const clonedElement = clonedDoc.querySelector('[data-capture-safe]')
          if (clonedElement) {
            clonedElement.classList.add('capture-mode')
          }
        }
      }).then((canvas) => {
        const link = document.createElement("a")
        link.href = canvas.toDataURL("image/png")
        link.download = "blood-group-results.png"
        link.click()
        // Remove the temporary class
        resultsRef.current?.classList.remove('capture-mode')
        setIsCapturing(false)
      }).catch((error) => {
        console.error('Error capturing image:', error)
        // Fallback: create a simple canvas without html2canvas
        createSimpleImage()
        resultsRef.current?.classList.remove('capture-mode')
        setIsCapturing(false)
      })
    }
  }

  const createSimpleImage = () => {
    try {
      // Create a canvas manually
      const canvas = document.createElement('canvas')
      const ctx = canvas.getContext('2d')
      
      if (!ctx) {
        throw new Error('Could not get canvas context')
      }
      
      // Set canvas size
      canvas.width = 800
      canvas.height = 700
      
      // Fill background
      ctx.fillStyle = '#ffffff'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      
      // Header background
      ctx.fillStyle = '#1976d2'
      ctx.fillRect(0, 0, canvas.width, 80)
      
      // Header text
      ctx.fillStyle = '#ffffff'
      ctx.font = 'bold 36px Arial'
      ctx.textAlign = 'center'
      ctx.fillText('BloodScan Pro', canvas.width / 2, 35)
      ctx.font = 'bold 20px Arial'
      ctx.fillText('Biometric Blood Group Detection System', canvas.width / 2, 60)
      
      // Generate unique ID
      const timestamp = Date.now()
      const uniqueId = `BG-${timestamp.toString().slice(-8)}`
      
      // Report ID and Date
      ctx.fillStyle = '#000000'
      ctx.font = '16px Arial'
      ctx.textAlign = 'left'
      ctx.fillText(`Report ID: ${uniqueId}`, 50, 120)
      ctx.fillText(`Date: ${new Date().toLocaleDateString()}`, 50, 140)
      ctx.fillText(`Time: ${new Date().toLocaleTimeString()}`, 50, 160)
      
      // Title
      ctx.fillStyle = '#1976d2'
      ctx.font = 'bold 32px Arial'
      ctx.textAlign = 'center'
      ctx.fillText('Blood Group Analysis Report', canvas.width / 2, 220)
      
      // Results Section
      ctx.fillStyle = '#000000'
      ctx.font = 'bold 24px Arial'
      ctx.textAlign = 'center'
      ctx.fillText('Analysis Results:', canvas.width / 2, 270)
      
      // Blood Group Result
      ctx.font = 'bold 48px Arial'
      ctx.fillText(`Blood Group: ${bloodGroup || 'N/A'}`, canvas.width / 2, 340)
      
      // Confidence Level
      ctx.font = 'bold 32px Arial'
      ctx.fillText(`Confidence Level: ${confidence ? parseFloat(confidence).toFixed(2) + '%' : 'N/A'}`, canvas.width / 2, 400)
      
      // Analysis Method
      ctx.font = '18px Arial'
      ctx.fillText('Analysis Method: Biometric Fingerprint Pattern Recognition', canvas.width / 2, 450)
      ctx.fillText('Technology: Advanced AI with ResNet Architecture', canvas.width / 2, 470)
      
      // Important Notice
      ctx.fillStyle = '#dc3545'
      ctx.font = 'bold 20px Arial'
      ctx.fillText('IMPORTANT NOTICE:', canvas.width / 2, 520)
      ctx.fillStyle = '#000000'
      ctx.font = '16px Arial'
      ctx.fillText('• This report is for verification purposes only', canvas.width / 2, 550)
      ctx.fillText('• Results should not replace professional medical advice', canvas.width / 2, 570)
      ctx.fillText('• Consult healthcare professionals for medical decisions', canvas.width / 2, 590)
      ctx.fillText('• This is not a diagnostic medical report', canvas.width / 2, 610)
      
      // Footer
      ctx.fillStyle = '#808080'
      ctx.font = '14px Arial'
      ctx.fillText('Generated by BloodScan Pro System | For verification purposes only', canvas.width / 2, 660)
      ctx.fillText('This report is computer-generated and does not require a signature', canvas.width / 2, 680)
      
      // Download the image
      const link = document.createElement("a")
      link.href = canvas.toDataURL("image/png")
      link.download = "blood-group-results.png"
      link.click()
    } catch (error) {
      console.error('Error creating simple image:', error)
      alert('Failed to create image. Please try again.')
    }
  }

  const handleDownloadPdf = () => {
    if (resultsRef.current) {
      setIsCapturing(true)
      // Add a temporary class to force HSL colors during capture
      resultsRef.current.classList.add('capture-mode')
      
      html2canvas(resultsRef.current, {
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#ffffff',
        scale: 2,
        logging: false,
        onclone: (clonedDoc) => {
          // Ensure the cloned document uses safe colors
          const clonedElement = clonedDoc.querySelector('[data-capture-safe]')
          if (clonedElement) {
            clonedElement.classList.add('capture-mode')
          }
        }
      }).then((canvas) => {
        const imgData = canvas.toDataURL("image/png")
        const pdf = new jsPDF()
        pdf.addImage(imgData, "PNG", 0, 0, 210, 297)
        pdf.save("blood-group-results.pdf")
        // Remove the temporary class
        resultsRef.current?.classList.remove('capture-mode')
        setIsCapturing(false)
      }).catch((error) => {
        console.error('Error capturing PDF:', error)
        // Fallback: create a simple PDF without html2canvas
        createSimplePdf()
        resultsRef.current?.classList.remove('capture-mode')
        setIsCapturing(false)
      })
    }
  }

  const createSimplePdf = () => {
    try {
      const pdf = new jsPDF()
      
      // Generate unique ID
      const timestamp = Date.now()
      const uniqueId = `BG-${timestamp.toString().slice(-8)}`
      
      // Header with logo placeholder
      pdf.setFillColor(25, 118, 210)
      pdf.rect(0, 0, 210, 25, 'F')
      pdf.setTextColor(255, 255, 255)
      pdf.setFontSize(18)
      pdf.text('BloodScan Pro', 20, 15)
      pdf.setFontSize(12)
      pdf.text('Biometric Blood Group Detection System', 20, 22)
      
      // Reset text color for content
      pdf.setTextColor(0, 0, 0)
      
      // Report ID and Date
      pdf.setFontSize(10)
      pdf.text(`Report ID: ${uniqueId}`, 20, 40)
      pdf.text(`Date: ${new Date().toLocaleDateString()}`, 20, 45)
      pdf.text(`Time: ${new Date().toLocaleTimeString()}`, 20, 50)
      
      // Title
      pdf.setFontSize(20)
      pdf.setTextColor(25, 118, 210)
      pdf.text('Blood Group Analysis Report', 20, 70)
      
      // Results Section
      pdf.setFontSize(14)
      pdf.setTextColor(0, 0, 0)
      pdf.text('Analysis Results:', 20, 90)
      
      // Blood Group Result
      pdf.setFontSize(16)
      pdf.text(`Blood Group: ${bloodGroup || 'N/A'}`, 20, 110)
      
      // Confidence Level
      pdf.text(`Confidence Level: ${confidence ? parseFloat(confidence).toFixed(2) + '%' : 'N/A'}`, 20, 125)
      
      // Analysis Method
      pdf.setFontSize(12)
      pdf.text('Analysis Method: Biometric Fingerprint Pattern Recognition', 20, 145)
      pdf.text('Technology: Advanced AI with ResNet Architecture', 20, 150)
      
      // Important Notice
      pdf.setFontSize(12)
      pdf.setTextColor(220, 53, 69) // Red color for caution
      pdf.text('IMPORTANT NOTICE:', 20, 170)
      pdf.setTextColor(0, 0, 0)
      pdf.setFontSize(10)
      pdf.text('• This report is for verification purposes only', 20, 180)
      pdf.text('• Results should not replace professional medical advice', 20, 185)
      pdf.text('• Consult healthcare professionals for medical decisions', 20, 190)
      pdf.text('• This is not a diagnostic medical report', 20, 195)
      
      // Footer
      pdf.setFontSize(8)
      pdf.setTextColor(128, 128, 128)
      pdf.text('Generated by BloodScan Pro System | For verification purposes only', 20, 280)
      pdf.text('This report is computer-generated and does not require a signature', 20, 285)
      
      pdf.save("blood-group-results.pdf")
    } catch (error) {
      console.error('Error creating simple PDF:', error)
      alert('Failed to create PDF. Please try again.')
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation showBackButton backButtonHref="/test" backButtonText="Back to Test" />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center space-y-4 mb-12">
          <h1 className="text-3xl lg:text-4xl font-bold text-foreground">Analysis Results</h1>
          <p className="text-xl text-muted-foreground">
            Your biometric blood group analysis is complete.
          </p>
        </div>
        <Card className="max-w-md mx-auto" ref={resultsRef} data-capture-safe="true">
          <CardHeader className="text-center">
            <CardTitle className="flex items-center justify-center space-x-2">
              <CheckCircle className="w-8 h-8 text-green-500" />
              <span>Blood Group Detected</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="text-center space-y-6">
            <div>
              <p className="text-lg text-muted-foreground">Predicted Blood Group</p>
              <p className="text-6xl font-bold text-primary">{bloodGroup || "N/A"}</p>
            </div>
            <div>
              <p className="text-lg text-muted-foreground">Confidence Level</p>
              <p className="text-4xl font-semibold text-foreground">{confidence ? `${parseFloat(confidence).toFixed(2)}%` : "N/A"}</p>
            </div>
          </CardContent>
        </Card>
        <div className="flex justify-center gap-4 mt-6">
          <Button 
            size="lg" 
            onClick={handleDownloadImage}
            disabled={isCapturing}
          >
            <Download className="w-5 h-5 mr-2" />
            {isCapturing ? 'Capturing...' : 'Download as Image'}
          </Button>
          <Button 
            size="lg" 
            onClick={handleDownloadPdf}
            disabled={isCapturing}
          >
            <Download className="w-5 h-5 mr-2" />
            {isCapturing ? 'Capturing...' : 'Download as PDF'}
          </Button>
        </div>
        <div className="text-center mt-6">
          <Button size="lg" asChild variant="outline">
            <Link href="/test">Run Another Test</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
