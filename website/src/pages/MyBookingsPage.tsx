import { useState, useEffect } from "react";
import { Link } from "react-router";
import { 
  MapPin, 
  CheckCircle, 
  AlertCircle,
  Package,
  Sparkles,
  TrendingUp,
  Calendar as CalendarIcon,
  DollarSign,
  Clock
} from "lucide-react";
import { getCurrentUser } from "../utils/auth";
import { getUserBookings, Booking } from "../utils/booking";
import { ResetDemoButton } from "../components/ResetDemoButton";

const statusConfig = {
  all: {
    label: "الكل",
    icon: Package,
    color: "text-green-600",
    bgColor: "bg-green-50",
    borderColor: "border-green-200",
    gradientFrom: "from-green-600",
    gradientTo: "to-emerald-600"
  },
  confirmed: {
    label: "جاري التنفيذ",
    icon: AlertCircle,
    color: "text-emerald-600",
    bgColor: "bg-emerald-50",
    borderColor: "border-emerald-200",
    gradientFrom: "from-emerald-500",
    gradientTo: "to-emerald-600"
  },
  completed: {
    label: "مكتملة",
    icon: CheckCircle,
    color: "text-teal-600",
    bgColor: "bg-teal-50",
    borderColor: "border-teal-200",
    gradientFrom: "from-teal-500",
    gradientTo: "to-teal-600"
  },
};

