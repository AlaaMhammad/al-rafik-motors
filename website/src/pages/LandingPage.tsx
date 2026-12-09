import { Link } from "react-router";
import { 
  Car, 
  Shield, 
  Clock, 
  MapPin, 
  Star, 
  ChevronLeft,
  CheckCircle,
  Smartphone,
  Users,
  Award,
  TrendingUp,
  MessageCircle
} from "lucide-react";
import { useState } from "react";

export function LandingPage() {
  const [activeTab, setActiveTab] = useState<'ios' | 'android'>('ios');

  const features = [
    {
      icon: Shield,
      title: "أمان وموثوقية",
      description: "سائقون مرخصون ومؤمنون بالكامل لضمان سلامتك",
      color: "#1a4d2e"
    },
    {
      icon: Clock,
      title: "خدمة 24/7",
      description: "متاحون في أي وقت تحتاج فيه على مدار الساعة",
      color: "#2e6b47"
    },
    {
      icon: MapPin,
      title: "تغطية شاملة",
      description: "خدماتنا في جميع أنحاء المملكة العربية السعودية",
      color: "#3a7350"
    },
    {
      icon: Award,
      title: "سائقون محترفون",
      description: "فريق من السائقين المدربين وذوي الخبرة",
      color: "#1a5c3a"
    },
    {
      icon: TrendingUp,
      title: "أسعار منافسة",
      description: "باقات متنوعة تناسب جمي الميزانيات",
      color: "#2d5f3e"
    },
    {
      icon: Smartphone,
      title: "سهولة الاستخدام",
      description: "تطبيق بسيط وسهل للحجز في ثوانٍ",
      color: "#4a8c6a"
    }
  ];

  const reviews = [
    {
      name: "أحمد العتيبي",
      rating: 5,
      comment: "خدمة ممتازة! السائق كان محترف جداً وملتزم بالمواعيد. أنصح الجميع بالتطبيق.",
      avatar: "👨‍💼",
      date: "منذ أسبوعين"
    },
    {
      name: "فاطمة المطيري",
      rating: 5,
      comment: "استخدمت الباقة العائلية وكانت تجربة رائعة. السيارة نظيفة والسائق محترم جداً.",
      avatar: "👩",
      date: "منذ شهر"
    },
    {
      name: "محمد الغامدي",
      rating: 5,
      comment: "أفضل تطبيق للسائق بالساعة! الأسعار معقولة والخدمة ممتازة. استخدمه دائماً في رحلات العمل.",
      avatar: "👔",
      date: "منذ 3 أيام"
    },
    {
      name: "سارة القحطاني",
      rating: 5,
      comment: "تطبيق موثوق ومريح. استخدمته لتوصيل والدتي للمستشفى وكانت الخدمة احترافية جداً.",
      avatar: "👩‍⚕️",
      date: "منذ أسبوع"
    }
  ];

  const packages = [
    {
      title: "الاقتصادية",
      price: "80",
      features: ["سائق محترف", "سيارة مريحة", "مثالية للرحلات القصيرة", "أسعار منافسة"]
    },
    {
      title: "الأعمال",
      price: "120",
      features: ["سيارة فاخرة", "سائق بزي رسمي", "مثالية لرجال الأعمال", "خدمة VIP"],
      popular: true
    },
    {
      title: "العائلية",
      price: "100",
      features: ["سيارة عائلية واسعة", "مناسبة للعائلات", "مقاعد أطفال متوفرة", "راحة وأمان"]
    }
  ];

  const stats = [
    { number: "10,000+", label: "عميل سعيد" },
    { number: "50,000+", label: "رحلة ناجحة" },
    { number: "100+", label: "سائق محترف" },
    { number: "4.9", label: "تقييم العملاء" }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 backdrop-blur-xl border-b border-gray-200/50" style={{ backgroundColor: 'rgba(255, 255, 255, 0.9)' }}>
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg" style={{ background: 'linear-gradient(135deg, #1a4d2e 0%, #2e6b47 100%)' }}>
                <span className="text-2xl">🛣️</span>
              </div>
              <div>
                <h1 className="font-black text-lg" style={{ color: '#1a4d2e' }}>AL RAFIK MOTORS</h1>
                <p className="text-xs text-gray-600">سائقك الخاص</p>
              </div>
            </div>

            {/* Links */}
            <div className="hidden md:flex items-center gap-6">
              <a href="#features" className="text-gray-700 hover:text-green-700 font-medium transition-colors">المزايا</a>
              <a href="#packages" className="text-gray-700 hover:text-green-700 font-medium transition-colors">الباقات</a>
              <a href="#reviews" className="text-gray-700 hover:text-green-700 font-medium transition-colors">آراء العملاء</a>
              <Link to="/blog" className="text-gray-700 hover:text-green-700 font-medium transition-colors">المدونة</Link>
              <Link to="/contact" className="text-gray-700 hover:text-green-700 font-medium transition-colors">تواصل معنا</Link>
              <Link
                to="/login"
                className="px-6 py-2.5 text-white rounded-xl font-bold shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
                style={{ background: 'linear-gradient(135deg, #1a4d2e 0%, #2e6b47 100%)' }}
              >
                تسجيل الدخول
              </Link>
            </div>

            {/* Mobile Login Button */}
            <div className="md:hidden">
              <Link
                to="/login"
                className="px-4 py-2 text-white rounded-xl font-bold text-sm shadow-lg"
                style={{ background: 'linear-gradient(135deg, #1a4d2e 0%, #2e6b47 100%)' }}
              >
                دخول
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #1a4d2e 0%, #2e6b47 100%)' }}>
        {/* Decorative Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 right-10 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 left-10 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <div className="text-white">
              <div className="inline-block mb-4 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full">
                <p className="text-sm font-bold">🚗 الحل الأمثل لتنقلاتك اليومية</p>
              </div>
              
              <h1 className="text-5xl md:text-6xl font-black mb-6 leading-tight">
                سائقك الخاص
                <br />
                <span className="text-green-200">في أي وقت</span>
              </h1>
              
              <p className="text-xl text-green-100 mb-8 leading-relaxed">
                احجز سائقك المحترف بكل سهولة عبر التطبيق. خدمة موثوقة على مدار الساعة بأسعار منافسة في جميع أنحاء المملكة.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Link
                  to="/login"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-green-800 rounded-2xl font-bold text-lg shadow-2xl hover:shadow-3xl transition-all transform hover:scale-105"
                >
                  ابدأ الآن
                  <ChevronLeft className="w-5 h-5 rotate-180" />
                </Link>
                <a
                  href="#download"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 backdrop-blur-sm text-white rounded-2xl font-bold text-lg border-2 border-white/30 hover:bg-white/20 transition-all"
                >
                  <Smartphone className="w-5 h-5" />
                  حمّل التطبيق
                </a>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <p className="text-3xl font-black text-white mb-1">{stat.number}</p>
                    <p className="text-sm text-green-200">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* App Preview */}
            <div className="relative">
              <div className="relative z-10 transform hover:scale-105 transition-transform duration-500">
                <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/20">
                  <div className="text-center text-white">
                    <div className="w-32 h-32 mx-auto mb-6 rounded-3xl flex items-center justify-center shadow-2xl" style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.85) 100%)' }}>
                      <span className="text-7xl">🛣️</span>
                    </div>
                    <h3 className="text-2xl font-black mb-2">AL RAFIK MOTORS</h3>
                    <p className="text-green-200 mb-6">تطبيق السائق الخاص</p>
                    
                    <div className="space-y-3">
                      <div className="flex items-center gap-3 text-right bg-white/10 backdrop-blur-sm rounded-xl p-3">
                        <CheckCircle className="w-5 h-5 flex-shrink-0" />
                        <span className="text-sm font-medium">حجز سريع وسهل</span>
                      </div>
                      <div className="flex items-center gap-3 text-right bg-white/10 backdrop-blur-sm rounded-xl p-3">
                        <CheckCircle className="w-5 h-5 flex-shrink-0" />
                        <span className="text-sm font-medium">سائقون محترفون</span>
                      </div>
                      <div className="flex items-center gap-3 text-right bg-white/10 backdrop-blur-sm rounded-xl p-3">
                        <CheckCircle className="w-5 h-5 flex-shrink-0" />
                        <span className="text-sm font-medium">أسعار شفافة</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Decorative Elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-yellow-400 rounded-full blur-xl opacity-50"></div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-blue-400 rounded-full blur-xl opacity-50"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 bg-gradient-to-br from-green-50 to-emerald-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-block mb-4 px-4 py-2 rounded-full" style={{ background: 'linear-gradient(135deg, #1a4d2e15 0%, #2e6b4715 100%)' }}>
              <p className="text-sm font-bold" style={{ color: '#1a4d2e' }}>لماذا نحن؟</p>
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-4">
              مزايا تجعلنا الخيار الأفضل
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              نقدم لك تجربة فريدة من نوعها مع خدمات متميزة تضمن راحتك وأمانك
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2 border border-gray-100"
              >
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-lg transform group-hover:scale-110 transition-transform" style={{ backgroundColor: feature.color }}>
                  <feature.icon className="w-8 h-8 text-white" strokeWidth={2.5} />
                </div>
                <h3 className="text-xl font-black text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Packages Section */}
      <section id="packages" className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-block mb-4 px-4 py-2 rounded-full" style={{ background: 'linear-gradient(135deg, #1a4d2e15 0%, #2e6b4715 100%)' }}>
              <p className="text-sm font-bold" style={{ color: '#1a4d2e' }}>الباقات</p>
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-4">
              اختر الباقة المناسبة لك
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              لدينا باقات متنوعة تناسب جميع احتياجاتك بأسعار تنافسية
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {packages.map((pkg, index) => (
              <div
                key={index}
                className={`relative bg-white rounded-3xl p-8 border-2 transition-all transform hover:scale-105 ${
                  pkg.popular ? 'shadow-2xl' : 'shadow-lg hover:shadow-2xl'
                }`}
                style={{ borderColor: pkg.popular ? '#1a4d2e' : '#e5e7eb' }}
              >
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-6 py-2 text-white rounded-full shadow-lg font-bold text-sm" style={{ background: 'linear-gradient(135deg, #1a4d2e 0%, #2e6b47 100%)' }}>
                    الأكثر طلباً ⭐
                  </div>
                )}

                <div className="text-center mb-8">
                  <h3 className="text-2xl font-black text-gray-900 mb-4">{pkg.title}</h3>
                  <div className="flex items-end justify-center gap-2 mb-2">
                    <span className="text-5xl font-black" style={{ color: '#1a4d2e' }}>{pkg.price}</span>
                    <span className="text-gray-600 mb-2">ريال/ساعة</span>
                  </div>
                  <p className="text-sm text-gray-500">يبدأ السعر من</p>
                </div>

                <div className="space-y-4 mb-8">
                  {pkg.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: '#1a4d2e20' }}>
                        <CheckCircle className="w-4 h-4" style={{ color: '#1a4d2e' }} />
                      </div>
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>

                <Link
                  to="/login"
                  className={`block w-full text-center py-4 rounded-xl font-bold transition-all ${
                    pkg.popular
                      ? 'text-white shadow-lg hover:shadow-xl'
                      : 'border-2 hover:text-white'
                  }`}
                  style={
                    pkg.popular
                      ? { background: 'linear-gradient(135deg, #1a4d2e 0%, #2e6b47 100%)' }
                      : { borderColor: '#1a4d2e', color: '#1a4d2e' }
                  }
                  onMouseEnter={(e) => {
                    if (!pkg.popular) {
                      e.currentTarget.style.background = 'linear-gradient(135deg, #1a4d2e 0%, #2e6b47 100%)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!pkg.popular) {
                      e.currentTarget.style.background = 'transparent';
                    }
                  }}
                >
                  احجز الآن
                </Link>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/login"
              className="inline-flex items-center gap-2 text-lg font-bold hover:underline"
              style={{ color: '#1a4d2e' }}
            >
              عرض جميع الباقات
              <ChevronLeft className="w-5 h-5 rotate-180" />
            </Link>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-20 px-4 bg-gradient-to-br from-green-50 to-emerald-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-block mb-4 px-4 py-2 rounded-full" style={{ background: 'linear-gradient(135deg, #1a4d2e15 0%, #2e6b4715 100%)' }}>
              <p className="text-sm font-bold" style={{ color: '#1a4d2e' }}>التقييمات</p>
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-4">
              ماذا يقول عملاؤنا؟
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              آلاف العملاء السعداء يثقون بخدماتنا يومياً
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {reviews.map((review, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all border border-gray-100"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl shadow-md" style={{ background: 'linear-gradient(135deg, #1a4d2e15 0%, #2e6b4715 100%)' }}>
                    {review.avatar}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-black text-gray-900 text-lg mb-1">{review.name}</h4>
                    <div className="flex items-center gap-2 mb-1">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <p className="text-sm text-gray-500">{review.date}</p>
                  </div>
                </div>
                <p className="text-gray-700 leading-relaxed">{review.comment}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <div className="inline-flex items-center gap-3 px-6 py-4 bg-white rounded-2xl shadow-lg">
              <div className="flex -space-x-2">
                <div className="w-10 h-10 rounded-full flex items-center justify-center border-2 border-white text-xl" style={{ background: 'linear-gradient(135deg, #1a4d2e 0%, #2e6b47 100%)' }}>👨‍💼</div>
                <div className="w-10 h-10 rounded-full flex items-center justify-center border-2 border-white text-xl" style={{ background: 'linear-gradient(135deg, #2e6b47 0%, #3a7350 100%)' }}>👩</div>
                <div className="w-10 h-10 rounded-full flex items-center justify-center border-2 border-white text-xl" style={{ background: 'linear-gradient(135deg, #3a7350 0%, #1a5c3a 100%)' }}>👔</div>
              </div>
              <div className="text-right">
                <p className="font-black text-gray-900">+10,000 عميل سعيد</p>
                <p className="text-sm text-gray-600">انضم إلى عائلتنا الك��يرة</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Download Section */}
      <section id="download" className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="rounded-3xl p-12 relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #1a4d2e 0%, #2e6b47 100%)' }}>
            {/* Decorative */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-32 translate-x-32"></div>
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full translate-y-32 -translate-x-32"></div>
            </div>

            <div className="relative z-10 text-center text-white">
              <div className="w-20 h-20 mx-auto mb-6 rounded-3xl flex items-center justify-center shadow-2xl bg-white/20 backdrop-blur-sm">
                <Smartphone className="w-10 h-10" />
              </div>
              
              <h2 className="text-4xl md:text-5xl font-black mb-4">
                حمّل التطبيق الآن
              </h2>
              <p className="text-xl text-green-100 mb-8 max-w-2xl mx-auto">
                متوفر على جميع الأجهزة. ابدأ رحلتك مع AL RAFIK MOTORS اليوم
              </p>

              {/* App Store Tabs */}
              <div className="flex justify-center gap-4 mb-8">
                <button
                  onClick={() => setActiveTab('ios')}
                  className={`px-6 py-3 rounded-xl font-bold transition-all ${
                    activeTab === 'ios'
                      ? 'bg-white text-green-800 shadow-xl'
                      : 'bg-white/20 text-white hover:bg-white/30'
                  }`}
                >
                   App Store
                </button>
                <button
                  onClick={() => setActiveTab('android')}
                  className={`px-6 py-3 rounded-xl font-bold transition-all ${
                    activeTab === 'android'
                      ? 'bg-white text-green-800 shadow-xl'
                      : 'bg-white/20 text-white hover:bg-white/30'
                  }`}
                >
                   Google Play
                </button>
              </div>

              {/* Download Links */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                {activeTab === 'ios' ? (
                  <a
                    href="#"
                    className="inline-flex items-center gap-3 px-8 py-4 bg-white text-gray-900 rounded-2xl font-bold shadow-2xl hover:shadow-3xl transition-all transform hover:scale-105"
                  >
                    <div className="text-3xl"></div>
                    <div className="text-right">
                      <p className="text-xs text-gray-600">التحميل من</p>
                      <p className="text-lg font-black">App Store</p>
                    </div>
                  </a>
                ) : (
                  <a
                    href="#"
                    className="inline-flex items-center gap-3 px-8 py-4 bg-white text-gray-900 rounded-2xl font-bold shadow-2xl hover:shadow-3xl transition-all transform hover:scale-105"
                  >
                    <div className="text-3xl">🤖</div>
                    <div className="text-right">
                      <p className="text-xs text-gray-600">التحميل من</p>
                      <p className="text-lg font-black">Google Play</p>
                    </div>
                  </a>
                )}
              </div>

              <p className="mt-6 text-sm text-green-200">
                مجاني بالكامل • بدون إعلانات • آمن 100%
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-green-50 to-emerald-50">
        <div className="max-w-4xl mx-auto text-center">
          <Users className="w-16 h-16 mx-auto mb-6" style={{ color: '#1a4d2e' }} />
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-6">
            جاهز للانطلاق؟
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            انضم إلى آلاف العملاء السعداء واستمتع بخدمة سائق محترف في أي وقت
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/login"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 text-white rounded-2xl font-bold text-lg shadow-xl hover:shadow-2xl transition-all transform hover:scale-105"
              style={{ background: 'linear-gradient(135deg, #1a4d2e 0%, #2e6b47 100%)' }}
            >
              سجل الآن مجاناً
              <ChevronLeft className="w-5 h-5 rotate-180" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-gray-900 rounded-2xl font-bold text-lg shadow-lg hover:shadow-xl transition-all border-2 border-gray-200"
            >
              <MessageCircle className="w-5 h-5" />
              تواصل معنا
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg" style={{ background: 'linear-gradient(135deg, #1a4d2e 0%, #2e6b47 100%)' }}>
                  <span className="text-2xl">🛣️</span>
                </div>
                <div>
                  <h3 className="font-black text-lg">AL RAFIK MOTORS</h3>
                  <p className="text-xs text-gray-400">سائقك الخاص</p>
                </div>
              </div>
              <p className="text-sm text-gray-400 leading-relaxed">
                نوفر لك خدمة سائق محترف بكل سهولة وأمان في جميع أنحاء المملكة.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-bold mb-4">روابط سريعة</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#features" className="hover:text-white transition-colors">المزايا</a></li>
                <li><a href="#packages" className="hover:text-white transition-colors">الباقات</a></li>
                <li><a href="#reviews" className="hover:text-white transition-colors">آراء العملاء</a></li>
                <li><Link to="/blog" className="hover:text-white transition-colors">المدونة</Link></li>
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h4 className="font-bold mb-4">قانوني</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link to="/privacy" className="hover:text-white transition-colors">سياسة الخصوصية</Link></li>
                <li><Link to="/terms" className="hover:text-white transition-colors">الشروط والأحكام</Link></li>
                <li><Link to="/contact" className="hover:text-white transition-colors">تواصل معنا</Link></li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-bold mb-4">تواصل معنا</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>📧 info@alrafikmotors.shop</li>
                <li>📱 +966 50 123 4567</li>
                <li>📍 الرياض، المملكة العربية السعودية</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center">
            <p className="text-sm text-gray-400">
              © 2026 AL RAFIK MOTORS. جميع الحقوق محفوظة.
              {" | "}
              <a 
                href="https://hoskadev.com/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="hover:text-white transition-colors font-medium"
                style={{ color: '#2e6b47' }}
              >
                تطوير Hoska Dev
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}