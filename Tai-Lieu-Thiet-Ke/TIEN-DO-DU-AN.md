# Tiến Độ Dự Án HánNgữGo (Handoff Document)

**Cập nhật lần cuối:** 23/12/2026  
**Repository GitHub:** `https://github.com/BuiDuyLap-LD/TungWua` (nhánh `main`, commit gần nhất trước tài liệu này: `901e413`)  
**Mục đích file:** Tóm tắt đầy đủ kiến trúc, tính năng đã hoàn thành, dữ liệu hiện có và các bước tiếp theo để có thể tiếp tục phát triển ngay ở phiên làm việc sau mà không cần đọc lại toàn bộ codebase.

---

## 1. Tổng Quan & Tech Stack
* **Tên ứng dụng:** HánNgữGo — Web App / PWA học tiếng Trung giao tiếp đời sống cho người Việt mới bắt đầu.
* **Nền tảng:** React 19 + TypeScript + Vite + Tailwind CSS v4 + Lucide React.
* **PWA:** `vite-plugin-pwa` (sinh `manifest.webmanifest`, `sw.js`, cài được lên màn hình chính điện thoại).
* **Tập viết Hán tự:** `hanzi-writer` (hiển thị animation thứ tự nét động + tô nổi bộ thủ + chấm nét tương tác + fallback vẽ tự do khi offline).
* **Backend / Database / Auth:** Supabase (PostgreSQL + RLS + Google OAuth 2.0 PKCE + RPC `get_leaderboard`).
* **Âm thanh & Giọng nói:** Web Speech API (`zh-CN` SpeechSynthesis cho nghe thường/chậm và SpeechRecognition cho luyện nói).

---

## 2. Cấu Trúc Mã Nguồn Hiện Tại (`e:\TungWua\`)

### Thư mục gốc & Database
* `database/schema.sql`: Toàn bộ bảng (`stages`, `vocab_items`, `lessons`, `user_profiles`, `user_lesson_progress`, `user_srs_cards`), chính sách RLS (`TO authenticated`, `revoke all ... from anon`) và hàm RPC `public.get_leaderboard(limit_count)`. **Idempotent** (có `if not exists` và `drop policy if exists`, chạy lại an toàn).
* `database/seed.sql`: Dữ liệu SQL sinh tự động gồm **6 chặng, 150 từ vựng HSK 1, 25 bài học**.
* `database/generate-seed.mjs`: Chạy `node database/generate-seed.mjs` để tái tạo `seed.sql` từ `src/core/data/curriculum.ts` + `src/core/data/hsk1Extra.ts`.
* `.env` (được ignore trong `.gitignore`): Đã cấu hình `VITE_SUPABASE_URL` và `VITE_SUPABASE_ANON_KEY` của project Supabase.

### Lớp lõi (`src/core/`)
* `src/core/api/supabase.ts`: Khởi tạo `supabase` client với `flowType: 'pkce'`, `autoRefreshToken: true`, `persistSession: true`.
* `src/core/api/dataService.ts`:
  * `fetchCurriculum()`: Tải chặng/bài học/từ vựng từ Supabase (tự fallback về local nếu offline/chưa cấu hình).
  * `loadCloudProgress()` & `syncCloudProgress()`: Đồng bộ hồ sơ, bài đã học, thẻ SRS, `spent_xp`, `streak_freezes`, `target_hsk_level`, `learning_goal`.
  * `signInWithGoogle()` & `fetchLeaderboard()`.
  * `src/core/api/aiChatService.ts`: Engine cho Chatbot AI bên cạnh (hỗ trợ `VITE_AI_ENDPOINT`, `VITE_GEMINI_API_KEY` / key lưu local, và chế độ tra cứu nội bộ offline).
