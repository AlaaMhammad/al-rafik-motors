import { Link } from "react-router";
import { Car, Briefcase, Users, Clock, Plane, ChevronLeft } from "lucide-react";
import { services } from "../data/services";

const iconMap: Record<string, any> = {
  Car,
  Briefcase,
  Users,
  Clock,
  Plane,
};

export function BookingMainPage() {
  // ألوان مميزة لكل باقة
  const serviceColors = [
    "#1a4d2e",          // الاقتصادية
    "#2d5f3e",          // الأعمال
    "#3a7350",          // العائلية
    "#1a5c3a",          // بالساعة
    "#2e6b47",          // المطار
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50/30 to-green-100">
      {/* Header */}
      <div className="text-white relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #1a4d2e 0%, #2e6b47 100%)' }}>
        <div className="absolute top-0 left-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 -translate-x-16"></div>
        <div className="absolute bottom-0 right-0 w-24 h-24 bg-white/10 rounded-full translate-y-12 translate-x-12"></div>
        
        <div className="max-w-md mx-auto px-4 py-6 relative z-10">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-5xl">🛣️</span>
            <div>
              <h1 className="text-3xl font-bold">باقات السائق</h1>
              <p className="text-green-100 text-sm font-medium">اختر الباقة المناسبة لك 🚗</p>
            </div>
          </div>
        </div>
      </div>

      {/* Services Grid */}
      <div className="max-w-md mx-auto px-4 py-6">
        <div className="space-y-4">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon];
            const color = serviceColors[index];
            return (
              <Link
                key={service.id}
                to={`/booking/${service.id}`}
                className="block bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-all transform hover:scale-[1.02]"
              >
                <div className="relative h-48" style={{ background: `linear-gradient(135deg, ${color}, ${color}dd)` }}>
                  {/* Pattern Overlay */}
                  <div className="absolute inset-0 opacity-10">
                    <div className="absolute inset-0" style={{
                      backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
                      backgroundSize: '20px 20px'
                    }} />
                  </div>
                  
                  {/* Service Icon */}
                  <div className="absolute top-4 right-4 w-14 h-14 bg-white/95 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-lg">
                    {Icon && <Icon className="w-7 h-7" style={{ color }} />}
                  </div>
                  
                  {/* Service Info */}
                  <div className="absolute top-4 left-4 right-24">
                    <h3 className="text-xl font-black text-white mb-1">
                      {service.title}
                    </h3>
                    <p className="text-sm text-white/90 font-medium">
                      {service.description}
                    </p>
                  </div>

                  {/* Price Badge */}
                  <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm text-gray-900 px-4 py-2 rounded-xl shadow-lg">
                    <p className="text-xs opacity-70">يبدأ من</p>
                    <p className="text-xl font-bold">{service.basePrice} ريال</p>
                  </div>
                </div>

                <div className="p-5">
                  {/* Features */}
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    {service.features.slice(0, 4).map((feature, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-2 text-sm text-gray-700"
                      >
                        <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: color }} />
                        <span className="text-xs font-medium">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* Pricing Info */}
                  <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                    <span className="text-gray-600 font-medium">السعر بالساعة</span>
                    <div className="flex items-center gap-2">
                      <span className="font-black text-lg" style={{ color }}>
                        {service.pricePerHour} ريال/ساعة
                      </span>
                      <ChevronLeft className="w-5 h-5 text-gray-400 transform rotate-180" />
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Info Card */}
        <div className="mt-6 bg-white rounded-2xl shadow-md p-6 border-2" style={{ borderColor: '#1a4d2e' }}>
          <h3 className="font-bold text-gray-900 mb-3 text-lg">
            كيفية الحجز؟
          </h3>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0" style={{ backgroundColor: '#1a4d2e' }}>
                1
              </div>
              <p className="text-sm text-gray-700 pt-1">
                اختر باقة السائق المناسبة لاحتياجاتك
              </p>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0" style={{ backgroundColor: '#1a4d2e' }}>
                2
              </div>
              <p className="text-sm text-gray-700 pt-1">
                حدد عدد الساعات والمواعيد المطلوبة
              </p>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0" style={{ backgroundColor: '#1a4d2e' }}>
                3
              </div>
              <p className="text-sm text-gray-700 pt-1">
                استمتع برحلتك مع سائق محترف فوراً 🚗
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}