export function MyBookingsPage() {
  const user = getCurrentUser();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [filter, setFilter] = useState<"all" | Booking["status"]>("all");
  
  useEffect(() => {
    if (user) {
      const userBookings = getUserBookings(user.email);
      setBookings(userBookings.sort((a, b) => 
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      ));
    }
  }, [user?.email]);
  
  const filteredBookings = filter === "all" 
    ? bookings 
    : bookings.filter(b => b.status === filter);
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50/30 to-green-100">
      {/* Header */}
      <div className="text-white relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #1a4d2e 0%, #2e6b47 100%)' }}>
        {/* Decorative */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full -translate-y-32 -translate-x-32"></div>
        <div className="absolute bottom-0 right-0 w-48 h-48 bg-white/5 rounded-full translate-y-24 translate-x-24"></div>
        
        <div className="max-w-md mx-auto px-4 py-8 relative z-10">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-lg">
              <span className="text-3xl">🛣️</span>
            </div>
            <div>
              <h1 className="text-3xl font-black">حجوزاتي</h1>
              <p className="text-green-100 text-sm font-medium">رحلاتك مع السائق 🚗</p>
            </div>
          </div>
          
          {/* Stats */}
          <div className="grid grid-cols-3 gap-3 mt-6">
            <div className="bg-white/15 backdrop-blur-md rounded-2xl p-3 border border-white/20">
              <div className="flex items-center gap-2 mb-1">
                <CalendarIcon className="w-4 h-4" />
                <p className="text-xs text-green-100">الكل</p>
              </div>
              <p className="text-2xl font-black">{bookings.length}</p>
            </div>
            <div className="bg-white/15 backdrop-blur-md rounded-2xl p-3 border border-white/20">
              <div className="flex items-center gap-2 mb-1">
                <TrendingUp className="w-4 h-4" />
                <p className="text-xs text-green-100">نشطة</p>
              </div>
              <p className="text-2xl font-black">{bookings.filter(b => b.status === "confirmed").length}</p>
            </div>
            <div className="bg-white/15 backdrop-blur-md rounded-2xl p-3 border border-white/20">
              <div className="flex items-center gap-2 mb-1">
                <CheckCircle className="w-4 h-4" />
                <p className="text-xs text-green-100">مكتملة</p>
              </div>
              <p className="text-2xl font-black">{bookings.filter(b => b.status === "completed").length}</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Filters */}
      <div className="max-w-md mx-auto px-4 -mt-4 mb-4 relative z-10">
        <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl shadow-slate-200/50 p-2 flex gap-2 overflow-x-auto border border-white/50">
          <button
            onClick={() => setFilter("all")}
            className={`px-5 py-3 rounded-xl font-black whitespace-nowrap transition-all transform hover:scale-105 ${
              filter === "all"
                ? "text-white shadow-lg"
                : "text-gray-600 hover:bg-gray-100"
            }`}
            style={{
              ...(filter === "all" && { background: 'linear-gradient(135deg, #1a4d2e 0%, #2e6b47 100%)' })
            }}
          >
            الكل ({bookings.length})
          </button>
          <button
            onClick={() => setFilter("confirmed")}
            className={`px-5 py-3 rounded-xl font-black whitespace-nowrap transition-all transform hover:scale-105 ${
              filter === "confirmed"
                ? "bg-gradient-to-br from-emerald-500 to-emerald-600 text-white shadow-lg"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            نشطة ({bookings.filter(b => b.status === "confirmed").length})
          </button>
          <button
            onClick={() => setFilter("completed")}
            className={`px-5 py-3 rounded-xl font-black whitespace-nowrap transition-all transform hover:scale-105 ${
              filter === "completed"
                ? "bg-gradient-to-br from-teal-500 to-teal-600 text-white shadow-lg"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            مكتملة ({bookings.filter(b => b.status === "completed").length})
          </button>
        </div>
      </div>
      
      {/* Bookings List */}
      <div className="max-w-md mx-auto px-4 pb-6">
        {filteredBookings.length === 0 ? (
          <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl shadow-slate-200/50 p-8 text-center border border-white/50">
            <div className="w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-4" style={{ background: 'linear-gradient(135deg, #1a4d2e 0%, #2e6b47 100%)' }}>
              <span className="text-5xl">🚗</span>
            </div>
            <h3 className="text-2xl font-black text-gray-900 mb-2">
              لا توجد حجوزات
            </h3>
            <p className="text-gray-600 mb-6 font-medium">
              احجز سائقك الخاص الآن واستمتع برحلة مريحة 🛣️
            </p>
            <Link
              to="/booking"
              className="inline-flex items-center gap-2 text-white px-8 py-4 rounded-2xl font-black hover:shadow-xl transition-all transform hover:scale-105 shadow-lg"
              style={{ background: 'linear-gradient(135deg, #1a4d2e 0%, #2e6b47 100%)' }}
            >
              <Sparkles className="w-5 h-5" />
              احجز سائق
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredBookings.map((booking) => {
              const statusInfo = statusConfig[booking.status] || statusConfig.confirmed;
              const StatusIcon = statusInfo.icon;
              
              return (
                <div
                  key={booking.id}
                  className={`bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl shadow-slate-200/50 overflow-hidden border-2 ${statusInfo.borderColor} transform hover:scale-[1.01] transition-transform`}
                >
                  <div className={`bg-gradient-to-r ${statusInfo.gradientFrom} ${statusInfo.gradientTo} px-5 py-4 flex items-center justify-between`}>
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-white/30 backdrop-blur-sm rounded-xl flex items-center justify-center">
                        <StatusIcon className="w-5 h-5 text-white" strokeWidth={2.5} />
                      </div>
                      <span className="font-black text-white">
                        {statusInfo.label}
                      </span>
                    </div>
                    <span className="text-sm text-white/80 font-medium">
                      #{booking.id}
                    </span>
                  </div>
                  
                  <div className="p-5">
                    <h3 className="text-xl font-black text-gray-900 mb-4 flex items-center gap-2">
                      <span>{booking.serviceTitle}</span>
                    </h3>
                    
                    <div className="space-y-3 mb-4">
                      <div className="flex items-start gap-3 bg-green-50 rounded-2xl p-3">
                        <div className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: 'linear-gradient(135deg, #1a4d2e 0%, #2e6b47 100%)' }}>
                          <MapPin className="w-5 h-5 text-white" />
                        </div>
                        <div className="flex-1">
                          <p className="text-xs text-gray-500 font-bold mb-1">نقطة الانطلاق</p>
                          <p className="font-bold text-gray-900 text-sm">
                            {booking.pickupLocation || "غير محدد"}
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-start gap-3 bg-emerald-50 rounded-2xl p-3">
                        <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center flex-shrink-0">
                          <CalendarIcon className="w-5 h-5 text-white" />
                        </div>
                        <div className="flex-1">
                          <p className="text-xs text-gray-500 font-bold mb-1">التاريخ والوقت</p>
                          <p className="font-bold text-gray-900 text-sm">
                            {booking.deliveryLocation || "غير محدد"}
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-start gap-3 bg-blue-50 rounded-2xl p-3">
                        <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center flex-shrink-0">
                          <Clock className="w-5 h-5 text-white" />
                        </div>
                        <div className="flex-1">
                          <p className="text-xs text-gray-500 font-bold mb-1">عدد الساعات</p>
                          <p className="font-bold text-gray-900 text-sm">
                            {booking.distance} ساعة
                          </p>
                        </div>
                      </div>
                      
                      {booking.notes && (
                        <div className="bg-amber-50 rounded-2xl p-3 border-r-4 border-amber-400">
                          <p className="text-xs text-gray-500 font-bold mb-1">ملاحظات إضافية</p>
                          <p className="text-sm text-gray-700 font-medium">{booking.notes}</p>
                        </div>
                      )}
                    </div>
                    
                    <div className="flex items-center justify-between pt-4 border-t-2 border-gray-100">
                      <div className="flex items-center gap-2 text-gray-600">
                        <DollarSign className="w-5 h-5" />
                        <span className="font-bold">المبلغ الإجمالي</span>
                      </div>
                      <span className={`text-2xl font-black ${statusInfo.color}`}>
                        {booking.totalPrice} ر.س
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
      
      {/* Reset Demo Button */}
      <ResetDemoButton />
    </div>
  );
}
