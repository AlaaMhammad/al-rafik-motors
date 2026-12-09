import { Link } from "react-router";
import { Star, TrendingUp, Award, Car, ChevronLeft, Clock, Shield, MapPin, Calendar, User, Sparkles, Briefcase, Users, Plane } from "lucide-react";
import { getCurrentUser } from "../utils/auth";
import { services } from "../data/services";

export function HomePage() {
  const user = getCurrentUser();

  const quickServices = services.slice(0, 3);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50/30 to-green-100">
      {/* Header */}
      <div className="text-white relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #1a4d2e 0%, #2e6b47 100%)' }}>
        {/* Decorative circles */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-32 translate-x-32"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-24 -translate-x-24"></div>
        
        <div className="max-w-md mx-auto px-4 py-6 relative z-10">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 bg-white/90 rounded-2xl flex items-center justify-center shadow-lg transform -rotate-6 hover:rotate-0 transition-transform">
                <span className="text-3xl">🛣️</span>
              </div>
              <div>
                <h1 className="text-2xl font-black">AL RAFIK MOTORS</h1>
                <p className="text-green-100 text-xs font-medium">سائقك الخاص 🚗</p>
              </div>
            </div>
            <Link to="/profile" className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center hover:bg-white/30 transition-all transform hover:scale-105">
              <User className="w-6 h-6 text-white" />
            </Link>
          </div>

          <div className="bg-white/15 backdrop-blur-xl rounded-3xl p-5 border border-white/20 shadow-xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100 text-sm mb-1 flex items-center gap-1">
                  <Sparkles className="w-4 h-4" />
                  مرحباً،
                </p>
                <p className="text-2xl font-bold">{user?.name}</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg" style={{ background: 'linear-gradient(135deg, #ffeb3b 0%, #ff9800 100%)' }}>
                  <Star className="w-8 h-8 text-white" fill="white" />
                </div>
                <p className="text-xs text-green-100 mt-1 font-bold">عميل مميز</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="max-w-md mx-auto px-4 -mt-8 mb-6 relative z-20">
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl shadow-slate-200/50 p-4 text-center border border-white/50 transform hover:scale-105 transition-transform">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-2 shadow-lg" style={{ background: 'linear-gradient(135deg, #22c55e 0%, #10b981 100%)' }}>
              <Star className="w-6 h-6 text-white" fill="white" />
            </div>
            <p className="text-2xl font-black text-gray-900">4.9</p>
            <p className="text-xs text-gray-500 font-medium">التقييم</p>
          </div>
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl shadow-slate-200/50 p-4 text-center border border-white/50 transform hover:scale-105 transition-transform">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-2 shadow-lg" style={{ background: 'linear-gradient(135deg, #1a4d2e 0%, #2e6b47 100%)' }}>
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <p className="text-2xl font-black text-gray-900">42</p>
            <p className="text-xs text-gray-500 font-medium">رحلة</p>
          </div>
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl shadow-slate-200/50 p-4 text-center border border-white/50 transform hover:scale-105 transition-transform">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-2 shadow-lg" style={{ background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)' }}>
              <Award className="w-6 h-6 text-white" />
            </div>
            <p className="text-2xl font-black text-gray-900">VIP</p>
            <p className="text-xs text-gray-500 font-medium">المستوى</p>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="max-w-md mx-auto px-4 mb-6">
        <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl shadow-slate-200/50 p-6 border border-white/50">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-black text-gray-900">احجز سائقك الآن 🚗</h2>
            <Link to="/booking" className="text-sm font-bold hover:underline" style={{ color: '#1a4d2e' }}>
              عرض الكل <ChevronLeft className="w-4 h-4 inline rotate-180" />
            </Link>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {quickServices.map((service) => {
              let Icon;
              if (service.icon === 'Car') Icon = Car;
              else if (service.icon === 'Briefcase') Icon = Briefcase;
              else if (service.icon === 'Users') Icon = Users;
              else Icon = Car;

              return (
                <Link
                  key={service.id}
                  to={`/booking/${service.id}`}
                  className="group block"
                >
                  <div className="rounded-2xl p-4 text-center transition-all transform hover:scale-105 hover:shadow-xl" style={{ backgroundColor: service.bgColor }}>
                    <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-2 shadow-lg" style={{ backgroundColor: service.iconColor }}>
                      <Icon className="w-7 h-7 text-white" strokeWidth={2.5} />
                    </div>
                    <p className="text-xs font-bold text-white mb-1">{service.title}</p>
                    <p className="text-sm font-black text-white">{service.basePrice} ر.س</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="max-w-md mx-auto px-4 pb-6">
        <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl shadow-slate-200/50 p-6 border border-white/50">
          <h2 className="text-xl font-black text-gray-900 mb-4">لماذا AL RAFIK MOTORS؟</h2>
          
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg" style={{ background: 'linear-gradient(135deg, #1a4d2e 0%, #2e6b47 100%)' }}>
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-black text-gray-900 mb-1">أمان وموثوقية</h3>
                <p className="text-sm text-gray-600">سائقون مرخصون ومؤمنون بالكامل</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg">
                <Clock className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-black text-gray-900 mb-1">خدمة 24/7</h3>
                <p className="text-sm text-gray-600">متاحون في أي وقت تحتاج فيه</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg">
                <MapPin className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-black text-gray-900 mb-1">تغطية شاملة</h3>
                <p className="text-sm text-gray-600">خدماتنا في جميع أنحاء المملكة</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}