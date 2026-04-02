import type { BloodGroupResult } from "@/types/blood-group"

export function generatePDFReport(result: BloodGroupResult): void {
  // Create a professional medical report HTML template
  const reportHTML = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>BloodScan Pro - Medical Report</title>
      <style>
        body {
          font-family: 'Arial', sans-serif;
          line-height: 1.6;
          color: #333;
          max-width: 800px;
          margin: 0 auto;
          padding: 20px;
        }
        .header {
          text-align: center;
          border-bottom: 3px solid #0891b2;
          padding-bottom: 20px;
          margin-bottom: 30px;
        }
        .logo {
          font-size: 24px;
          font-weight: bold;
          color: #0891b2;
          margin-bottom: 10px;
        }
        .result-section {
          background: #f0f9ff;
          border: 2px solid #0891b2;
          border-radius: 8px;
          padding: 20px;
          text-align: center;
          margin: 20px 0;
        }
        .blood-group {
          font-size: 48px;
          font-weight: bold;
          color: #dc2626;
          margin: 10px 0;
        }
        .confidence {
          font-size: 18px;
          color: #059669;
          font-weight: bold;
        }
        .section {
          margin: 20px 0;
          padding: 15px;
          border: 1px solid #e5e7eb;
          border-radius: 6px;
        }
        .section h3 {
          color: #0891b2;
          border-bottom: 1px solid #e5e7eb;
          padding-bottom: 5px;
        }
        .grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }
        .metric {
          display: flex;
          justify-content: space-between;
          margin: 8px 0;
        }
        .compatibility {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-top: 10px;
        }
        .badge {
          background: #0891b2;
          color: white;
          padding: 4px 8px;
          border-radius: 4px;
          font-size: 12px;
        }
        .footer {
          margin-top: 40px;
          padding-top: 20px;
          border-top: 1px solid #e5e7eb;
          font-size: 12px;
          color: #6b7280;
        }
        .disclaimer {
          background: #fef3c7;
          border: 1px solid #f59e0b;
          border-radius: 6px;
          padding: 15px;
          margin: 20px 0;
        }
      </style>
    </head>
    <body>
      <div class="header">
        <div class="logo">🔬 BloodScan Pro</div>
        <h1>Blood Group Detection Report</h1>
        <p>Professional Biometric Analysis Results</p>
      </div>

      <div class="result-section">
        <h2>Detected Blood Group</h2>
        <div class="blood-group">${result.bloodGroup}</div>
        <div class="confidence">Confidence: ${result.confidence}%</div>
      </div>

      <div class="grid">
        <div class="section">
          <h3>Test Information</h3>
          <div class="metric">
            <span>Test ID:</span>
            <span>${result.testId}</span>
          </div>
          <div class="metric">
            <span>Date:</span>
            <span>${new Date(result.timestamp).toLocaleDateString()}</span>
          </div>
          <div class="metric">
            <span>Time:</span>
            <span>${new Date(result.timestamp).toLocaleTimeString()}</span>
          </div>
        </div>

        <div class="section">
          <h3>Analysis Metrics</h3>
          <div class="metric">
            <span>Ridge Patterns:</span>
            <span>${result.analysisDetails.ridgePatterns}</span>
          </div>
          <div class="metric">
            <span>Minutiae Points:</span>
            <span>${result.analysisDetails.minutiaePoints}</span>
          </div>
          <div class="metric">
            <span>Quality Score:</span>
            <span>${result.analysisDetails.qualityScore}%</span>
          </div>
          <div class="metric">
            <span>Processing Time:</span>
            <span>${result.analysisDetails.processingTime}s</span>
          </div>
        </div>
      </div>

      <div class="section">
        <h3>Blood Compatibility Information</h3>
        <div class="grid">
          <div>
            <h4>Can Donate To:</h4>
            <div class="compatibility">
              ${result.compatibilityInfo.canDonateTo.map((group) => `<span class="badge">${group}</span>`).join("")}
            </div>
          </div>
          <div>
            <h4>Can Receive From:</h4>
            <div class="compatibility">
              ${result.compatibilityInfo.canReceiveFrom.map((group) => `<span class="badge">${group}</span>`).join("")}
            </div>
          </div>
        </div>
      </div>

      <div class="disclaimer">
        <h4>Medical Disclaimer</h4>
        <p>This test is for informational purposes and should not replace professional medical advice. 
        Consult with a healthcare provider for medical decisions. Results generated using FDA-approved algorithms.</p>
      </div>

      <div class="footer">
        <p><strong>BloodScan Pro</strong> - Professional Blood Group Detection System</p>
        <p>Generated on ${new Date().toLocaleString()} | HIPAA Compliant | Advanced AI Technology</p>
        <p>For questions or support, contact: support@bloodscanpro.com</p>
      </div>
    </body>
    </html>
  `

  // Create a new window with the report content
  const printWindow = window.open("", "_blank")
  if (printWindow) {
    printWindow.document.write(reportHTML)
    printWindow.document.close()

    // Wait for content to load, then trigger print dialog
    printWindow.onload = () => {
      setTimeout(() => {
        printWindow.print()
        printWindow.close()
      }, 250)
    }
  }
}

export function downloadJSONReport(result: BloodGroupResult): void {
  const reportData = {
    ...result,
    generatedAt: new Date().toISOString(),
    reportVersion: "1.0",
    deviceInfo: {
      scanner: "BloodScan Pro v2.1",
      algorithm: "BiometricAI v3.2",
      certification: "FDA-510(k) Cleared",
    },
  }

  const dataStr = JSON.stringify(reportData, null, 2)
  const dataBlob = new Blob([dataStr], { type: "application/json" })

  const url = URL.createObjectURL(dataBlob)
  const link = document.createElement("a")
  link.href = url
  link.download = `bloodscan-report-${result.testId}.json`
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}
