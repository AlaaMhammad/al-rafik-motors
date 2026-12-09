import { useState } from "react";
import { useNavigate, Link } from "react-router";
import { Mail, Lock, Eye, EyeOff, ArrowRight } from "lucide-react";
import { login } from "../utils/auth";

export function LoginPage() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    setError("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const success = login(formData.email, formData.password);
    if (success) {
      navigate("/app");
    } else {
      setError("البريد الإلكتروني أو كلمة المرور غير صحيحة");
    }
  };

  const useDemoAccount = () => {
    setFormData({
      email: "demo@alrafikmotors.shop",
      password: "123456",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50/30 to-green-100 flex items-center justify-center px-4 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-10 w-72 h-72 rounded-full blur-3xl" style={{ backgroundColor: '#1a4d2e20' }}></div>
        <div className="absolute bottom-20 left-10 w-96 h-96 rounded-full blur-3xl" style={{ backgroundColor: '#1a4d2e15' }}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full blur-3xl" style={{ backgroundColor: '#1a4d2e10' }}></div>
      </div>

      <div className="max-w-md w-full relative z-10">
        {/* Back to Website Button */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-gray-700 mb-6 hover:opacity-80 transition-opacity font-medium group"
        >
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          <span className="font-bold">العودة للموقع</span>
        </Link>

        <div className="text-center mb-8 animate-fade-in">
          <div className="relative inline-block mb-4">
            <div className="w-24 h-24 rounded-3xl flex items-center justify-center shadow-2xl transform hover:scale-105 transition-transform duration-300" style={{ background: 'linear-gradient(135deg, #1a4d2e 0%, #2e6b47 100%)', boxShadow: '0 25px 50px -12px rgba(26, 77, 46, 0.3)' }}>
              <span className="text-5xl">🛣️</span>
            </div>
          </div>
          <h1 className="text-5xl font-black mb-2 drop-shadow-sm" style={{ color: '#1a4d2e' }}>
            AL RAFIK MOTORS
          </h1>
          <p className="text-gray-600 font-medium">سائقك الخاص بكل راحة 🚗</p>
        </div>

        {/* Login Form */}
        <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl shadow-slate-300/50 p-8 border border-white/50">
          <div className="flex items-center justify-center gap-2 mb-6">
            <div className="h-1 w-8 rounded-full" style={{ background: 'linear-gradient(90deg, #1a4d2e 0%, #2e6b47 100%)' }}></div>
            <h2 className="text-2xl font-bold text-gray-900">تسجيل الدخول</h2>
            <div className="h-1 w-8 rounded-full" style={{ background: 'linear-gradient(270deg, #1a4d2e 0%, #2e6b47 100%)' }}></div>
          </div>
          
          {error && (
            <div className="mb-4 p-4 bg-gradient-to-r from-red-50 to-red-100/50 border-r-4 border-red-500 rounded-2xl text-red-700 text-sm font-medium animate-shake">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email */}
            <div className="group">
              <label htmlFor="email" className="block text-sm font-bold text-gray-700 mb-2">
                البريد الإلكتروني
              </label>
              <div className="relative">
                <div className="absolute right-4 top-1/2 -translate-y-1/2 transition-colors">
                  <Mail className="w-5 h-5 text-slate-400 group-focus-within:text-slate-600" />
                </div>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full pr-12 pl-4 py-4 border-2 border-gray-200 rounded-2xl focus:ring-2 focus:ring-purple-500/20 focus:border-slate-500 outline-none transition-all bg-gray-50/50 hover:bg-white"
                  placeholder="example@email.com"
                  dir="ltr"
                />
              </div>
            </div>

            {/* Password */}
            <div className="group">
              <label htmlFor="password" className="block text-sm font-bold text-gray-700 mb-2">
                كلمة المرور
              </label>
              <div className="relative">
                <div className="absolute right-4 top-1/2 -translate-y-1/2">
                  <Lock className="w-5 h-5 text-slate-400 group-focus-within:text-slate-600" />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  name="password"
                  required
                  value={formData.password}
                  onChange={handleInputChange}
                  className="w-full pr-12 pl-14 py-4 border-2 border-gray-200 rounded-2xl focus:ring-2 focus:ring-purple-500/20 focus:border-slate-500 outline-none transition-all bg-gray-50/50 hover:bg-white"
                  placeholder="••••••••"
                  dir="ltr"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Forgot Password */}
            <div className="text-left">
              <button
                type="button"
                onClick={() => navigate("/forgot-password")}
                className="text-sm font-bold transition-colors hover:underline" style={{ color: '#1a4d2e' }}
              >
                نسيت كلمة المرور؟
              </button>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full text-white py-4 rounded-2xl font-bold text-lg shadow-xl transform hover:scale-[1.02] active:scale-[0.98] transition-all relative overflow-hidden group"
              style={{ background: 'linear-gradient(135deg, #1a4d2e 0%, #2e6b47 100%)', boxShadow: '0 20px 25px -5px rgba(26, 77, 46, 0.3)' }}
            >
              <span className="relative z-10">دخول</span>
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ background: 'linear-gradient(135deg, #2e6b47 0%, #1a4d2e 100%)' }}></div>
            </button>
          </form>

          {/* Register Link */}
          <div className="mt-6 text-center">
            <p className="text-gray-600 font-medium">
              ليس لديك حساب؟{" "}
              <button
                onClick={() => navigate("/register")}
                className="font-bold transition-all hover:underline"
                style={{ color: '#1a4d2e' }}
              >
                إنشاء حساب جديد
              </button>
            </p>
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-sm text-gray-500 mt-6">
          بسجيل الدخول، أنت توافق على{" "}
          <button onClick={() => navigate("/terms")} className="font-medium hover:underline" style={{ color: '#1a4d2e' }}>
            الشروط والأحكام
          </button>
        </p>
      </div>
    </div>
  );
}