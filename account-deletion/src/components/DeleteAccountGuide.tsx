import { User, FileText, CheckCircle, AlertTriangle, Phone, Mail, ArrowDown } from "lucide-react";
import step1Image from "figma:asset/08104d91bf96281dfc905c4586cc25bb47a587d4.png";
import step2Image from "figma:asset/11e1659f75961ea3d1856c144d3914922e8964cb.png";
import step3Image from "figma:asset/577210f0d46136f1891f63ede8a7311012f8546f.png";
import logoImage from "figma:asset/7de80c48de60dcc852f3b91ce24e0f71fa3c4ed7.png";

export function DeleteAccountGuide() {
  const steps = [
    {
      number: 1,
      icon: User,
      title: "اضغط على أيقونة حسابي",
      description: "في أسفل التطبيق، اضغط على أيقونة \"حسابي\" (أيقونة المستخدم في شريط التنقل السفلي).",
      image: step1Image
    },
    {
      number: 2,
      icon: FileText,
      title: "اضغط على حذف الحساب",
      description: 'في صفحة حسابي، قم بالتمرير للأسفل حتى النهاية واضغط على زر "حذف الحساب" الموجود أسفل الصفحة.',
      image: step2Image
    },
    {
      number: 3,
      icon: CheckCircle,
      title: "تأكيد حذف الحساب",
      description: 'ستظهر نافذة "تأكيد حذف الحساب" مع رسالة "هل أنت متأكد من حذف حسابك�� سيتم حذف جميع بياناتك وحجوزاتك بشكل نهائي" — اضغط على زر "نعم احذف الحساب" الأحمر.',
      image: step3Image
    }
  ];

  return (
    <div className="min-h-screen" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-700 via-green-600 to-green-700 text-white py-16 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <img 
            src={logoImage} 
            alt="AL RAFIK MOTORS Logo" 
            className="w-40 h-40 mx-auto mb-6 object-contain rounded-2xl shadow-2xl"
          />
          <h1 className="text-4xl mb-2">حذف الحساب على التطبيق</h1>
          <h2 className="text-3xl">AL RAFIK MOTORS</h2>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Warning Banner */}
        <div className="bg-red-50 border-r-4 border-red-500 p-6 rounded-lg mb-12 flex gap-4">
          <AlertTriangle className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
          <div>
            <h3 className="text-lg text-red-900 mb-2">تحذير هام</h3>
            <p className="text-red-800">
              حذف حسابك إجراء نهائي ولا يمكن التراجع عنه. سيتم حذف جميع بياناتك وحجوزاتك ومعلوماتك بشكل دائم من AL RAFIK MOTORS ولا يمكن استرجاعها.
            </p>
          </div>
        </div>

        {/* Steps */}
        <div className="space-y-12">
          {steps.map((step, index) => (
            <div key={step.number}>
              <div className="bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-shadow">
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  {/* Content Side */}
                  <div className="order-2 md:order-1">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-14 h-14 bg-gradient-to-br from-green-700 via-green-600 to-green-700 text-white rounded-full flex items-center justify-center text-2xl flex-shrink-0 shadow-lg">
                        {step.number}
                      </div>
                      <step.icon className="w-10 h-10 text-green-700" />
                    </div>
                    <h3 className="text-3xl text-gray-800 mb-4">{step.title}</h3>
                    <p className="text-gray-600 text-lg leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  {/* Image Side */}
                  <div className="order-1 md:order-2">
                    <div className="relative">
                      <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl p-4 shadow-inner">
                        <img 
                          src={step.image} 
                          alt={`الخطوة ${step.number}`}
                          className="w-full h-auto rounded-xl shadow-lg"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Arrow between steps */}
              {index < steps.length - 1 && (
                <div className="flex justify-center my-8">
                  <ArrowDown className="w-10 h-10 text-green-700 animate-bounce" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}