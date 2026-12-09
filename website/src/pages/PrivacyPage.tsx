import { useNavigate } from "react-router";
import { 
  ArrowRight, 
  Shield, 
  Lock,
  Eye,
  Database,
  UserCheck,
  FileText,
  Sparkles,
  Phone,
  Mail
} from "lucide-react";

export function PrivacyPage() {
  const navigate = useNavigate();
  
  const sections = [
    {
      title: "المقدمة",
      icon: Shield,
      color: "green",
      content: [
        "في AL RAFIK MOTORS، نحن نقدر خصوصيتك ونلتزم بحماية معلوماتك الشخصية.",
        "هذه السياسة توضح كيفية جمع واستخدام وحماية بياناتك عند استخدام تطبيق خدمة السائق الخاص.",
        "باستخدامك للتطبيق، فإنك توافق على جمع واستخدام المعلومات وفقاً لهذه السياسة.",
      ]
    },
    {
      title: "المعلومات التي نجمعها",
      icon: Database,
      color: "emerald",
      content: [
        "معلومات الحساب: الاسم، البريد الإلكتروني، رقم الجوال، وكلمة المرور.",
        "معلومات الحجز: تفاصيل الرحلات، المواقع، التواريخ والأوقات المطلوبة.",
        "معلومات الدفع: تفاصيل الدفع يتم معالجتها عبر بوابات دفع آمنة ومعتمدة.",
        "معلومات الاستخدام: بيانات حول كيفية استخدامك للتطبيق لتحسين الخدمة.",
      ]
    },
    {
      title: "كيفية استخدام المعلومات",
      icon: Eye,
      color: "teal",
      content: [
        "تقديم وتحسين خدمات السائق الخاص وتنسيق الرحلات.",
        "التواصل معك بخصوص الحجوزات والتحديثات المهمة.",
        "معالجة المدفوعات وإدارة الحساب.",
        "تخصيص الخدمة لتناسب احتياجاتك.",
        "ضمان أمن وسلامة المنصة ومنع الاحتيال.",
      ]
    },
    {
      title: "مشاركة المعلومات",
      icon: UserCheck,
      color: "emerald",
      content: [
        "السائقون: نشارك المعلومات الضرورية مع السائقين المرخصين لتقديم الخدمة.",
        "بوابات الدفع: معلومات الدفع تُشارك فقط مع مزودي الدفع المعتمدين.",
        "الجهات القانونية: قد نكشف عن المعلومات إذا كان ذلك مطلوباً قانونياً.",
        "لن نبيع أو نؤجر معلوماتك الشخصية لأطراف ثالثة للأغراض التسويقية.",
      ]
    },
    {
      title: "أمن البيانات",
      icon: Lock,
      color: "green",
      content: [
        "نستخدم تقنيات التشفير المتقدمة لحماية بياناتك الشخصية.",
        "جميع المعلومات الحساسة يتم تخزينها بشكل آمن على خوادم محمية.",
        "نتبع أفضل الممارسات الأمنية لمنع الوصول غير المصرح به.",
        "سائقونا وموظفونا ملزمون بالحفاظ على سرية معلوماتك.",
      ]
    },
    {
      title: "حقوقك",
      icon: FileText,
      color: "teal",
      content: [
        "الوصول: يمكنك الوصول إلى معلوماتك الشخصية وتحديثها في أي وقت.",
        "الحذف: يمكنك طلب حذف حسابك وجميع بياناتك المرتبطة به.",
        "التصحيح: يمكنك تصحيح أي معلومات غير دقيقة في حسابك.",
        "الاعتراض: يمكنك الاعتراض على معالجة بياناتك في حالات معينة.",
        "للمزيد من المعلومات حول حقوقك، يرجى التواصل معنا.",
      ]
    },
  ];
  
  const colorClasses: Record<string, { bg: string; text: string; border: string; gradient: string }> = {
    emerald: { bg: "bg-emerald-50", text: "text-emerald-600", border: "border-emerald-200", gradient: "from-emerald-500 to-emerald-600" },
    green: { bg: "bg-green-50", text: "text-green-600", border: "border-green-200", gradient: "from-green-500 to-green-600" },
    teal: { bg: "bg-teal-50", text: "text-teal-600", border: "border-teal-200", gradient: "from-teal-500 to-teal-600" },
  };
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50/30 to-green-100">
      {/* Header */}
      <div className="text-white relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #1a4d2e 0%, #2e6b47 100%)' }}>
        {/* Decorative */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full -translate-y-32 -translate-x-32"></div>
        <div className="absolute bottom-0 right-0 w-48 h-48 bg-white/5 rounded-full translate-y-24 translate-x-24"></div>
        
        <div className="max-w-md mx-auto px-4 py-6 relative z-10">
          <button
            onClick={() => navigate("/profile")}
            className="flex items-center gap-2 mb-4 hover:opacity-80 transition-opacity font-medium group"
          >
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            <span>العودة</span>
          </button>
          
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-lg">
              <Shield className="w-9 h-9" strokeWidth={2.5} />
            </div>
            <div>
              <h1 className="text-3xl font-black">سياسة الخصوصية</h1>
              <p className="text-green-100 text-sm font-medium">نحافظ على خصوصيتك 🔒</p>
            </div>
          </div>
          
          {/* Last Updated */}
          <div className="bg-white/15 backdrop-blur-md rounded-2xl p-4 border border-white/20">
            <p className="text-sm text-green-100 font-medium">
              آخر تحديث: ديسمبر 2024
            </p>
          </div>
        </div>
      </div>
      
      {/* Content */}
      <div className="max-w-md mx-auto px-4 py-6 space-y-4">
        {sections.map((section, index) => {
          const Icon = section.icon;
          const colors = colorClasses[section.color];
          
          return (
            <div
              key={index}
              className={`bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl shadow-slate-200/50 overflow-hidden border-2 ${colors.border}`}
            >
              {/* Section Header */}
              <div className={`bg-gradient-to-r ${colors.gradient} px-5 py-4 flex items-center gap-3`}>
                <div className="w-10 h-10 bg-white/30 backdrop-blur-sm rounded-xl flex items-center justify-center">
                  <Icon className="w-6 h-6 text-white" strokeWidth={2.5} />
                </div>
                <h2 className="text-xl font-black text-white">{section.title}</h2>
              </div>
              
              {/* Section Content */}
              <div className={`p-5 ${colors.bg} space-y-3`}>
                {section.content.map((item, itemIndex) => (
                  <div
                    key={itemIndex}
                    className="flex items-start gap-3 bg-white/60 backdrop-blur-sm rounded-xl p-3"
                  >
                    <div className={`w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5 bg-gradient-to-br ${colors.gradient}`}>
                      <Sparkles className="w-4 h-4 text-white" />
                    </div>
                    <p className="text-gray-700 font-medium leading-relaxed flex-1">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
        
        {/* Contact Section */}
        <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl shadow-slate-200/50 p-6 border border-white/50">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg" style={{ background: 'linear-gradient(135deg, #1a4d2e 0%, #2e6b47 100%)' }}>
              <Mail className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-xl font-black text-gray-900">
              هل لديك أسئلة؟
            </h2>
          </div>
          
          <p className="text-gray-700 font-medium mb-4">
            إذا كان لديك أي استفسارات حول سياسة الخصوصية أو كيفية استخدامنا لبياناتك، يرجى التواصل معنا:
          </p>
          
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-3 bg-green-50 rounded-xl">
              <Phone className="w-5 h-5 text-green-600" />
              <div>
                <p className="text-xs text-gray-500 font-bold">الهاتف</p>
                <a 
                  href="tel:+966501234567"
                  className="font-black text-gray-900 hover:text-green-600 transition-colors"
                >
                  +966 50 123 4567
                </a>
              </div>
            </div>
            
            <div className="flex items-center gap-3 p-3 bg-emerald-50 rounded-xl">
              <Mail className="w-5 h-5 text-emerald-600" />
              <div>
                <p className="text-xs text-gray-500 font-bold">البريد الإلكتروني</p>
                <a 
                  href="mailto:support@alrafikmotors.shop"
                  className="font-black text-gray-900 hover:text-emerald-600 transition-colors"
                >
                  support@alrafikmotors.shop
                </a>
              </div>
            </div>
          </div>
          
          <button
            onClick={() => navigate("/support")}
            className="w-full px-6 py-4 rounded-2xl font-black transition-all transform hover:scale-105 shadow-lg mt-4 text-white"
            style={{ background: 'linear-gradient(135deg, #1a4d2e 0%, #2e6b47 100%)' }}
          >
            المساعدة والدعم
          </button>
        </div>
      </div>
    </div>
  );
}
