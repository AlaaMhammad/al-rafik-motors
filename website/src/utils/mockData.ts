import { Booking } from "./booking";

// Create demo bookings for the demo account
export const createDemoBookings = (userId: string): Booking[] => {
  const today = new Date();
  const bookings: Booking[] = [
    {
      id: "RK1001",
      serviceId: "economy",
      serviceTitle: "باقة الاقتصادية",
      userId: userId,
      date: new Date(today.getTime() + 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      distance: 5,
      pickupLocation: "حي النرجس، الرياض",
      deliveryLocation: "الغد 10:00 صباحاً",
      notes: "رحلة يومية للعمل",
      totalPrice: 250,
      status: "confirmed",
      createdAt: new Date(today.getTime() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "RK1002",
      serviceId: "business",
      serviceTitle: "باقة الأعمال",
      userId: userId,
      date: new Date(today.getTime() + 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      distance: 3,
      pickupLocation: "برج الفيصلية، الرياض",
      deliveryLocation: "الخميس 2:00 مساءً",
      notes: "اجتماع عمل مهم",
      totalPrice: 290,
      status: "confirmed",
      createdAt: new Date(today.getTime() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "RK1003",
      serviceId: "family",
      serviceTitle: "باقة العائلية",
      userId: userId,
      date: new Date(today.getTime() - 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      distance: 6,
      pickupLocation: "حي الياسمين، الرياض",
      deliveryLocation: "الأحد الماضي 5:00 مساءً",
      notes: "رحلة عائلية رائعة! السائق كان محترماً جداً مع الأطفال 👨‍👩‍👧‍👦",
      totalPrice: 400,
      status: "completed",
      createdAt: new Date(today.getTime() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "RK1004",
      serviceId: "hourly",
      serviceTitle: "باقة بالساعة",
      userId: userId,
      date: new Date(today.getTime() + 1 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      distance: 8,
      pickupLocation: "الملز، الرياض",
      deliveryLocation: "غداً 9:00 صباحاً",
      notes: "جولة تسوق في المولات",
      totalPrice: 380,
      status: "confirmed",
      createdAt: new Date(today.getTime() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "RK1005",
      serviceId: "airport",
      serviceTitle: "باقة المطار",
      userId: userId,
      date: new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      distance: 4,
      pickupLocation: "العليا، الرياض",
      deliveryLocation: "الأسبوع الماضي 6:00 صباحاً",
      notes: "خدمة ممتازة! وصلت المطار في الوقت المحدد بفضل السائق ✈️",
      totalPrice: 360,
      status: "completed",
      createdAt: new Date(today.getTime() - 15 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "RK1006",
      serviceId: "economy",
      serviceTitle: "باقة الاقتصادية",
      userId: userId,
      date: new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      distance: 4,
      pickupLocation: "حي الربوة، الرياض",
      deliveryLocation: "الأحد القادم 11:00 صباحاً",
      notes: "زيارة عائلية",
      totalPrice: 210,
      status: "confirmed",
      createdAt: new Date(today.getTime() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "RK1007",
      serviceId: "business",
      serviceTitle: "باقة الأعمال",
      userId: userId,
      date: new Date(today.getTime() + 10 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      distance: 5,
      pickupLocation: "مركز الملك عبدالله المالي، الرياض",
      deliveryLocation: "الثلاثاء القادم 3:00 مساءً",
      notes: "لقاء مع عملاء",
      totalPrice: 430,
      status: "confirmed",
      createdAt: new Date(today.getTime() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "RK1008",
      serviceId: "family",
      serviceTitle: "باقة العائلية",
      userId: userId,
      date: new Date(today.getTime() - 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      distance: 7,
      pickupLocation: "الحمراء، الرياض",
      deliveryLocation: "منذ أسبوعين 4:00 مساءً",
      notes: "رحلة للمنتزه - الأطفال استمتعوا كثيراً! 🎉",
      totalPrice: 455,
      status: "completed",
      createdAt: new Date(today.getTime() - 20 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "RK1009",
      serviceId: "hourly",
      serviceTitle: "باقة بالساعة",
      userId: userId,
      date: new Date(today.getTime() + 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      distance: 12,
      pickupLocation: "النخيل، الرياض",
      deliveryLocation: "السبت 1:00 مساءً",
      notes: "يوم كامل للمشاوير",
      totalPrice: 520,
      status: "confirmed",
      createdAt: new Date(today.getTime() - 4 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "RK1010",
      serviceId: "airport",
      serviceTitle: "باقة المطار",
      userId: userId,
      date: new Date(today.getTime() - 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      distance: 3,
      pickupLocation: "الورود، الرياض",
      deliveryLocation: "منذ 5 أيام 7:00 صباحاً",
      notes: "رحلة عمل - سائق محترف ومتعاون 🚗",
      totalPrice: 300,
      status: "completed",
      createdAt: new Date(today.getTime() - 12 * 24 * 60 * 60 * 1000).toISOString(),
    },
  ];

  return bookings.sort((a, b) => {
    const dateA = new Date(a.date).getTime();
    const dateB = new Date(b.date).getTime();
    const now = today.getTime();
    
    // Sort by status first (confirmed before completed)
    if (a.status !== b.status) {
      return a.status === 'confirmed' ? -1 : 1;
    }
    
    // For confirmed bookings, sort by upcoming date
    if (a.status === 'confirmed') {
      return dateA - dateB;
    }
    
    // For completed bookings, sort by most recent
    return dateB - dateA;
  });
};

// Initialize demo data when user logs in
export const initializeDemoData = (userId: string): void => {
  // Always create fresh demo bookings for demo account
  if (userId === "demo@alrafikmotors.shop" || userId === "demo@zoneauto.shop" || userId === "demo@proxtop.shop" || userId === "demo@tawseel.shop" || userId === "demo@masarlimted.shop") {
    const demoBookings = createDemoBookings(userId);
    localStorage.setItem("bookings", JSON.stringify(demoBookings));
  }
};
