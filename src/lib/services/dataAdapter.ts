/**
 * Integration Pathway Layer (Local Mock + Firebase Firestore / Storage Ready)
 *
 * Currently backed by local TypeScript data and browser localStorage so the app
 * runs with zero external API keys or third-party DB credentials.
 *
 * To connect Firebase later:
 * 1. Add NEXT_PUBLIC_FIREBASE_* env vars and initialize `db` in `src/lib/firebase.ts`
 * 2. Replace the localStorage writes below with `addDoc(collection(db, ...))`
 * 3. Replace `/images/...` references with Cloud Storage / Cloudinary URLs if desired.
 */

export interface SponsorInquiryPayload {
  companyName: string;
  contactPerson: string;
  email: string;
  phone: string;
  tierInterest: string;
  message: string;
  submittedAt: string;
}

export interface HackathonPreRegPayload {
  teamName: string;
  leaderName: string;
  email: string;
  college: string;
  track: string;
  teamSize: string;
  submittedAt: string;
}

export interface MerchOrderPayload {
  orderId: string;
  customerName: string;
  email: string;
  collegeOrHostel: string;
  items: {
    id: string;
    name: string;
    size: string;
    color: string;
    quantity: number;
    price: number;
  }[];
  totalAmount: number;
  createdAt: string;
}

const STORAGE_KEYS = {
  sponsorInquiries: "abhisarga27_sponsor_inquiries",
  hackathonRegs: "abhisarga27_hackathon_regs",
  merchOrders: "abhisarga27_merch_orders",
} as const;

function safeAppendLocal<T>(key: string, record: T): void {
  if (typeof window === "undefined") return;
  try {
    const existing = JSON.parse(window.localStorage.getItem(key) || "[]") as T[];
    existing.unshift(record);
    window.localStorage.setItem(key, JSON.stringify(existing.slice(0, 50)));
  } catch {
    // Ignore storage quota errors in private browsing
  }
}

export async function submitSponsorInquiry(
  payload: Omit<SponsorInquiryPayload, "submittedAt">
): Promise<{ ok: boolean; referenceId: string }> {
  const record: SponsorInquiryPayload = {
    ...payload,
    submittedAt: new Date().toISOString(),
  };
  safeAppendLocal(STORAGE_KEYS.sponsorInquiries, record);
  return {
    ok: true,
    referenceId: `SPN-${Math.random().toString(36).slice(2, 7).toUpperCase()}`,
  };
}

export async function submitHackathonPreReg(
  payload: Omit<HackathonPreRegPayload, "submittedAt">
): Promise<{ ok: boolean; passCode: string }> {
  const record: HackathonPreRegPayload = {
    ...payload,
    submittedAt: new Date().toISOString(),
  };
  safeAppendLocal(STORAGE_KEYS.hackathonRegs, record);
  return {
    ok: true,
    passCode: `ABH27-${Math.random().toString(36).slice(2, 7).toUpperCase()}`,
  };
}

export async function submitMerchOrder(
  payload: Omit<MerchOrderPayload, "orderId" | "createdAt">
): Promise<{ ok: boolean; orderId: string }> {
  const orderId = `TKT-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
  const record: MerchOrderPayload = {
    ...payload,
    orderId,
    createdAt: new Date().toISOString(),
  };
  safeAppendLocal(STORAGE_KEYS.merchOrders, record);
  return { ok: true, orderId };
}
