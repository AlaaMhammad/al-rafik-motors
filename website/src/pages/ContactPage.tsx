import { Link } from "react-router";
import { useState } from "react";
import { 
  ArrowRight, 
  Mail, 
  Phone, 
  MapPin, 
  Send, 
  CheckCircle,
  MessageCircle,
  Clock,
  Globe
} from "lucide-react";

export function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      
      // Reset after 3 seconds
      setTimeout(() => {
        setSubmitted(false);
        setFormData({
          name: "",
          email: "",
          phone: "",
          subject: "",
          message: ""
        });
      }, 3000);
    }, 1500);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 flex items-center justify-center px-4">
        <div className="max-w-md w-full">
          <div className="bg-white rounded-3xl shadow-2xl p-8 text-center">
            <div className="w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl animate-bounce-slow" style={{ background: 'linear-gradient(135deg, #1a4d2e 0%, #2e6b47 100%)' }}>
              <CheckCircle className="w-14 h-14 text-white" strokeWidth={2.5} />
            </div>
            
            <h2 className="text-3xl font-black text-gray-900 mb-4">
              تم إرسال رسالتك! 🎉
            </h2>
            
            <p className="text-gray-600 mb-6 leading-relaxed">
              شكراً لتواصلك معنا. سنرد عليك في أقرب وقت ممكن.
            </p>

            <Link
              to="/"
              className="inline-block px-8 py-4 text-white rounded-2xl font-bold shadow-lg hover:shadow-xl transition-all"
              style={{ background: 'linear-gradient(135deg, #1a4d2e 0%, #2e6b47 100%)' }}
            >
              العودة للرئيسية
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50">
      {/* Header */}
      <div className="text-white relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #1a4d2e 0%, #2e6b47 100%)' }}>
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-32 translate-x-32"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full translate-y-32 -translate-x-32"></div>
        </div>

        <div className="max-w-6xl mx-auto px-4 py-12 relative z-10">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-white mb-8 hover:opacity-80 transition-opacity font-medium group"
          >
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            <span className="font-bold">العودة للرئيسية</span>
          </Link>

          <div className="text-center">
            <div className="inline-block mb-4 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full">
              <p className="text-sm font-bold">📞 نحن هنا لمساعدتك</p>
            </div>
            <h1 className="text-5xl md:text-6xl font-black mb-4">تواصل معنا</h1>
            <p className="text-xl text-green-100 max-w-2xl mx-auto">
              لديك استفسار أو تحتاج إلى مساعدة؟ فريقنا جاهز للرد عليك
            </p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Contact Info */}
          <div className="space-y-6">
            <div className="bg-white rounded-3xl shadow-xl p-8">
              <h2 className="text-2xl font-black text-gray-900 mb-6">معلومات الاتصال</h2>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg" style={{ background: 'linear-gradient(135deg, #1a4d2e 0%, #2e6b47 100%)' }}>
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-black text-gray-900 mb-1">البريد الإلكتروني</h3>
                    <a href="mailto:info@alrafikmotors.shop" className="text-gray-600 hover:text-green-700 transition-colors">
                      info@alrafikmotors.shop
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-black text-gray-900 mb-1">الهاتف</h3>
                    <a href="tel:+966501234567" className="text-gray-600 hover:text-green-700 transition-colors" dir="ltr">
                      +966 50 123 4567
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-black text-gray-900 mb-1">العنوان</h3>
                    <p className="text-gray-600">
                      الرياض، المملكة العربية السعودية
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg">
                    <Clock className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-black text-gray-900 mb-1">ساعات العمل</h3>
                    <p className="text-gray-600">24/7 - متاحون دائماً لخدمتك</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="bg-white rounded-3xl shadow-xl p-8">
              <h2 className="text-2xl font-black text-gray-900 mb-6">تابعنا</h2>
              
              <div className="grid grid-cols-2 gap-4">
                <a
                  href="#"
                  className="flex items-center justify-center gap-2 px-4 py-3 bg-gray-100 rounded-xl font-bold text-gray-900 hover:bg-gray-200 transition-all"
                >
                  <span className="text-xl">🐦</span>
                  <span>تويتر</span>
                </a>
                <a
                  href="#"
                  className="flex items-center justify-center gap-2 px-4 py-3 bg-gray-100 rounded-xl font-bold text-gray-900 hover:bg-gray-200 transition-all"
                >
                  <span className="text-xl">📘</span>
                  <span>فيسبوك</span>
                </a>
                <a
                  href="#"
                  className="flex items-center justify-center gap-2 px-4 py-3 bg-gray-100 rounded-xl font-bold text-gray-900 hover:bg-gray-200 transition-all"
                >
                  <span className="text-xl">📸</span>
                  <span>إنستجرام</span>
                </a>
                <a
                  href="#"
                  className="flex items-center justify-center gap-2 px-4 py-3 bg-gray-100 rounded-xl font-bold text-gray-900 hover:bg-gray-200 transition-all"
                >
                  <span className="text-xl">💼</span>
                  <span>لينكد إن</span>
                </a>
              </div>
            </div>

            {/* Powered By */}
            <div className="bg-white rounded-3xl shadow-xl p-8 border-2" style={{ borderColor: '#1a4d2e' }}>
              <div className="flex items-center gap-3 mb-4">
                <Globe className="w-8 h-8" style={{ color: '#1a4d2e' }} />
                <h3 className="text-xl font-black text-gray-900">تطوير التطبيق</h3>
              </div>
              <p className="text-gray-700 leading-relaxed mb-4">
                تم تطوير تطبيق AL RAFIK MOTORS بواسطة{" "}
                <a 
                  href="https://hoskadev.com/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="font-bold hover:underline"
                  style={{ color: '#1a4d2e' }}
                >
                  Hoska Dev
                </a>
                {" "}- الشركة الرائدة في تطوير التطبيقات والحلول البرمجية المبتكرة.
              </p>
              <a
                href="https://hoskadev.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 text-white rounded-xl font-bold shadow-lg hover:shadow-xl transition-all"
                style={{ background: 'linear-gradient(135deg, #1a4d2e 0%, #2e6b47 100%)' }}
              >
                <Globe className="w-5 h-5" />
                زيارة Hoska Dev
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-3xl shadow-xl p-8">
            <div className="flex items-center gap-3 mb-6">
              <MessageCircle className="w-8 h-8" style={{ color: '#1a4d2e' }} />
              <h2 className="text-2xl font-black text-gray-900">أرسل لنا رسالة</h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Name */}
              <div className="group">
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  الاسم الكامل *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3.5 border-2 border-gray-200 rounded-2xl focus:border-green-600 focus:ring-2 focus:ring-green-500/20 outline-none transition-all bg-gray-50/50 hover:bg-white"
                  placeholder="أدخل اسمك الكامل"
                />
              </div>

              {/* Email */}
              <div className="group">
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  البريد الإلكتروني *
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3.5 border-2 border-gray-200 rounded-2xl focus:border-green-600 focus:ring-2 focus:ring-green-500/20 outline-none transition-all bg-gray-50/50 hover:bg-white"
                  placeholder="example@email.com"
                  dir="ltr"
                />
              </div>

              {/* Phone */}
              <div className="group">
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  رقم الجوال *
                </label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-3.5 border-2 border-gray-200 rounded-2xl focus:border-green-600 focus:ring-2 focus:ring-green-500/20 outline-none transition-all bg-gray-50/50 hover:bg-white"
                  placeholder="+966501234567"
                  dir="ltr"
                />
              </div>

              {/* Subject */}
              <div className="group">
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  الموضوع *
                </label>
                <select
                  required
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full px-4 py-3.5 border-2 border-gray-200 rounded-2xl focus:border-green-600 focus:ring-2 focus:ring-green-500/20 outline-none transition-all bg-gray-50/50 hover:bg-white"
                >
                  <option value="">اختر الموضوع</option>
                  <option value="general">استفسار عام</option>
                  <option value="booking">مشكلة في الحجز</option>
                  <option value="driver">الإبلاغ عن سائق</option>
                  <option value="payment">مشكلة في الدفع</option>
                  <option value="suggestion">اقتراح أو ملاحظة</option>
                  <option value="partnership">فرصة شراكة</option>
                  <option value="other">أخرى</option>
                </select>
              </div>

              {/* Message */}
              <div className="group">
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  الرسالة *
                </label>
                <textarea
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={6}
                  className="w-full px-4 py-3.5 border-2 border-gray-200 rounded-2xl focus:border-green-600 focus:ring-2 focus:ring-green-500/20 outline-none transition-all resize-none bg-gray-50/50 hover:bg-white"
                  placeholder="اكتب رسالتك هنا..."
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full text-white py-4 rounded-2xl font-bold text-lg shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden group transform hover:scale-[1.02] active:scale-[0.98]"
                style={{ background: 'linear-gradient(135deg, #1a4d2e 0%, #2e6b47 100%)' }}
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  {loading ? (
                    <>
                      <div className="animate-spin w-5 h-5 border-2 border-white rounded-full border-t-transparent"></div>
                      جاري الإرسال...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      إرسال الرسالة
                    </>
                  )}
                </span>
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ background: 'linear-gradient(135deg, #2e6b47 0%, #1a4d2e 100%)' }}></div>
              </button>
            </form>

            <p className="mt-6 text-sm text-gray-500 text-center">
              سنرد على رسالتك خلال 24 ساعة كحد أقصى
            </p>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-12 bg-white rounded-3xl shadow-xl p-8">
          <h2 className="text-3xl font-black text-gray-900 mb-8 text-center">
            أسئلة شائعة
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-6 bg-gray-50 rounded-2xl">
              <h3 className="font-black text-gray-900 mb-3">كيف يمكنني حجز سائق؟</h3>
              <p className="text-gray-600 leading-relaxed">
                قم بتسجيل الدخول، اختر الباقة المناسبة، حدد التفاصيل، واحصل على سائقك خلال دقائق!
              </p>
            </div>

            <div className="p-6 bg-gray-50 rounded-2xl">
              <h3 className="font-black text-gray-900 mb-3">هل الخدمة متاحة 24/7؟</h3>
              <p className="text-gray-600 leading-relaxed">
                نعم، خدماتنا متاحة على مدار الساعة طوال أيام الأسبوع.
              </p>
            </div>

            <div className="p-6 bg-gray-50 rounded-2xl">
              <h3 className="font-black text-gray-900 mb-3">ما هي طرق الدفع المتاحة؟</h3>
              <p className="text-gray-600 leading-relaxed">
                نقبل جميع طرق الدفع: نقداً، بطاقات ائتمان، وتحويل بنكي.
              </p>
            </div>

            <div className="p-6 bg-gray-50 rounded-2xl">
              <h3 className="font-black text-gray-900 mb-3">هل السائقون مرخصون ومؤمنون؟</h3>
              <p className="text-gray-600 leading-relaxed">
                بالطبع! جميع سائقينا مرخصون ومؤمنون بالكامل ومدربون على أعلى مستوى.
              </p>
            </div>
          </div>

          <div className="mt-8 text-center">
            <Link
              to="/help"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gray-100 rounded-2xl font-bold text-gray-900 hover:bg-gray-200 transition-all"
            >
              المزيد من الأسئلة الشائعة
              <ArrowRight className="w-5 h-5 rotate-180" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
