import universitiesData from "@/data/universities.json";
import agentsData from "@/data/agents.json";
import verificationCasesData from "@/data/verification-cases.json";

export type Status = "verified" | "suspicious" | "needs_review" | "monitored";

export type University = {
  id: string;
  name: string;
  country: string;
  city: string;
  globalRank: number;
  status: "verified" | "monitored" | "needs_review";
  statusLabelBn: string;
  recognitionBn: string;
  partnershipLevelBn: string;
  riskScore: number;
};

export type Agent = {
  id: string;
  name: string;
  city: string;
  specialty: string;
  status: "verified" | "monitored" | "needs_review";
  statusLabelBn: string;
  licenseStatusBn: string;
  riskBandBn: string;
  licenseId: string;
  riskScore: number;
  monitoringNoteBn: string;
};

export type VerificationCase = {
  id: string;
  studentName: string;
  universityName: string;
  country: string;
  agentName: string;
  verificationStatus: "verified" | "suspicious" | "needs_review";
  verificationLabelBn: string;
  letterStatus: "validated" | "tampered" | "review";
  riskScore: number;
  issueDate: string;
  intake: string;
  analystNoteBn: string;
};

export const universities = universitiesData as University[];
export const agents = agentsData as Agent[];
export const verificationCases = verificationCasesData as VerificationCase[];

export const countries = [...new Set(universities.map((item) => item.country))].sort();

export function getDashboardStats() {
  return {
    totalVerifications: verificationCases.length,
    verifiedUniversities: universities.filter((item) => item.status === "verified").length,
    suspiciousLetters: verificationCases.filter((item) => item.letterStatus === "tampered").length,
    flaggedAgents: agents.filter((item) => item.status === "needs_review").length,
  };
}

export function getRecentCases(limit = 5) {
  return [...verificationCases]
    .sort((a, b) => b.issueDate.localeCompare(a.issueDate))
    .slice(0, limit);
}
