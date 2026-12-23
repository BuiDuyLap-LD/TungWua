# Cấu Trúc Thư Mục Dự Án HánNgữGo

Dự án được tổ chức theo nhóm chức năng (`features/`) và lớp dùng chung (`core/`) để dễ dàng nâng cấp, thêm bài học hoặc mở rộng tính năng về sau.

## 1. Thư mục gốc (`e:\TungWua\`)
* `database/` — Quản lý cơ sở dữ liệu Supabase:
  * `schema.sql`: Cấu trúc bảng PostgreSQL & phân quyền bảo mật RLS.
  * `seed.sql`: Dữ liệu mẫu (3 chặng, 8 bài học, 25 từ vựng).
  * `generate-seed.mjs`: Script tự động sinh `seed.sql` từ dữ liệu TypeScript (`node database/generate-seed.mjs`).
* `public/` — Tài nguyên tĩnh & icon PWA (`icon.svg`).
* `src/` — Toàn bộ mã nguồn ứng dụng React/TypeScript.
* `Tai-Lieu-Thiet-Ke/` — Tài liệu thiết kế, lộ trình và kiến trúc dự án.
* Các file cấu hình chuẩn ở gốc (bắt buộc để Vite, TypeScript và nền tảng deploy nhận diện): `package.json`, `index.html`, `vite.config.ts`, `tsconfig.json`, `.env`, `.env.example`, `.gitignore`.

## 2. Cấu trúc bên trong `src/`
* `src/core/` — Lớp nền tảng dùng chung:
  * `api/`: Kết nối Supabase (`supabase.ts`) & đồng bộ dữ liệu (`dataService.ts`).
  * `data/`: Dữ liệu bài học mặc định/offline (`curriculum.ts`).
  * `types/`: Định nghĩa kiểu dữ liệu TypeScript (`curriculum.ts`).
  * `utils/`: Phát âm Web Speech API (`speech.ts`) & thuật toán ôn tập SRS (`srs.ts`).
* `src/features/` — Các tính năng chính của app:
  * `learning/`: Lộ trình học (`LearningPath.tsx`), Engine bài học 5 bước (`LessonEngine.tsx`), Bảng 4 thanh điệu (`ToneGuideModal.tsx`).
  * `hanzi/`: Bảng tập viết Mễ tự cách (`HanziCanvas.tsx`) & Phòng luyện viết/bộ thủ (`HanziLabView.tsx`).
  * `review/`: Ôn tập Flashcard SRS (`SrsReviewView.tsx`).
  * `profile/`: Hồ sơ, cài đặt, đồng bộ Supabase (`ProfileView.tsx`) & màn hình chào mừng (`OnboardingModal.tsx`).
