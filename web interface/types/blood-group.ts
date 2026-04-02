export interface BloodGroupResult {
  bloodGroup: string
  confidence: number
  testId: string
  timestamp: string
  analysisDetails: {
    ridgePatterns: number
    minutiaePoints: number
    qualityScore: number
    processingTime: number
  }
  compatibilityInfo: {
    canDonateTo: string[]
    canReceiveFrom: string[]
  }
}
