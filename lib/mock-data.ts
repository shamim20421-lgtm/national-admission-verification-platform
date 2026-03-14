import universitiesData from "@/data/universities.json";
import agentsData from "@/data/agents.json";
import applicationsData from "@/data/student-applications.json";
import financeReadinessData from "@/data/finance-readiness.json";

export type Status = "verified" | "suspicious" | "needs_review" | "monitored";
export type LetterStatus = "validated" | "review" | "tampered";
export type FinanceEligibility =
  | "প্রাথমিক ব্যাংক রিভিউ-এর জন্য উপযুক্ত"
  | "অতিরিক্ত ডকুমেন্ট প্রয়োজন"
  | "ম্যানুয়াল রিভিউ প্রয়োজন"
  | "সুপারিশযোগ্য নয়";
export type SupportPath =
  | "ব্যাংক গ্যারান্টি রিভিউ"
  | "শিক্ষা ঋণ রিভিউ"
  | "ম্যানুয়াল মূল্যায়ন"
  | "ঝুঁকির কারণে স্থগিত";

type RawUniversity = {
  id: string;
  name: string;
  country: string;
  city: string;
  accreditation: string;
  status: "verified" | "monitored" | "needs_review";
  status_label_bn: string;
  official_website: string;
  risk_level_bn: string;
  risk_score: number;
  recognition_bn: string;
  partnership_level_bn: string;
};

type RawAgent = {
  id: string;
  name: string;
  city: string;
  specialty: string;
  license_id: string;
  license_status_bn: string;
  risk_level_bn: string;
  risk_score: number;
  complaint_count: number;
  verification_status: "verified" | "monitored" | "needs_review";
  verification_status_bn: string;
  monitoring_note_bn: string;
};

type RawApplication = {
  id: string;
  student_name: string;
  university_name: string;
  country: string;
  program_name: string;
  tuition_amount: number;
  scholarship_amount: number;
  program_duration_months: number;
  academic_score: number;
  guardian_income_range: string;
  agent_name: string;
  admission_letter_status: LetterStatus;
  university_status: "verified" | "monitored" | "needs_review";
  agent_status: "verified" | "monitored" | "needs_review";
  verification_status: "verified" | "suspicious" | "needs_review";
  risk_score: number;
  finance_eligibility: FinanceEligibility;
  suggested_support_path: SupportPath;
  indicative_support_level: string;
  next_step: string;
  issue_date: string;
  intake: string;
  analyst_note_bn: string;
};

type RawFinanceReadiness = {
  id: string;
  finance_eligibility: FinanceEligibility;
  suggested_support_path: SupportPath;
  indicative_support_level: string;
};

export type University = {
  id: string;
  name: string;
  country: string;
  city: string;
  accreditation: string;
  status: "verified" | "monitored" | "needs_review";
  statusLabelBn: string;
  officialWebsite: string;
  riskLevelBn: string;
  riskScore: number;
  recognitionBn: string;
  partnershipLevelBn: string;
};

export type Agent = {
  id: string;
  name: string;
  city: string;
  specialty: string;
  licenseId: string;
  licenseStatusBn: string;
  riskLevelBn: string;
  riskScore: number;
  complaintCount: number;
  verificationStatus: "verified" | "monitored" | "needs_review";
  verificationStatusBn: string;
  monitoringNoteBn: string;
};

export type StudentApplication = {
  id: string;
  studentName: string;
  universityName: string;
  country: string;
  programName: string;
  tuitionAmount: number;
  scholarshipAmount: number;
  programDurationMonths: number;
  academicScore: number;
  guardianIncomeRange: string;
  agentName: string;
  admissionLetterStatus: LetterStatus;
  universityStatus: "verified" | "monitored" | "needs_review";
  agentStatus: "verified" | "monitored" | "needs_review";
  verificationStatus: "verified" | "suspicious" | "needs_review";
  riskScore: number;
  financeEligibility: FinanceEligibility;
  suggestedSupportPath: SupportPath;
  indicativeSupportLevel: string;
  nextStep: string;
  issueDate: string;
  intake: string;
  analystNoteBn: string;
};

export type FinanceReadinessRecord = {
  id: string;
  financeEligibility: FinanceEligibility;
  suggestedSupportPath: SupportPath;
  indicativeSupportLevel: string;
};

