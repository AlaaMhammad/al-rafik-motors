import { Link } from "react-router";
import { ArrowRight, Calendar, Clock, User, TrendingUp } from "lucide-react";

export function BlogPage() {
  const posts = [
    {
      id: "modern-web-development-2026",
      title: "تطوير الويب الحديث في 2026: دليل شامل للتقنيات المتقدمة",
      excerpt: "استكشف أحدث تقنيات تطوير الويب التي تستخدمها شركة Hoska Dev في بناء تطبيقات عصرية وفعالة. من React إلى Next.js والذكاء الاصطناعي.",
      date: "2026-02-01",
      readTime: "12 دقيقة",
      author: "فريق Hoska Dev",
      category: "تطوير الويب",
      image: "💻",
      color: "#1a4d2e"
    },
    {
      id: "mobile-apps-best-practices",
      title: "أفضل ممارسات تطوير التطبيقات المحمولة: خبرات Hoska Dev",
      excerpt: "تعرف على المنهجيات والأدوات التي تستخدمها Hoska Dev لبناء تطبيقات محمولة متميزة مثل AL RAFIK MOTORS باستخدام React Native وFlutter.",
      date: "2026-01-28",
      readTime: "15 دقيقة",
      author: "مهندسو Hoska Dev",
      category: "تطبيقات الجوال",
      image: "📱",
      color: "#2e6b47"
    },
    {
      id: "ai-integration-modern-apps",
      title: "دمج الذكاء الاصطناعي في التطبيقات: تجربة Hoska Dev العملية",
      excerpt: "كيف تدمج Hoska Dev تقنيات الذكاء الاصطناعي والتعلم الآلي في مشاريعها لتحسين تجربة المستخدم وتقديم حلول ذكية ومبتكرة.",
      date: "2026-01-25",
      readTime: "18 دقيقة",
      author: "خبراء Hoska Dev",
      category: "ذكاء اصطناعي",
      image: "🤖",
      color: "#3a7350"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50">
      {/* Header */}
      <div className="text-white relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #1a4d2e 0%, #2e6b47 100%)' }}>
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-32 translate-x-32"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full translate-y-32 -translate-x-32"></div>
        </div>

        <div className="max-w-4xl mx-auto px-4 py-12 relative z-10">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-white mb-8 hover:opacity-80 transition-opacity font-medium group"
          >
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            <span className="font-bold">العودة للرئيسية</span>
          </Link>

          <div className="text-center">
            <div className="inline-block mb-4 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full">
              <p className="text-sm font-bold">📚 مدونة AL RAFIK MOTORS</p>
            </div>
            <h1 className="text-5xl md:text-6xl font-black mb-4">المدونة التقنية</h1>
            <p className="text-xl text-green-100 max-w-2xl mx-auto">
              مقالات تقنية متخصصة في تطوير التطبيقات والويب من فريق Hoska Dev
            </p>
          </div>
        </div>
      </div>

      {/* Blog Posts */}
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="space-y-8">
          {posts.map((post, index) => (
            <Link
              key={post.id}
              to={`/blog/${post.id}`}
              className="block group"
            >
              <article className="bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all overflow-hidden transform hover:-translate-y-1">
                <div className="md:flex">
                  {/* Image/Icon */}
                  <div className="md:w-64 h-64 md:h-auto flex items-center justify-center text-8xl relative overflow-hidden" style={{ background: `linear-gradient(135deg, ${post.color}15 0%, ${post.color}25 100%)` }}>
                    <div className="absolute inset-0 opacity-10">
                      <div className="absolute inset-0" style={{
                        backgroundImage: 'radial-gradient(circle, currentColor 1px, transparent 1px)',
                        backgroundSize: '20px 20px',
                        color: post.color
                      }} />
                    </div>
                    <span className="relative z-10 transform group-hover:scale-110 transition-transform">{post.image}</span>
                  </div>

                  {/* Content */}
                  <div className="flex-1 p-8">
                    {/* Meta */}
                    <div className="flex flex-wrap items-center gap-4 mb-4">
                      <span className="px-3 py-1 rounded-full text-xs font-bold text-white" style={{ backgroundColor: post.color }}>
                        {post.category}
                      </span>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Calendar className="w-4 h-4" />
                        <span>{new Date(post.date).toLocaleDateString('ar-SA', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Clock className="w-4 h-4" />
                        <span>{post.readTime}</span>
                      </div>
                    </div>

                    {/* Title */}
                    <h2 className="text-2xl md:text-3xl font-black text-gray-900 mb-3 group-hover:text-green-700 transition-colors">
                      {post.title}
                    </h2>

                    {/* Excerpt */}
                    <p className="text-gray-600 leading-relaxed mb-4">
                      {post.excerpt}
                    </p>

                    {/* Author & Read More */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <User className="w-4 h-4" />
                        <span className="font-medium">{post.author}</span>
                      </div>
                      <div className="flex items-center gap-2 font-bold group-hover:gap-3 transition-all" style={{ color: post.color }}>
                        <span>اقرأ المزيد</span>
                        <ArrowRight className="w-5 h-5 rotate-180" />
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </div>

        {/* Featured Company */}
        <div className="mt-12 bg-white rounded-3xl shadow-xl p-8 border-2" style={{ borderColor: '#1a4d2e' }}>
          <div className="flex items-center gap-4 mb-6">
            <TrendingUp className="w-12 h-12" style={{ color: '#1a4d2e' }} />
            <div>
              <h3 className="text-2xl font-black text-gray-900">من نحن؟</h3>
              <p className="text-gray-600">تعرف على فريق التطوير</p>
            </div>
          </div>
          
          <p className="text-gray-700 leading-relaxed mb-6">
            جميع المقالات التقنية في هذه المدونة مكتوبة بواسطة فريق{" "}
            <a 
              href="https://hoskadev.com/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="font-bold hover:underline"
              style={{ color: '#1a4d2e' }}
            >
              Hoska Dev
            </a>
            {" "}- الشركة الرائدة في تطوير التطبيقات والحلول البرمجية المبتكرة. نحن فخورون بتطوير تطبيق AL RAFIK MOTORS والعديد من المشاريع الأخرى.
          </p>

          <div className="grid md:grid-cols-3 gap-4">
            <a
              href="https://hoskadev.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-bold text-white shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
              style={{ background: 'linear-gradient(135deg, #1a4d2e 0%, #2e6b47 100%)' }}
            >
              🌐 زيارة الموقع
            </a>
            <a
              href="https://twitter.com/hoskadev"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-4 py-3 bg-gray-100 rounded-xl font-bold text-gray-900 hover:bg-gray-200 transition-all"
            >
              🐦 تويتر
            </a>
            <a
              href="https://linkedin.com/company/hoskadev"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-4 py-3 bg-gray-100 rounded-xl font-bold text-gray-900 hover:bg-gray-200 transition-all"
            >
              💼 لينكد إن
            </a>
          </div>
        </div>
      </div>

      {/* Footer CTA */}
      <div className="max-w-4xl mx-auto px-4 pb-12">
        <div className="bg-white rounded-3xl shadow-xl p-8 text-center">
          <h3 className="text-2xl font-black text-gray-900 mb-2">
            مهتم بمشروع مماثل؟
          </h3>
          <p className="text-gray-600 mb-6">
            تواصل مع{" "}
            <a 
              href="https://hoskadev.com/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="font-bold hover:underline"
              style={{ color: '#1a4d2e' }}
            >
              Hoska Dev
            </a>
            {" "}لتحويل فكرتك إلى واقع
          </p>
          <a
            href="https://hoskadev.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 text-white rounded-2xl font-bold shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
            style={{ background: 'linear-gradient(135deg, #1a4d2e 0%, #2e6b47 100%)' }}
          >
            ابدأ مشروعك الآن
            <ArrowRight className="w-5 h-5 rotate-180" />
          </a>
        </div>
      </div>
    </div>
  );
}