* `src/core/data/`:
  * `curriculum.ts` + `hsk1Extra.ts`: **6 chặng — 25 bài học — 150 từ vựng chuẩn HSK 1 — 75 câu thực hành**.
  * `grammarNotes.ts`: **25 thẻ Mẫu câu & Ngữ pháp cốt lõi** (`LESSON_GRAMMAR`) cho đủ 25 bài.
  * `hskTracks.ts`: Định nghĩa lộ trình **HSK 1 → HSK 6** (`HSK_TRACKS`) và **4 Mục tiêu tạo động lực** (`LEARNING_GOALS`).
  * `xpSystem.ts`: Hệ thống **6 Cấp bậc XP** (`Lv.1` 0 XP → `Lv.6` 1.600 XP), **Khiên bảo vệ Streak** (`200 XP`, trừ qua `spentXp` không làm tụt hạng) và **6 Huy hiệu thành tích**.
* `src/core/utils/`:
  * `srs.ts`: Thuật toán lặp lại ngắt quãng 5 hộp (`Box 1–5`), tách `localStorage` theo `userId` (`hanngugo_progress_v1_<userId>`), tự động tiêu thụ 1 `streakFreezes` nếu lỡ nghỉ đúng 1 ngày (`diffDays === 2`).
  * `speech.ts`: `speakChinese()`, `isSpeechRecognitionSupported()`, `listenChineseSpeech()`, `scoreChineseSpeech()`.
  * `toneDrill.ts`: `buildToneDrillQuestion()` tự sinh câu hỏi nghe phân biệt 4 thanh điệu cho mỗi bài học.
* `src/core/components/GoalIcon.tsx`: Ánh xạ icon SVG (`lucide-react`) cho 4 mục tiêu học.

### Các màn hình tính năng (`src/features/`) — 6 Tab Độc Lập
1. **Trang chủ (`home` — `src/features/home/HomeView.tsx`):**
   * Hero banner chào theo tên Google, thanh mục tiêu ngày, nút CTA học tiếp bài kế tiếp, nút mở Bảng 4 thanh điệu.
   * Lưới Bento 4 thẻ truy cập nhanh (`Lộ trình`, `Ôn tập & Game 60s`, `Luyện viết`, `Hồ sơ & HSK 1–6`).
   * Thẻ *Mẫu từ hôm nay* (nghe âm thanh, Hán-Việt, mẹo nhớ, đổi từ ngẫu nhiên) + *Cột mốc HSK* + thanh *Cấp bậc XP* (bấm vào chuyển sang tab `Thành tích`).
2. **Lộ trình (`learn` — `src/features/learning/`):**
   * `LearningPath.tsx`: Sắp xếp ưu tiên chặng theo cấp HSK người dùng đã chọn, mở khóa bài tuần tự, nút mở `ToneGuideModal.tsx` (biểu đồ SVG 4 thanh điệu).
   * `LessonEngine.tsx`: **Engine bài học 6 bước**:
     1. Tình huống hội thoại (nghe thường & `0.6x`) + Thẻ Mẫu câu & Ngữ pháp cốt lõi.
     2. Học từ vựng + Cầu nối Hán-Việt + Tách bộ thủ + Mẹo nhớ + Câu ví dụ.
     3. Tập viết Hán tự (`HanziCanvas.tsx` với `hanzi-writer`).
     4. Thực hành Quiz (nghe chọn nghĩa, trắc nghiệm, ghép thẻ câu) + **Bài tập phân biệt thanh điệu**.
     5. **Luyện nói phản xạ** (Shadowing bằng Micro `zh-CN`, chấm `%` độ khớp).
     6. Tổng kết cộng XP & nạp từ vào kho SRS.
3. **Ôn tập (`review` — `src/features/review/`):**
   * `SrsReviewView.tsx`: Chuyển đổi giữa **Flashcard SRS (Box 1–5)** và **Mini-game Ghép cặp nhanh 60 giây** (`MatchGame60s.tsx` — 2 cột Hán tự ↔ Nghĩa/Hán-Việt, combo, `+3 XP`/cặp).
4. **Luyện viết (`hanzi` — `src/features/hanzi/`):**
   * `HanziLabView.tsx` & `HanziCanvas.tsx`: Phòng luyện viết tự do cho toàn bộ 150 từ, xem animation nét mẫu và chiết tự bộ thủ.