export const universities: University[] = (universitiesData as RawUniversity[]).map((item) => ({
  id: item.id,
  name: item.name,
  country: item.country,
  city: item.city,
  accreditation: item.accreditation,
  status: item.status,
  statusLabelBn: item.status_label_bn,
  officialWebsite: item.official_website,
  riskLevelBn: item.risk_level_bn,
  riskScore: item.risk_score,
  recognitionBn: item.recognition_bn,
  partnershipLevelBn: item.partnership_level_bn,
}));

export const agents: Agent[] = (agentsData as RawAgent[]).map((item) => ({
  id: item.id,
  name: item.name,
  city: item.city,
  specialty: item.specialty,
  licenseId: item.license_id,
  licenseStatusBn: item.license_status_bn,
  riskLevelBn: item.risk_level_bn,
  riskScore: item.risk_score,
  complaintCount: item.complaint_count,
  verificationStatus: item.verification_status,
  verificationStatusBn: item.verification_status_bn,
  monitoringNoteBn: item.monitoring_note_bn,
}));

export const studentApplications: StudentApplication[] = (applicationsData as RawApplication[]).map((item) => ({
  id: item.id,
  studentName: item.student_name,
  universityName: item.university_name,
  country: item.country,
  programName: item.program_name,
  tuitionAmount: item.tuition_amount,
  scholarshipAmount: item.scholarship_amount,
  programDurationMonths: item.program_duration_months,
  academicScore: item.academic_score,
  guardianIncomeRange: item.guardian_income_range,
  agentName: item.agent_name,
  admissionLetterStatus: item.admission_letter_status,
  universityStatus: item.university_status,
  agentStatus: item.agent_status,
  verificationStatus: item.verification_status,
  riskScore: item.risk_score,
  financeEligibility: item.finance_eligibility,
  suggestedSupportPath: item.suggested_support_path,
  indicativeSupportLevel: item.indicative_support_level,
  nextStep: item.next_step,
  issueDate: item.issue_date,
  intake: item.intake,
  analystNoteBn: item.analyst_note_bn,
}));

export const financeReadinessRecords: FinanceReadinessRecord[] = (
  financeReadinessData as RawFinanceReadiness[]
).map((item) => ({
  id: item.id,
  financeEligibility: item.finance_eligibility,
  suggestedSupportPath: item.suggested_support_path,
  indicativeSupportLevel: item.indicative_support_level,
}));

export const countries = [...new Set(universities.map((item) => item.country))].sort();
export const incomeRanges = [...new Set(studentApplications.map((item) => item.guardianIncomeRange))];
export const programDurations = [12, 18, 24, 36, 48, 72];

export function getDashboardStats() {
  return {
    totalApplications: studentApplications.length,
    verifiedUniversities: universities.filter((item) => item.status === "verified").length,
    suspiciousLetters: studentApplications.filter((item) => item.admissionLetterStatus === "tampered").length,
    flaggedAgents: agents.filter((item) => item.verificationStatus === "needs_review").length,
    financeEligibleCases: studentApplications.filter(
      (item) => item.financeEligibility === "প্রাথমিক ব্যাংক রিভিউ-এর জন্য উপযুক্ত",
    ).length,
    manualReviewCases: studentApplications.filter(
      (item) =>
        item.verificationStatus === "needs_review" ||
        item.financeEligibility === "ম্যানুয়াল রিভিউ প্রয়োজন",
    ).length,
  };
}

export function getRecentApplications(limit = 6) {
  return [...studentApplications]
    .sort((a, b) => b.issueDate.localeCompare(a.issueDate))
    .slice(0, limit);
}

export function getApplicationById(id?: string | null) {
  if (!id) {
    return null;
  }

  return studentApplications.find((item) => item.id === id) ?? null;
}

export function getUniversityByName(name: string) {
  return universities.find((item) => item.name === name) ?? null;
}

export function getAgentByName(name: string) {
  return agents.find((item) => item.name === name) ?? null;
}

