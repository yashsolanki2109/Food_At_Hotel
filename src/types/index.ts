export type RoleMode =
  | "kitchen"
  | "ops"
  | "catch-weight"
  | "farmer-whatsapp"
  | "cashflow"
  | "cinematic"
  | "map-intel";

export interface ProduceItem {
  id: string;
  name: string;
  gujaratiName: string;
  category: "staples" | "seasonal-gujarat" | "greens" | "prepped";
  unit: string;
  mandiRateSayajipura: number; // ₹/kg at Sayajipura Mandi
  ourSellingPrice: number; // ₹/kg delivered
  hyperpureRefRate: number; // ₹/kg estimated benchmark
  prepOption?: {
    available: boolean;
    name: string; // e.g. "Peeled & Diced (Saves 40 min kitchen prep)"
    pricePerKg: number;
  };
  isSeasonalUndhiyu?: boolean;
  sourceOrigin: "Sayajipura Mandi" | "Padra Farmgate" | "Savli Organic Belt" | "Waghodia Hub";
  stockAvailableKg: number;
  image: string;
  grade: "Grade A Export" | "Grade A Commercial" | "Grade B";
}

export interface CartItem {
  item: ProduceItem;
  quantityKg: number;
  isPrepped: boolean;
}

export interface KitchenAccount {
  id: string;
  name: string;
  type: "Hotel" | "Industrial Canteen" | "Banquet / Wedding" | "Multi-outlet Chain";
  location: string;
  creditLimit: number;
  currentOutstanding: number;
  paymentTermsDays: number;
  lastOrderDate: string;
  fssaiNumber: string;
  gstin: string;
  contactPerson: string;
  contactPhone: string;
  defaultDailyBasket: { itemId: string; qty: number; isPrepped: boolean }[];
}

export interface GRNRecord {
  orderId: string;
  kitchenName: string;
  timeDelivered: string;
  orderedWeightKg: number;
  actualDeliveredKg: number;
  scalePhotoUrl: string;
  toleranceVariancePct: number;
  status: "auto-settled" | "flagged-dispute" | "confirmed-accepted";
  originalAmount: number;
  finalAdjustedAmount: number;
  sku: string;
}

export interface FarmerWhatsAppMessage {
  id: string;
  sender: "farmer" | "agent" | "system";
  senderName: string;
  village: string;
  timestamp: string;
  text?: string;
  audioDuration?: string;
  imageUrl?: string;
  produceOffer?: {
    crop: string;
    qtyKg: number;
    askedRatePerKg: number;
    offeredRatePerKg: number;
    status: "pending" | "agreed" | "settled";
  };
}

export interface SimulationParams {
  hotels: number;
  aov: number;
  grossMarginPct: number;
  wastagePct: number;
  deliveryCostPerDrop: number;
  fixedMonthlyCostsK: number;
  paymentTermsDays: number;
}
