import { useState } from "react";
import { useNavigate } from "react-router";
import { 
  ArrowRight,
  ArrowLeft,
  Phone, 
  Mail,
  HelpCircle,
  MessageCircle,
  Sparkles,
  ChevronDown,
  CheckCircle
} from "lucide-react";

export function SupportPage() {
  const navigate = useNavigate();
  
  const faqs = [
    {
      question: "كيف يمكنني حجز سائق خاص؟",
      answer: "اذهب إلى صفحة الحجز، اختر الباقة المناسبة (اقتصادية، أعمال، عائلية، بالساعة، أو مطار)، حدد نقطة الانطلاق والتاريخ والوقت، ثم أكد الحجز."
    },
    {
      question: "ما هي طرق الدفع المتاحة؟",
      answer: "نقبل الدفع نقداً للسائق، أو عن طريق التحويل البنكي، أو بطاقات الائتمان عبر التطبيق. جميع المدفوعات آمنة ومحمية."
    },
    {
      question: "هل يمكنني إلغاء أو تعديل الحجز؟",
      answer: "نعم، يمكنك إلغاء أو تعديل الحجز قبل 6 ساعات من الموعد المحدد دون أي رسوم. الإلغاء بعد ذلك قد يخضع لرسوم إلغاء بنسبة 50%."
    },
    {
      question: "هل السائقون مرخصون؟",
      answer: "نعم، جميع سائقينا مرخصون ومدربون على أعلى مستوى، ولديهم خبرة واسعة في القيادة الآمنة والمهنية."
    },
    {
      question: "ما الفرق بين الباقات المختلفة؟",
      answer: "الباقة الاقتصادية للرحلات اليومية، باقة الأعمال للاجتماعات الرسمية مع سيارات فاخرة، الباقة العائلية للعائلات مع سيارات واسعة، باقة بالساعة للجولات الطويلة، وباقة المطار للتوصيل من وإلى المطار."
    },
    {
      question: "هل يمكن طلب سائق لعدة أيام؟",
      answer: "نعم، يمكنك حجز سائق لعدة أيام أو ساعات متواصلة. تواصل معنا لمزيد من التفاصيل والأسعار الخاصة."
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
            onClick={() => navigate("/profile")}
            className="flex items-center gap-2 mb-4 hover:opacity-80 transition-opacity font-medium group"
          >
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            <span>العودة</span>
          </button>
          
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-lg">
              <HelpCircle className="w-9 h-9" strokeWidth={2.5} />
            </div>
            <div>
              <h1 className="text-3xl font-black">المساعدة والدعم</h1>
              <p className="text-green-100 text-sm font-medium">نحن هنا لمساعدتك 🚗</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Content */}
      <div className="max-w-md mx-auto px-4 py-6 space-y-6">
        {/* Contact Methods */}
        <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl shadow-slate-200/50 p-6 border border-white/50">
          <h2 className="text-xl font-black text-gray-900 mb-4">تواصل معنا</h2>
          
          <div className="space-y-4">
            <a
              href="tel:+966501234567"
              className="flex items-center gap-4 p-4 bg-gradient-to-br from-green-50 to-emerald-100 rounded-2xl hover:shadow-lg transition-all transform hover:scale-[1.02] border border-green-200"
            >
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg" style={{ background: 'linear-gradient(135deg, #1a4d2e 0%, #2e6b47 100%)' }}>
                <Phone className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1 text-right">
                <p className="font-black text-gray-900">الهاتف</p>
                <p className="text-sm text-gray-600 font-medium">+966 50 123 4567</p>
              </div>
            </a>
            
            <a
              href="mailto:support@alrafikmotors.shop"
              className="flex items-center gap-4 p-4 bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-2xl hover:shadow-lg transition-all transform hover:scale-[1.02] border border-emerald-200"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-2xl flex items-center justify-center shadow-lg">
                <Mail className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1 text-right">
                <p className="font-black text-gray-900">البريد الإلكتروني</p>
                <p className="text-sm text-gray-600 font-medium">support@alrafikmotors.shop</p>
              </div>
            </a>
            
            <a
              href="https://wa.me/966501234567"
              className="flex items-center gap-4 p-4 bg-gradient-to-br from-teal-50 to-teal-100 rounded-2xl hover:shadow-lg transition-all transform hover:scale-[1.02] border border-teal-200"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-teal-600 rounded-2xl flex items-center justify-center shadow-lg">
                <MessageCircle className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1 text-right">
                <p className="font-black text-gray-900">واتساب</p>
                <p className="text-sm text-gray-600 font-medium">+966 50 123 4567</p>
              </div>
            </a>
          </div>
        </div>
        
        {/* FAQs */}
        <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl shadow-slate-200/50 p-6 border border-white/50">
          <h2 className="text-xl font-black text-gray-900 mb-4 flex items-center gap-2">
            <div className="w-10 h-10 rounded-2xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #1a4d2e 0%, #2e6b47 100%)' }}>
              <HelpCircle className="w-6 h-6 text-white" strokeWidth={2.5} />
            </div>
            <span>الأسئلة الشائعة</span>
          </h2>
          
          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <details
                key={index}
                className="group"
              >
                <summary className="flex items-start gap-3 p-4 bg-gradient-to-br from-green-50 to-emerald-100 rounded-2xl cursor-pointer hover:shadow-md transition-all border border-green-200">
                  <div className="w-7 h-7 rounded-xl flex items-center justify-center flex-shrink-0 shadow-md" style={{ background: 'linear-gradient(135deg, #1a4d2e 0%, #2e6b47 100%)' }}>
                    <span className="text-white font-black text-sm">{index + 1}</span>
                  </div>
                  <p className="font-black text-gray-900 flex-1">{faq.question}</p>
                </summary>
                <div className="px-4 py-4 mt-2 text-gray-700 bg-emerald-50/50 rounded-xl mx-2 font-medium leading-relaxed">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
