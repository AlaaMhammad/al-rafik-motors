import { useState } from "react";
import { useParams, useNavigate } from "react-router";
import { 
  ArrowRight, 
  Calendar, 
  Clock, 
  MapPin, 
  FileText,
  CheckCircle,
  Sparkles,
  Package,
  DollarSign,
  Car,
  Briefcase,
  Users,
  Plane
} from "lucide-react";
import { services } from "../data/services";
import { getCurrentUser } from "../utils/auth";
import { saveBooking, calculatePrice } from "../utils/booking";

const iconMap: Record<string, any> = {
  Car,
  Briefcase,
  Users,
  Clock,
  Plane,
};

export function BookingDetailsPage() {
  const { serviceId } = useParams();
  const navigate = useNavigate();
  const user = getCurrentUser();
  
  const service = services.find(s => s.id === serviceId);
  
  const [formData, setFormData] = useState({
    pickupLocation: "",
    deliveryLocation: "",
    distance: 5,
    notes: "",
  });
  
  const [showConfirmation, setShowConfirmation] = useState(false);
  
  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-emerald-50">
        <div className="text-center">
          <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600 font-medium">الخدمة غير موجودة</p>
        </div>
      </div>
    );
  }
  
  const Icon = iconMap[service.icon];
  const totalPrice = calculatePrice(service.basePrice, service.pricePerHour, formData.distance);
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!user) return;
    
    saveBooking({
      serviceId: service.id,
      serviceTitle: service.title,
      userId: user.email,
      pickupLocation: formData.pickupLocation,
      deliveryLocation: formData.deliveryLocation,
      distance: formData.distance,
      notes: formData.notes,
      totalPrice,
      status: "confirmed",
    });
    
    setShowConfirmation(true);
    
    setTimeout(() => {
      navigate("/my-bookings");
    }, 2000);
  };
  
  if (showConfirmation) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 via-emerald-50/30 to-green-100 px-4 relative overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 right-10 w-72 h-72 rounded-full blur-3xl animate-pulse" style={{ backgroundColor: '#1a4d2e30' }}></div>
          <div className="absolute bottom-20 left-10 w-96 h-96 rounded-full blur-3xl" style={{ backgroundColor: '#1a4d2e20' }}></div>
        </div>

        <div className="max-w-md w-full relative z-10">
          <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl shadow-green-300/50 p-8 text-center border border-white/50">
            <div className="relative inline-block mb-4">
              <div className="w-24 h-24 rounded-full flex items-center justify-center mx-auto shadow-2xl shadow-green-500/30 animate-bounce-slow" style={{ background: 'linear-gradient(135deg, #1a4d2e 0%, #2e6b47 100%)' }}>
                <CheckCircle className="w-14 h-14 text-white" strokeWidth={3} />
              </div>
              <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full flex items-center justify-center shadow-lg animate-ping" style={{ background: 'linear-gradient(135deg, #1a4d2e 0%, #2e6b47 100%)' }}>
                <Sparkles className="w-5 h-5 text-white" />
              </div>
            </div>
            
            <h2 className="text-3xl font-black text-gray-900 mb-2">تم الحجز بنجاح! 🎉</h2>
            <p className="text-gray-600 mb-6 font-medium">
              سيتم التواصل معك قريباً لتأكيد موعد الرحلة 🚗
            </p>
            
            <div className="rounded-2xl p-4 border-r-4" style={{ background: 'linear-gradient(to left, #dcfce7, #d1fae5)', borderColor: '#1a4d2e' }}>
              <p className="text-sm text-gray-500 mb-1 font-medium">رقم الحجز</p>
              <p className="text-xl font-black text-gray-900">#{Math.floor(Math.random() * 10000)}</p>
            </div>
            
            <div className="mt-6 text-sm text-gray-500 flex items-center justify-center gap-2">
              <div className="animate-spin w-4 h-4 border-2 border-green-200 rounded-full" style={{ borderTopColor: '#1a4d2e' }}></div>
              <span className="font-medium">جاري التحويل إلى صفحة حجوزاتي...</span>
            </div>
          </div>
        </div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50/30 to-green-100">
      {/* Header */}
      <div className="text-white relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #1a4d2e 0%, #2e6b47 100%)' }}>
        {/* Decorative */}
        <div className="absolute top-0 right-0 w-48 h-48 bg-white/5 rounded-full -translate-y-24 translate-x-24"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/5 rounded-full translate-y-16 -translate-x-16"></div>
        
        <div className="max-w-md mx-auto px-4 py-6 relative z-10">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 text-white mb-6 hover:opacity-80 transition-opacity font-medium group"
          >
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            <span className="font-bold">العودة للرئيسية</span>
          </button>
          
          <div className="flex items-center gap-4 mb-4">
            <div className="w-20 h-20 rounded-3xl flex items-center justify-center shadow-2xl transform -rotate-6 hover:rotate-0 transition-transform" style={{ backgroundColor: service.bgColor }}>
              {Icon && <Icon className="w-10 h-10" strokeWidth={2.5} style={{ color: service.iconColor }} />}
            </div>
            <div>
              <h1 className="text-3xl font-black mb-1">{service.title}</h1>
              <p className="text-green-100 text-sm font-medium">{service.description}</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Form */}
      <div className="max-w-md mx-auto px-4 py-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Pickup Location */}
          <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl shadow-green-200/50 p-5 border border-white/50">
            <label className="flex items-center gap-2 text-gray-900 font-black mb-3">
              <div className="w-8 h-8 rounded-xl flex items-center justify-center shadow-md" style={{ background: 'linear-gradient(135deg, #1a4d2e 0%, #2e6b47 100%)' }}>
                <MapPin className="w-5 h-5 text-white" />
              </div>
              <span>نقطة الانطلاق 📍</span>
            </label>
            <textarea
              required
              value={formData.pickupLocation}
              onChange={(e) => setFormData({ ...formData, pickupLocation: e.target.value })}
              rows={2}
              className="w-full px-4 py-3 border-2 border-green-200 rounded-2xl focus:outline-none resize-none bg-green-50/50 hover:bg-white transition-colors font-medium focus:border-green-600"
              placeholder="أدخل عنوان الانطلاق بالتفصيل..."
            />
          </div>

          {/* Delivery Location */}
          <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl shadow-emerald-200/50 p-5 border border-white/50">
            <label className="flex items-center gap-2 text-gray-900 font-black mb-3">
              <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-md">
                <Calendar className="w-5 h-5 text-white" />
              </div>
              <span>التاريخ والوقت 📅</span>
            </label>
            <textarea
              required
              value={formData.deliveryLocation}
              onChange={(e) => setFormData({ ...formData, deliveryLocation: e.target.value })}
              rows={2}
              className="w-full px-4 py-3 border-2 border-emerald-200 rounded-2xl focus:outline-none resize-none bg-emerald-50/50 hover:bg-white transition-colors font-medium focus:border-emerald-600"
              placeholder="حدد التاريخ والوقت المطلوب..."
            />
          </div>
          
          {/* Hours */}
          <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl shadow-green-200/50 p-5 border border-white/50">
            <label className="flex items-center gap-2 text-gray-900 font-black mb-3">
              <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center shadow-md">
                <Clock className="w-5 h-5 text-white" />
              </div>
              <span>عدد الساعات ⏱️</span>
            </label>
            <div className="grid grid-cols-4 gap-2 mb-3">
              {[3, 5, 8, 12].map((hours) => (
                <button
                  key={hours}
                  type="button"
                  onClick={() => setFormData({ ...formData, distance: hours })}
                  className={`py-3 px-4 rounded-2xl font-black transition-all transform hover:scale-105 shadow-md ${
                    formData.distance === hours
                      ? "text-white shadow-xl"
                      : "bg-gradient-to-br from-gray-100 to-gray-200 text-gray-700 hover:from-gray-200 hover:to-gray-300"
                  }`}
                  style={{
                    ...(formData.distance === hours && { background: 'linear-gradient(135deg, #1a4d2e 0%, #2e6b47 100%)' })
                  }}
                >
                  {hours}
                </button>
              ))}
            </div>
            <input
              type="number"
              min="1"
              value={formData.distance}
              onChange={(e) => setFormData({ ...formData, distance: Number(e.target.value) })}
              className="w-full px-4 py-3 border-2 border-green-200 rounded-2xl focus:outline-none bg-green-50/50 hover:bg-white transition-colors font-medium focus:border-green-600"
              placeholder="أو أدخل عدد الساعات"
            />
          </div>
          
          {/* Notes */}
          <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl shadow-green-200/50 p-5 border border-white/50">
            <label className="flex items-center gap-2 text-gray-900 font-black mb-3">
              <div className="w-8 h-8 bg-gradient-to-br from-teal-500 to-teal-600 rounded-xl flex items-center justify-center shadow-md">
                <FileText className="w-5 h-5 text-white" />
              </div>
              <span>ملاحظات إضافية 📝</span>
            </label>
            <textarea
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              rows={3}
              className="w-full px-4 py-3 border-2 border-green-200 rounded-2xl focus:outline-none resize-none bg-green-50/50 hover:bg-white transition-colors font-medium focus:border-green-600"
              placeholder="أي تفاصيل إضافية تود إضافتها..."
            />
          </div>
          
          {/* Price Summary */}
          <div className="rounded-3xl p-6 border border-white/20 shadow-2xl shadow-green-300/50 relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #1a4d2e 0%, #2e6b47 100%)' }}>
            {/* Decorative */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-16 translate-x-16"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full translate-y-12 -translate-x-12"></div>
            
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-4">
                <DollarSign className="w-6 h-6 text-yellow-300" strokeWidth={2.5} />
                <h3 className="font-black text-white text-xl">ملخص التكلفة 💰</h3>
              </div>
              
              <div className="space-y-3 text-sm">
                <div className="flex justify-between items-center bg-white/10 backdrop-blur-sm rounded-xl p-3 border border-white/20">
                  <span className="text-green-100 font-medium">السعر الأساسي</span>
                  <span className="font-black text-white">{service.basePrice} ر.س</span>
                </div>
                <div className="flex justify-between items-center bg-white/10 backdrop-blur-sm rounded-xl p-3 border border-white/20">
                  <span className="text-green-100 font-medium">السعر لكل ساعة</span>
                  <span className="font-black text-white">{service.pricePerHour} ر.س</span>
                </div>
                <div className="flex justify-between items-center bg-white/10 backdrop-blur-sm rounded-xl p-3 border border-white/20">
                  <span className="text-green-100 font-medium">عدد الساعات</span>
                  <span className="font-black text-white">{formData.distance} ساعة</span>
                </div>
                <div className="bg-white/20 backdrop-blur-md rounded-2xl p-4 border-2 border-white/30 mt-4">
                  <div className="flex justify-between items-center">
                    <span className="font-black text-white text-lg">الإجمالي</span>
                    <span className="text-3xl font-black text-yellow-300 drop-shadow-lg">
                      {totalPrice} ر.س
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Submit Button */}
          <button
            type="submit"
            className="w-full text-white py-5 rounded-3xl font-black text-lg shadow-2xl transition-all transform hover:scale-[1.02] active:scale-[0.98] relative overflow-hidden group"
            style={{ background: 'linear-gradient(135deg, #1a4d2e 0%, #2e6b47 100%)' }}
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              <Sparkles className="w-6 h-6" />
              تأكيد الحجز 🚗
            </span>
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ background: 'linear-gradient(135deg, #2e6b47 0%, #1a4d2e 100%)' }}></div>
          </button>
        </form>
      </div>
    </div>
  );
}