5. **Thành tích (`awards` — `src/features/awards/AwardsView.tsx`):**
   * Cấp bậc XP, thanh tiến độ lên cấp, đổi **Khiên bảo vệ Streak (200 XP)**, bộ sưu tập **6 Huy hiệu**, và **Bảng xếp hạng Top XP** (gọi RPC `get_leaderboard` trên Supabase).
6. **Hồ sơ (`profile` — `src/features/profile/ProfileView.tsx`, `OnboardingModal.tsx`):**
   * Tài khoản Google (hiển thị Avatar, Tên, Email, Đăng xuất) & trạng thái kết nối Supabase DB.
   * Cài đặt lộ trình **HSK 1–6**, Mục tiêu đi kèm, Bật/tắt Pinyin, Mục tiêu phút/ngày, Hướng dẫn cài PWA, Đặt lại tiến độ.

### Thành phần toàn cục (`src/App.tsx`, `src/features/auth/`, `src/features/chatbot/`)
* **Cửa sổ đăng nhập bắt buộc (`LoginScreen.tsx`):** Khi cấu hình Supabase, app yêu cầu đăng nhập Google (OAuth PKCE) trước khi vào học; tách biệt cache `localStorage` theo `userId`.
* **Chatbot AI bên cạnh (`AiChatbotWidget.tsx`):** Nút nổi mở khung chat hỏi đáp về lộ trình, từ vựng Hán-Việt và cách dùng app.
* **Giao diện UI/UX Pro Max (`src/index.css`):** Áp dụng phong cách Tactile Soft-3D (`tactile-card`, `tactile-btn-primary`, `tactile-btn-teal`), vùng chạm mobile `>= 44×44px`, tương phản WCAG 4.5:1, hỗ trợ `prefers-reduced-motion`.

---

## 3. Trạng Thái Kiểm Tra & Lưu Ý Vận Hành
* **Build gần nhất:** `npm run build` (`tsc -b && vite build`) thành công 0 lỗi, đóng gói PWA `dist/sw.js` và `dist/manifest.webmanifest`.
* **Lưu ý trên Supabase Dashboard:** Đảm bảo đã chạy [schema.sql](file:///e:/TungWua/database/schema.sql) và [seed.sql](file:///e:/TungWua/database/seed.sql) bản mới nhất trong **SQL Editor** để có đủ `6 stages, 150 vocab, 25 lessons`, các cột `spent_xp`, `streak_freezes`, `target_hsk_level`, `learning_goal`, và hàm `get_leaderboard`.

---

## 4. Việc Cần Làm Tiếp Theo (Roadmap Giai Đoạn Sau)
1. **Tối ưu hiệu năng PWA (`code-splitting`):** Hiện file JS chính sau build khoảng `733 kB` (do gộp `hanzi-writer` và toàn bộ dữ liệu HSK 1). Nên tách dynamic `import()` cho `LessonEngine`, `HanziLabView`, và `AwardsView` để giảm dung lượng tải ban đầu dưới `500 kB`.
2. **Nâng cấp Audio `.mp3` chuẩn trên Supabase Storage:** Tạo file âm thanh `.mp3` (Edge/Azure TTS giọng Bắc Kinh) điền vào cột `audio_url` trong `vocab_items` để phát âm ổn định 100% trên iOS Safari.
3. **Mở rộng dữ liệu HSK 2 – HSK 6 (Lazy-load theo chặng):** Cập nhật `dataService.ts` tải bài học theo từng `stage_id` từ Supabase thay vì tải toàn bộ 1 lần, rồi nạp tiếp bộ từ HSK 2 (~300 từ) và HSK 3 (~600 từ).
4. **AI Nhập vai (Role-play):** Cho người dùng luyện chat/nói tình huống với AI (chỉ dùng từ vựng thuộc các bài người học đã hoàn thành).
5. **Deploy Production:** Kết nối repo `BuiDuyLap-LD/TungWua` lên Vercel hoặc Cloudflare Pages và thêm domain thật vào **Redirect URLs** trên Supabase & Google Cloud Console.
