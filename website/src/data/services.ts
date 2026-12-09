export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  basePrice: number;
  pricePerHour: number;
  image: string;
  features: string[];
  bgColor: string;
  iconColor: string;
}

export const services: Service[] = [
  {
    id: "economy",
    title: "باقة الاقتصادية",
    description: "سائق محترف بأسعار مناسبة للرحلات اليومية",
    icon: "Car",
    basePrice: 50,
    pricePerHour: 40,
    image: "car driver sedan",
    features: [
      "سائق محترف مرخص",
      "سيارة نظيفة ومريحة",
      "خدمة 24/7",
      "تأمين شامل",
    ],
    bgColor: "#1a4d2e",
    iconColor: "#4ade80",
  },
  {
    id: "business",
    title: "باقة الأعمال",
    description: "خدمة راقية لرجال الأعمال والاجتماعات المهمة",
    icon: "Briefcase",
    basePrice: 80,
    pricePerHour: 70,
    image: "business car luxury driver",
    features: [
      "سيارة فاخرة",
      "سائق متعدد اللغات",
      "خدمة VIP",
      "مشروبات مجانية",
    ],
    bgColor: "#2d5f3e",
    iconColor: "#a3e635",
  },
  {
    id: "family",
    title: "باقة العائلية",
    description: "سيارة عائلية واسعة مثالية للرحلات العائلية",
    icon: "Users",
    basePrice: 70,
    pricePerHour: 55,
    image: "family van minivan",
    features: [
      "سيارة واسعة 7 مقاعد",
      "مقاعد أطفال متوفرة",
      "سائق ودود ومحترم",
      "رحلات آمنة ومريحة",
    ],
    bgColor: "#3a7350",
    iconColor: "#86efac",
  },
  {
    id: "hourly",
    title: "باقة بالساعة",
    description: "احجز سائق لساعات متعددة بسعر مخفض",
    icon: "Clock",
    basePrice: 100,
    pricePerHour: 35,
    image: "hourly driver service",
    features: [
      "خصم على الساعات الطويلة",
      "مرونة في التنقل",
      "انتظار مجاني",
      "توفير في التكلفة",
    ],
    bgColor: "#1a5c3a",
    iconColor: "#bbf7d0",
  },
  {
    id: "airport",
    title: "باقة المطار",
    description: "خدمة مخصصة للتوصيل من وإلى المطار",
    icon: "Plane",
    basePrice: 120,
    pricePerHour: 60,
    image: "airport transfer car",
    features: [
      "استقبال من المطار",
      "مساعدة في الحقائب",
      "متابعة مواعيد الرحلات",
      "خدمة احترافية",
    ],
    bgColor: "#2e6b47",
    iconColor: "#d9f99d",
  },
];
