import { Navigation } from "@/components/navigation"

export default function DocumentationPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="space-y-8">
          <div>
            <h1 className="text-4xl font-bold text-foreground">Documentation</h1>
            <p className="text-xl text-muted-foreground mt-2">
              Technical details and information about the BloodScan Pro project.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-foreground">Developer</h2>
            <p className="text-lg text-muted-foreground mt-2">
              This project was developed by Rashi D.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-foreground">Tech Stack</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-4">
              <div>
                <h3 className="text-xl font-semibold text-foreground">Frontend</h3>
                <ul className="list-disc list-inside text-lg text-muted-foreground mt-2">
                  <li>Next.js</li>
                  <li>React</li>
                  <li>TypeScript</li>
                  <li>Tailwind CSS</li>
                  <li>Shadcn UI</li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-foreground">Backend</h3>
                <ul className="list-disc list-inside text-lg text-muted-foreground mt-2">
                  <li>Flask</li>
                  <li>Python</li>
                  <li>TensorFlow</li>
                  <li>Keras</li>
                </ul>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-foreground">Project Overview</h2>
            <p className="text-lg text-muted-foreground mt-2">
              This project is a web-based blood group detection system that uses a deep learning model to predict blood groups from fingerprint images. It consists of a Flask backend that serves a pre-trained Keras model and a Next.js frontend that provides a user-friendly interface for uploading images and viewing results.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
