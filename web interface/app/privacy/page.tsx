import { Navigation } from "@/components/navigation"

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="space-y-8">
          <div>
            <h1 className="text-4xl font-bold text-foreground">Privacy Policy</h1>
            <p className="text-xl text-muted-foreground mt-2">
              Your privacy is important to us. Here's how we protect your data.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-foreground">Data Handling</h2>
            <p className="text-lg text-muted-foreground mt-2">
              Your uploaded images are processed locally in your browser and are not stored on our servers. The images are automatically deleted from memory after the analysis is complete.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-foreground">Encryption</h2>
            <p className="text-lg text-muted-foreground mt-2">
              All biometric data is encrypted during the analysis process to ensure that it remains secure and confidential.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-foreground">Compliance</h2>
            <p className="text-lg text-muted-foreground mt-2">
              Our system uses FDA-approved algorithms and follows HIPAA compliant data handling procedures to ensure the highest standards of privacy and security.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