export function formatCurrency(amount: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getStatusLabel(status: Status) {
  if (status === "verified") return "যাচাইকৃত";
  if (status === "suspicious") return "সন্দেহজনক";
  if (status === "monitored") return "মনিটরড";
  return "রিভিউ প্রয়োজন";
}

export function getLetterStatusLabel(status: LetterStatus) {
  if (status === "validated") return "চিঠি যাচাইকৃত";
  if (status === "tampered") return "চিঠি সন্দেহজনক";
  return "চিঠি রিভিউ কিউতে";
}

export function getLetterStatusDescription(status: LetterStatus) {
  if (status === "validated") return "ফরম্যাট, তারিখ এবং issuer pattern সঠিক পাওয়া গেছে।";
  if (status === "tampered") return "metadata, serial অথবা signature-এ অমিল পাওয়া গেছে।";
  return "অতিরিক্ত দলিল ও মানবীয় যাচাই প্রয়োজন।";
}

export function getRiskLevelFromScore(score: number) {
  if (score >= 75) return "উচ্চ";
  if (score >= 45) return "মধ্যম";
  return "নিম্ন";
}

export function getFinanceEligibilityVariant(eligibility: FinanceEligibility) {
  if (eligibility === "প্রাথমিক ব্যাংক রিভিউ-এর জন্য উপযুক্ত") return "verified";
  if (eligibility === "সুপারিশযোগ্য নয়") return "suspicious";
  return "needs_review";
}

export function calculateNetNeed(application: Pick<StudentApplication, "tuitionAmount" | "scholarshipAmount">) {
  return Math.max(0, application.tuitionAmount - application.scholarshipAmount);
}

export function evaluateApplicationInput(input: {
  studentName: string;
  universityName: string;
  country: string;
  programName: string;
  tuitionAmount: number;
  scholarshipAmount: number;
  programDurationMonths: number;
  academicScore: number;
  guardianIncomeRange: string;
  agentName: string;
  admissionLetterFileName?: string;
}) {
  const matchedUniversity = getUniversityByName(input.universityName) ?? universities[0];
  const matchedAgent = getAgentByName(input.agentName) ?? agents[0];
  const netNeed = Math.max(0, input.tuitionAmount - input.scholarshipAmount);

  const incomeStrength =
    input.guardianIncomeRange.includes("১,৫০,০০০") || input.guardianIncomeRange.includes("২,০০,০০০")
      ? 10
      : input.guardianIncomeRange.includes("১,২০,০০০")
        ? 4
        : -4;

  const academicStrength = input.academicScore >= 3.7 ? -8 : input.academicScore >= 3.3 ? 0 : 8;
  const scholarshipStrength = input.scholarshipAmount >= 5000 ? -6 : input.scholarshipAmount > 0 ? -2 : 4;
  const durationStrength = input.programDurationMonths >= 36 ? 7 : input.programDurationMonths >= 24 ? 4 : 0;
  const tuitionStrength = netNeed >= 35000 ? 12 : netNeed >= 22000 ? 7 : 2;

  const riskScore = Math.max(
    18,
    Math.min(
      92,
      Math.round(
        matchedUniversity.riskScore * 0.35 +
          matchedAgent.riskScore * 0.25 +
          tuitionStrength +
          durationStrength +
          academicStrength +
          scholarshipStrength -
          incomeStrength,
      ),
    ),
  );

  const verificationStatus: StudentApplication["verificationStatus"] =
    riskScore >= 75 ? "suspicious" : riskScore >= 45 ? "needs_review" : "verified";
  const admissionLetterStatus: LetterStatus =
    riskScore >= 72 ? "review" : riskScore >= 40 ? "validated" : "validated";

  let financeEligibility: FinanceEligibility;
  let suggestedSupportPath: SupportPath;
  let indicativeSupportLevel: string;
  let nextStep: string;

  if (verificationStatus === "suspicious") {
    financeEligibility = "সুপারিশযোগ্য নয়";
    suggestedSupportPath = "ঝুঁকির কারণে স্থগিত";
    indicativeSupportLevel = "নিম্ন";
    nextStep = "প্রথমে admission authenticity manual validation সম্পন্ন করুন।";
  } else if (verificationStatus === "needs_review" || netNeed >= 38000) {
    financeEligibility = "ম্যানুয়াল রিভিউ প্রয়োজন";
    suggestedSupportPath = "ম্যানুয়াল মূল্যায়ন";
    indicativeSupportLevel = "মধ্যম";
    nextStep = "ম্যানুয়াল ব্যাংক মূল্যায়নের জন্য guardian income proof, tuition schedule ও offer documents জমা দিন।";
  } else if (input.scholarshipAmount > 0 || input.programDurationMonths <= 18) {
    financeEligibility = "প্রাথমিক ব্যাংক রিভিউ-এর জন্য উপযুক্ত";
    suggestedSupportPath = netNeed >= 28000 ? "ব্যাংক গ্যারান্টি রিভিউ" : "শিক্ষা ঋণ রিভিউ";
    indicativeSupportLevel = netNeed >= 28000 ? "উচ্চ" : "মধ্যম-উচ্চ";
    nextStep = "প্রাথমিক উপযুক্ততার ভিত্তিতে supporting financial papers প্রস্তুত করুন।";
  } else {
    financeEligibility = "অতিরিক্ত ডকুমেন্ট প্রয়োজন";
    suggestedSupportPath = "শিক্ষা ঋণ রিভিউ";
    indicativeSupportLevel = "মধ্যম";
    nextStep = "অতিরিক্ত income documents ও scholarship/waiver details দিলে পুনরায় রিভিউ করা হবে।";
  }

  return {
    id: "adhoc-case",
    studentName: input.studentName,
    universityName: input.universityName,
    country: input.country,
    programName: input.programName,
    tuitionAmount: input.tuitionAmount,
    scholarshipAmount: input.scholarshipAmount,
    programDurationMonths: input.programDurationMonths,
    academicScore: input.academicScore,
    guardianIncomeRange: input.guardianIncomeRange,
    agentName: input.agentName,
    admissionLetterStatus,
    universityStatus: matchedUniversity.status,
    agentStatus: matchedAgent.verificationStatus,
    verificationStatus,
    riskScore,
    financeEligibility,
    suggestedSupportPath,
    indicativeSupportLevel,
    nextStep,
    issueDate: "2026-03-15",
    intake: "Custom submission",
    analystNoteBn: input.admissionLetterFileName
      ? `আপলোড করা ফাইল ${input.admissionLetterFileName} প্রাথমিক intake queue-তে যোগ করা হয়েছে।`
      : "নতুন সাবমিশনের জন্য mock analysis সম্পন্ন হয়েছে।",
  } satisfies StudentApplication;
}

export function getCountryWiseApplicationTrend() {
  return countries.map((country) => ({
    country,
    total: studentApplications.filter((item) => item.country === country).length,
    financeEligible: studentApplications.filter(
      (item) =>
        item.country === country &&
        item.financeEligibility === "প্রাথমিক ব্যাংক রিভিউ-এর জন্য উপযুক্ত",
    ).length,
  }));
}

export function getSupportReadinessBreakdown() {
  const groups = [
    "প্রাথমিক ব্যাংক রিভিউ-এর জন্য উপযুক্ত",
    "অতিরিক্ত ডকুমেন্ট প্রয়োজন",
    "ম্যানুয়াল রিভিউ প্রয়োজন",
    "সুপারিশযোগ্য নয়",
  ] as const;

  return groups.map((group) => ({
    label: group,
    total: studentApplications.filter((item) => item.financeEligibility === group).length,
  }));
}

export function getFinanceDashboardStats() {
  return {
    totalReviewed: studentApplications.length,
    preliminaryBankReview: studentApplications.filter(
      (item) => item.financeEligibility === "প্রাথমিক ব্যাংক রিভিউ-এর জন্য উপযুক্ত",
    ).length,
    manualReviewRequired: studentApplications.filter(
      (item) => item.financeEligibility === "ম্যানুয়াল রিভিউ প্রয়োজন",
    ).length,
    notRecommended: studentApplications.filter(
      (item) => item.financeEligibility === "সুপারিশযোগ্য নয়",
    ).length,
  };
}

export function getUniversityWiseDemand() {
  return [...studentApplications]
    .sort((a, b) => calculateNetNeed(b) - calculateNetNeed(a))
    .slice(0, 8)
    .map((item) => ({
      universityName: item.universityName,
      studentName: item.studentName,
      verifiedStatus: getStatusLabel(item.verificationStatus),
      netNeed: calculateNetNeed(item),
    }));
}

export function getMonthlyVerificationTrend() {
  const trend = studentApplications.reduce<Record<string, { total: number; suspicious: number; verified: number }>>(
    (acc, item) => {
      const month = item.issueDate.slice(0, 7);
      if (!acc[month]) {
        acc[month] = { total: 0, suspicious: 0, verified: 0 };
      }

      acc[month].total += 1;
      if (item.verificationStatus === "suspicious") {
        acc[month].suspicious += 1;
      }
      if (item.verificationStatus === "verified") {
        acc[month].verified += 1;
      }
      return acc;
    },
    {},
  );

  return Object.entries(trend)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([month, values]) => ({
      month,
      label: month === "2026-01" ? "জানুয়ারি ২০২৬" : month === "2026-02" ? "ফেব্রুয়ারি ২০২৬" : month,
      ...values,
    }));
}
