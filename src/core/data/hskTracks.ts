import { HskLevel, LearningGoalId } from '../types/curriculum';

export interface HskTrackInfo {
  level: HskLevel;
  name: string;
  tagline: string;
  vocabTarget: string;
  recommendedPinyin: boolean;
  isContentReady: boolean; // true for HSK 1-2 starter, preview/foundation for HSK 3-6
  priorityStageIds: number[];
  outcome: string;
  milestones: string[];
}

export const HSK_TRACKS: HskTrackInfo[] = [
  {
    level: 1,
    name: 'HSK 1',
    tagline: 'Trọn bộ 150 từ chuẩn',
    vocabTarget: '150 từ',
    recommendedPinyin: true,
    isContentReady: true,
    priorityStageIds: [1, 2, 5, 6, 3, 4],
    outcome: 'Đọc chuẩn Pinyin & 4 thanh điệu, nắm trọn 150 từ HSK 1 để chào hỏi, hỏi giá, gọi món và giao tiếp cơ bản.',
    milestones: [
      'Phá băng 4 thanh điệu & 20 nét cơ bản',
      'Thuộc trọn 150 từ HSK 1 qua âm Hán-Việt',
      'Nói tự tin các tình huống sinh tồn & hằng ngày'
    ]
  },
  {
    level: 2,
    name: 'HSK 2',
    tagline: 'Giao tiếp đời sống',
    vocabTarget: '~300 từ',
    recommendedPinyin: true,
    isContentReady: true,
    priorityStageIds: [2, 3, 4, 1],
    outcome: 'Đi lại, hỏi đường, mặc cả mua sắm, hẹn lịch và trò chuyện sinh hoạt hằng ngày.',
    milestones: [
      'Phản xạ hội thoại ăn uống & đi lại',
      'Mặc cả & thanh toán tự nhiên',
      'Đọc hiểu câu ghép đơn giản'
    ]
  },
  {
    level: 3,
    name: 'HSK 3',
    tagline: 'Tự lập bỏ Pinyin',
    vocabTarget: '~600 từ',
    recommendedPinyin: false,
    isContentReady: false,
    priorityStageIds: [4, 3, 2, 1],
    outcome: 'Đọc mặt chữ Hán không cần Pinyin, tự tin du lịch và giao tiếp công việc cơ bản.',
    milestones: [
      'Tắt Pinyin để đọc trực tiếp Hán tự',
      'Mở rộng 600 từ vựng chủ đề du lịch & văn phòng',
      'Viết đoạn hội thoại ngắn 5–7 câu'
    ]
  },
  {
    level: 4,
    name: 'HSK 4',
    tagline: 'Làm việc & Du học',
    vocabTarget: '~1.200 từ',
    recommendedPinyin: false,
    isContentReady: false,
    priorityStageIds: [4, 3, 2, 1],
    outcome: 'Thảo luận chủ đề xã hội, phỏng vấn xin việc văn phòng và đủ chuẩn học bổng đại học.',
    milestones: [
      'Nắm 1.200 từ & cấu trúc câu phức',
      'Đọc hiểu tin tức ngắn tiếng Trung',
      'Thuyết trình & viết đoạn văn ~100 chữ'
    ]
  },
  {
    level: 5,
    name: 'HSK 5',
    tagline: 'Trung cao cấp',
    vocabTarget: '~2.500 từ',
    recommendedPinyin: false,
    isContentReady: false,
    priorityStageIds: [4, 3, 2, 1],
    outcome: 'Đọc báo chí, xem phim không cần phụ đề nhiều và làm việc chuyên môn bằng tiếng Trung.',
    milestones: [
      'Làm chủ 2.500 từ & cụm từ cố định',
      'Hiểu bản tin thời sự tốc độ tự nhiên',
      'Viết bài luận & báo cáo công việc'
    ]
  },
  {
    level: 6,
    name: 'HSK 6',
    tagline: 'Thành thạo bản xứ',
    vocabTarget: '~5.000+ từ',
    recommendedPinyin: false,
    isContentReady: false,
    priorityStageIds: [4, 3, 2, 1],
    outcome: 'Hiểu sắc thái ẩn ý, thành ngữ và giao tiếp lưu loát như người bản xứ.',
    milestones: [
      'Tích lũy 5.000+ từ vựng & thành ngữ',
      'Đọc hiểu tài liệu chuyên ngành dài',
      'Tóm tắt & phản biện lưu loát'
    ]
  }
];

export interface LearningGoalInfo {
  id: LearningGoalId;
  label: string;
  icon: string;
  description: string;
  motivation: string;
}

export const LEARNING_GOALS: LearningGoalInfo[] = [
  {
    id: 'daily',
    label: 'Giao tiếp đời sống',
    icon: '💬',
    description: 'Ăn uống, mua sắm, kết bạn hằng ngày',
    motivation: 'Mỗi ngày nói thêm được 1 câu tự nhiên là một chiến thắng nhỏ!'
  },
  {
    id: 'work',
    label: 'Đi làm & Kinh doanh',
    icon: '💼',
    description: 'Nhập hàng, giao tiếp đối tác, văn phòng',
    motivation: 'Thêm một ngoại ngữ là mở thêm cơ hội thu nhập và thăng tiến!'
  },
  {
    id: 'travel',
    label: 'Du lịch & Khám phá',
    icon: '✈️',
    description: 'Hỏi đường, gọi món, check-in tự túc',
    motivation: 'Tự tin khám phá ẩm thực và văn hóa bản địa không cần phiên dịch!'
  },
  {
    id: 'exam',
    label: 'Chinh phục chứng chỉ HSK',
    icon: '🎓',
    description: 'Luyện từ vựng, mặt chữ và phản xạ bài bản',
    motivation: 'Kiên trì 10 phút mỗi ngày sẽ đưa bạn chạm mốc chứng chỉ mơ ước!'
  }
];

export function getHskTrack(level: HskLevel): HskTrackInfo {
  return HSK_TRACKS.find((t) => t.level === level) || HSK_TRACKS[0];
}

export function getLearningGoal(id: LearningGoalId): LearningGoalInfo {
  return LEARNING_GOALS.find((g) => g.id === id) || LEARNING_GOALS[0];
}
