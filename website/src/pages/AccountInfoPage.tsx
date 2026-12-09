import { useState } from "react";
import { useNavigate } from "react-router";
import { 
  ArrowRight, 
  User, 
  Mail, 
  Phone, 
  Lock,
  Save,
  Edit2,
  Sparkles
} from "lucide-react";
import { getCurrentUser } from "../utils/auth";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function AccountInfoPage() {
  const navigate = useNavigate();
  const user = getCurrentUser();
  
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  
  const handleSave = () => {
    if (!user) return;
    
    // Validate passwords if trying to change
    if (formData.newPassword) {
      if (formData.newPassword !== formData.confirmPassword) {
        alert("كلمة المرور الجديدة غير متطابقة");
        return;
      }
      if (formData.currentPassword !== user.password) {
        alert("كلمة المرور الحالية غير صحيحة");
        return;
      }
    }
    
    // Update user data
    const updatedUser = {
      ...user,
      name: formData.name,
      phone: formData.phone,
      password: formData.newPassword || user.password,
    };
    
    localStorage.setItem("user", JSON.stringify(updatedUser));
    
    // Update in users array
    const usersStr = localStorage.getItem("users");
    if (usersStr) {
      const users = JSON.parse(usersStr);
      const updatedUsers = users.map((u: any) => 
        u.email === user.email ? updatedUser : u
      );
      localStorage.setItem("users", JSON.stringify(updatedUsers));
    }
    
    alert("تم حفظ التغييرات بنجاح");
    setIsEditing(false);
    setFormData({
      ...formData,
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });
  };
  
  if (!user) {
    return null;
  }
  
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
              <User className="w-9 h-9" strokeWidth={2.5} />
            </div>
            <div>
              <h1 className="text-3xl font-black">معلومات الحساب</h1>
              <p className="text-green-100 text-sm font-medium">عرض وتعديل بياناتك 📝</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Content */}
      <div className="max-w-md mx-auto px-4 py-6">
        <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl shadow-slate-200/50 p-6 space-y-6 border border-white/50">
          {/* Profile Picture */}
          <div className="flex flex-col items-center gap-4 pb-6 border-b-2 border-green-100">
            <div className="relative">
              <div className="w-24 h-24 rounded-full overflow-hidden border-4 shadow-lg" style={{ borderColor: '#1a4d2e' }}>
                <ImageWithFallback
                  src={user.picture}
                  alt={user.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <button className="absolute bottom-0 right-0 w-10 h-10 rounded-full flex items-center justify-center shadow-lg transition-all hover:scale-110" style={{ background: 'linear-gradient(135deg, #1a4d2e 0%, #2e6b47 100%)' }}>
                <Sparkles className="w-5 h-5 text-white" />
              </button>
            </div>
            <div className="text-center">
              <h2 className="text-xl font-black text-gray-900">{user.name}</h2>
              <p className="text-sm text-gray-600 font-medium">{user.email}</p>
            </div>
          </div>
          
          {/* Name */}
          <div>
            <label className="flex items-center gap-2 text-gray-700 mb-2 font-bold">
              <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #1a4d2e 0%, #2e6b47 100%)' }}>
                <User className="w-5 h-5 text-white" />
              </div>
              <span>الاسم الكامل</span>
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              disabled={!isEditing}
              className="w-full px-4 py-3 border-2 border-green-200 rounded-2xl focus:outline-none disabled:bg-green-50 disabled:text-gray-600 font-medium transition-all focus:border-green-600"
            />
          </div>
          
          {/* Email */}
          <div>
            <label className="flex items-center gap-2 text-gray-700 mb-2 font-bold">
              <div className="w-8 h-8 rounded-xl flex items-center justify-center bg-gradient-to-br from-emerald-500 to-emerald-600">
                <Mail className="w-5 h-5 text-white" />
              </div>
              <span>البريد الإلكتروني</span>
            </label>
            <input
              type="email"
              value={formData.email}
              disabled
              className="w-full px-4 py-3 border-2 border-emerald-200 rounded-2xl bg-emerald-50 text-gray-600 cursor-not-allowed font-medium"
            />
            <p className="text-xs text-gray-500 mt-1 font-medium">لا يمكن تغيير البريد الإلكتروني</p>
          </div>
          
          {/* Phone */}
          <div>
            <label className="flex items-center gap-2 text-gray-700 mb-2 font-bold">
              <div className="w-8 h-8 rounded-xl flex items-center justify-center bg-gradient-to-br from-teal-500 to-teal-600">
                <Phone className="w-5 h-5 text-white" />
              </div>
              <span>رقم الجوال</span>
            </label>
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              disabled={!isEditing}
              className="w-full px-4 py-3 border-2 border-teal-200 rounded-2xl focus:outline-none disabled:bg-teal-50 disabled:text-gray-600 font-medium transition-all focus:border-teal-600"
            />
          </div>
          
          {/* Password Section - Only when editing */}
          {isEditing && (
            <>
              <div className="border-t-2 border-green-100 pt-6">
                <h3 className="text-lg font-black text-gray-900 mb-2">تغيير كلمة المرور 🔒</h3>
                <p className="text-sm text-gray-600 mb-4 font-medium">
                  اترك الحقول فارغة إذا كنت لا تريد تغيير كلمة المرور
                </p>
              </div>
              
              {/* Current Password */}
              <div>
                <label className="flex items-center gap-2 text-gray-700 mb-2 font-bold">
                  <div className="w-8 h-8 rounded-xl flex items-center justify-center bg-gradient-to-br from-green-500 to-green-600">
                    <Lock className="w-5 h-5 text-white" />
                  </div>
                  <span>كلمة المرور الحالية</span>
                </label>
                <input
                  type="password"
                  value={formData.currentPassword}
                  onChange={(e) => setFormData({ ...formData, currentPassword: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-green-200 rounded-2xl focus:outline-none font-medium transition-all focus:border-green-600"
                  placeholder="••••••••"
                />
              </div>
              
              {/* New Password */}
              <div>
                <label className="flex items-center gap-2 text-gray-700 mb-2 font-bold">
                  <div className="w-8 h-8 rounded-xl flex items-center justify-center bg-gradient-to-br from-emerald-500 to-emerald-600">
                    <Lock className="w-5 h-5 text-white" />
                  </div>
                  <span>كلمة المرور الجديدة</span>
                </label>
                <input
                  type="password"
                  value={formData.newPassword}
                  onChange={(e) => setFormData({ ...formData, newPassword: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-emerald-200 rounded-2xl focus:outline-none font-medium transition-all focus:border-emerald-600"
                  placeholder="••••••••"
                />
              </div>
              
              {/* Confirm Password */}
              <div>
                <label className="flex items-center gap-2 text-gray-700 mb-2 font-bold">
                  <div className="w-8 h-8 rounded-xl flex items-center justify-center bg-gradient-to-br from-teal-500 to-teal-600">
                    <Lock className="w-5 h-5 text-white" />
                  </div>
                  <span>تأكيد كلمة المرور الجديدة</span>
                </label>
                <input
                  type="password"
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-teal-200 rounded-2xl focus:outline-none font-medium transition-all focus:border-teal-600"
                  placeholder="••••••••"
                />
              </div>
            </>
          )}
          
          {/* Action Buttons */}
          <div className="pt-4 space-y-3">
            {!isEditing ? (
              <button
                onClick={() => setIsEditing(true)}
                className="w-full text-white py-4 rounded-2xl font-black flex items-center justify-center gap-2 transition-all shadow-lg hover:shadow-xl hover:scale-[1.02]"
                style={{ background: 'linear-gradient(135deg, #1a4d2e 0%, #2e6b47 100%)' }}
              >
                <Edit2 className="w-5 h-5" />
                <span>تعديل البيانات</span>
              </button>
            ) : (
              <>
                <button
                  onClick={handleSave}
                  className="w-full bg-gradient-to-br from-green-500 to-green-600 text-white py-4 rounded-2xl font-black flex items-center justify-center gap-2 transition-all shadow-lg hover:shadow-xl hover:scale-[1.02]"
                >
                  <Save className="w-5 h-5" />
                  <span>حفظ التغييرات</span>
                </button>
                
                <button
                  onClick={() => {
                    setIsEditing(false);
                    setFormData({
                      name: user.name,
                      email: user.email,
                      phone: user.phone,
                      currentPassword: "",
                      newPassword: "",
                      confirmPassword: "",
                    });
                  }}
                  className="w-full bg-gradient-to-br from-gray-200 to-gray-300 text-gray-700 py-4 rounded-2xl font-black transition-all hover:from-gray-300 hover:to-gray-400 shadow-md"
                >
                  إلغاء
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
