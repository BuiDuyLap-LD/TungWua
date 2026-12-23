import React, { useState } from 'react';
import { BookOpen, Flame, ShieldCheck, Sparkles } from 'lucide-react';
import { signInWithGoogle } from '../../core/api/dataService';

interface LoginScreenProps {
  initialError?: string | null;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ initialError = null }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(initialError);

  const handleGoogleLogin = async () => {
    setLoading(true);
    setError(null);
    const res = await signInWithGoogle();
    if (res.error) {
      setError(res.error);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FFFDF9] flex items-center justify-center p-4 relative overflow-hidden">
      {/* Subtle decorative background */}
      <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#FF5A36]/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-[#0F9D7A]/10 blur-3xl pointer-events-none" />

      <div className="relative w-full max-w-md rounded-3xl bg-white border border-[#EFE9E0] shadow-xl p-6 sm:p-8 space-y-6 animate-pop">
        {/* Brand Header */}
        <div className="flex flex-col items-center text-center">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#FF6B4A] to-[#E63E21] flex items-center justify-center text-white font-hanzi text-3xl font-black shadow-lg shadow-[#FF5A36]/25 mb-3">
            语
          </div>
          <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#FF5A36] bg-[#FF5A36]/10 px-3 py-1 rounded-full">
            <Sparkles className="w-3.5 h-3.5" /> Tiếng Trung Đời Sống
          </span>
          <h1 className="text-2xl font-black text-[#1E1B18] mt-2">
            Chào mừng đến với HánNgữGo
          </h1>
          <p className="text-sm text-[#5C534A] mt-1.5 leading-relaxed">
            Đăng nhập bằng tài khoản Google để bắt đầu lộ trình giao tiếp hằng ngày và lưu tiến độ
            cá nhân của riêng bạn.
          </p>
        </div>

        {/* Highlights */}
        <div className="space-y-2.5 bg-[#FAF6F0] rounded-2xl p-4 border border-[#EFE9E0]">
          <div className="flex items-center gap-3 text-xs font-semibold text-[#1E1B18]">
            <div className="w-8 h-8 rounded-xl bg-white flex items-center justify-center text-[#FF5A36] shrink-0 shadow-2xs">
              <Flame className="w-4 h-4" />
            </div>
            <span>Bài học ngắn 4 phút: nghe, nói, ghép câu &amp; tập viết</span>
          </div>
          <div className="flex items-center gap-3 text-xs font-semibold text-[#1E1B18]">
            <div className="w-8 h-8 rounded-xl bg-white flex items-center justify-center text-[#0F9D7A] shrink-0 shadow-2xs">
              <BookOpen className="w-4 h-4" />
            </div>
            <span>Nhớ chữ nhanh nhờ âm Hán-Việt &amp; chiết tự bộ thủ</span>
          </div>
          <div className="flex items-center gap-3 text-xs font-semibold text-[#1E1B18]">
            <div className="w-8 h-8 rounded-xl bg-white flex items-center justify-center text-[#7C3AED] shrink-0 shadow-2xs">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <span>Dữ liệu XP, Streak &amp; SRS đồng bộ riêng theo từng tài khoản</span>
          </div>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="rounded-2xl bg-[#EF4444]/10 border border-[#EF4444]/25 px-4 py-3 text-xs font-semibold text-[#991B1B]">
            Không thể đăng nhập: {error}
          </div>
        )}

        {/* Google Sign-In Button */}
        <div className="space-y-3">
          <button
            type="button"
            onClick={handleGoogleLogin}
            disabled={loading}
            className="w-full py-3.5 px-5 rounded-2xl border-2 border-[#E7E0D6] bg-white hover:bg-[#FAF6F0] hover:border-[#D4C8B8] active:scale-[0.99] text-[#1E1B18] font-extrabold text-sm flex items-center justify-center gap-3 shadow-sm transition disabled:opacity-60"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="#4285F4"
                d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
              />
              <path
                fill="#34A853"
                d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
              />
              <path
                fill="#FBBC05"
                d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
              />
              <path
                fill="#EA4335"
                d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
              />
            </svg>
            {loading ? 'Đang kết nối tới Google...' : 'Đăng nhập bằng Google'}
          </button>

          <p className="text-[11px] text-center text-[#8C8277] flex items-center justify-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-[#0F9D7A]" />
            Bảo mật OAuth 2.0 (PKCE) qua Google &amp; Supabase. Không lưu mật khẩu.
          </p>
        </div>
      </div>
    </div>
  );
};
