import { useNavigate } from "react-router";
import { 
  ArrowRight, 
  FileText, 
  CheckCircle,
  Shield,
  AlertCircle,
  Info,
  Sparkles
} from "lucide-react";

export function TermsPage() {
  const navigate = useNavigate();
  
  const sections = [
    {
      title: "المقدمة",
      icon: Info,
      gradient: "from-green-500 to-green-600",
      content: [
        "مرحباً بك في تطبيق AL RAFIK MOTORS لخدمات السائق الخاص. باستخدامك لهذا التطبيق، فإنك توافق على الالتزام بهذه الشروط والأحكام.",
        "يرجى قراءة هذه الشروط بعناية قبل استخدام خدماتنا. إذا كنت لا توافق على أي من هذه الشروط، يرجى عدم استخدام التطبيق.",
      ]
    },
    {
      title: "استخدام الخدمة",
      icon: CheckCircle,
      gradient: "from-emerald-500 to-emerald-600",
      content: [
        "يجب أن يكون عمرك 18 عاماً على الأقل لاستخدام هذه الخدمة.",
        "أنت مسؤول عن الحفاظ على سرية معلومات حسابك وكلمة المرور.",
        "أنت توافق على استخدام الخدمة فقط للأغراض القانونية والمشروعة.",
        "يجب التعامل باحترام مع السائقين والالتزام بقواعد السلوك المهني.",
      ]
    },
    {
      title: "الحجوزات والدفع",
      icon: FileText,
      gradient: "from-teal-500 to-teal-600",
      content: [
        "جميع الحجوزات تخضع للتوافر وتأكيد من قبل فريقنا.",
        "الأسعار المعروضة قابلة للتغيير دون إشعار مسبق.",
        "يمكنك إلغاء أو تعديل الحجز قبل 6 ساعات من الموعد دون رسوم إضافية.",
        "الإلغاء خلال 6 ساعات من الموعد قد يؤدي إلى فرض رسوم إلغاء بنسبة 50%.",
        "جميع المدفوعات آمنة ومحمية من خلال بوابات الدفع المعتمدة.",
      ]
    },
    {
      title: "الخصوصية وحماية البيانات",
      icon: Shield,
      gradient: "from-green-500 to-green-600",
      content: [
        "نحن نحترم خصوصيتك ونلتزم بحماية بياناتك الشخصية.",
        "المعلومات التي تقدمها تُستخدم فقط لتقديم خدمات التوصيل المطلوبة.",
        "لن نشارك معلوماتك الشخصية مع أطراف ثالثة دون موافقتك.",
        "نستخدم تقنيات التشفير لحماية بياناتك.",
      ]
    },
    {
      title: "المسؤولية",
      icon: AlertCircle,
      gradient: "from-emerald-500 to-teal-600",
      content: [
        "نبذل قصارى جهدنا لتوفير خدمات توصيل آمنة واحترافية.",
        "AL RAFIK MOTORS غير مسؤولة عن أي حوادث قد تحدث خارج نطاق التحكم المعقول.",
        "السائقون مرخصون ومؤمن عليهم، ويجب عليهم الالتزام بقواعد المرور.",
        "في حالة حدوث أي مشكلة أثناء الرحلة، يرجى التواصل مع فريق الدعم الفني على الفور.",
      ]
    },
    {
      title: "تعديل الشروط",
      icon: FileText,
      gradient: "from-teal-500 to-green-600",
      content: [
        "نحتفظ بالحق في تعديل هذه الشروط والأحكام في أي وقت.",
        "سيتم إخطارك بأي تغييرات جوهرية عبر البريد الإلكتروني أو من خلال التطبيق.",
        "استمرارك في استخدام الخدمة بعد التعديلات يعني موافقتك على الشروط الجديدة.",
      ]
    },
  ];
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50/30 to-green-100">
      {/* Header */}
      <div className="text-white relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #1a4d2e 0%, #2e6b47 100%)' }}>
        {/* Decorative */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-32 translate-x-32"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-24 -translate-x-24"></div>
        
        <div className="max-w-md mx-auto px-4 py-6 relative z-10">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-white mb-6 hover:opacity-80 transition-opacity font-medium group"
          >
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            <span>العودة</span>
          </button>
          
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-lg">
              <FileText className="w-9 h-9" strokeWidth={2.5} />
            </div>
            <div>
              <h1 className="text-3xl font-black">الشروط والأحكام</h1>
              <p className="text-green-100 text-sm font-medium">اطلع على شروط الخدمة 📋</p>
            </div>
          </div>
          
          {/* Last Updated */}
          <div className="bg-white/15 backdrop-blur-md rounded-2xl p-4 mt-6 border border-white/20">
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
          
          return (
            <div
              key={index}
              className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl shadow-slate-200/50 overflow-hidden border border-white/50"
            >
              {/* Section Header */}
              <div className={`bg-gradient-to-r ${section.gradient} px-5 py-4 flex items-center gap-3`}>
                <div className="w-10 h-10 bg-white/30 backdrop-blur-sm rounded-xl flex items-center justify-center">
                  <Icon className="w-6 h-6 text-white" strokeWidth={2.5} />
                </div>
                <h2 className="text-xl font-black text-white">{section.title}</h2>
              </div>
              
              {/* Section Content */}
              <div className="p-5 space-y-3">
                {section.content.map((item, itemIndex) => (
                  <div
                    key={itemIndex}
                    className="flex items-start gap-3 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-3 border border-green-100"
                  >
                    <div className={`w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5 bg-gradient-to-br ${section.gradient}`}>
                      <CheckCircle className="w-4 h-4 text-white" />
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
          <div className="text-center mb-4">
            <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3 shadow-xl" style={{ background: 'linear-gradient(135deg, #1a4d2e 0%, #2e6b47 100%)' }}>
              <Sparkles className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-xl font-black text-gray-900 mb-2">
              أسئلة أو استفسارات؟
            </h2>
            <p className="text-gray-600 font-medium">
              إذا كان لديك أي استفسارات حول الشروط والأحكام، يمكنك التواصل معنا في أي وقت.
            </p>
          </div>
          
          <div className="space-y-3">
            <button
              onClick={() => navigate("/support")}
              className="w-full bg-white/20 backdrop-blur-sm hover:bg-white/30 px-6 py-3 rounded-2xl font-bold transition-all border border-green-200 transform hover:scale-105 text-gray-900"
            >
              المساعدة والدعم
            </button>
            
            <button
              onClick={() => navigate("/privacy")}
              className="w-full bg-white/20 backdrop-blur-sm hover:bg-white/30 px-6 py-3 rounded-2xl font-bold transition-all border border-emerald-200 transform hover:scale-105 text-gray-900"
            >
              سياسة الخصوصية
            </button>
          </div>
        </div>
        
        {/* Accept Button */}
        <button
          onClick={() => navigate(-1)}
          className="w-full text-white py-5 rounded-2xl font-black flex items-center justify-center gap-2 transition-all shadow-xl hover:scale-[1.02]"
          style={{ background: 'linear-gradient(135deg, #1a4d2e 0%, #2e6b47 100%)' }}
        >
          <CheckCircle className="w-6 h-6" />
          <span>فهمت، موافق</span>
        </button>
      </div>
    </div>
  );
}
