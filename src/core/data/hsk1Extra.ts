import { Lesson, Stage, VocabItem } from '../types/curriculum';

export const HSK1_EXTRA_STAGES: Stage[] = [
  {
    id: 5,
    title: 'Chặng 5: Nền tảng HSK 1 — Con người & Thời gian',
    subtitle: 'Gia đình, nghề nghiệp, lịch biểu & động từ cốt lõi',
    badgeColor: 'bg-[#E11D48] text-white',
    accentBg: 'from-[#E11D48]/12 to-[#FB923C]/10',
    description: 'Hoàn thiện nhóm từ vựng con người, gia đình, ngày tháng và các động từ giao tiếp cơ bản nhất của HSK 1.'
  },
  {
    id: 6,
    title: 'Chặng 6: Hoàn tất 150 từ HSK 1',
    subtitle: 'Đồ vật, địa điểm, tính từ & từ để hỏi',
    badgeColor: 'bg-[#0D9488] text-white',
    accentBg: 'from-[#0D9488]/12 to-[#6366F1]/10',
    description: 'Phủ trọn bộ 150 từ chuẩn HSK 1 với các danh từ đời sống, tính từ mô tả và mẫu câu hỏi linh hoạt.'
  }
];

export const HSK1_EXTRA_VOCAB: Record<string, VocabItem> = {
  // --- 1. Pronouns & People (16) ---
  ni: {
    id: 'ni',
    hanzi: '你',
    pinyin: 'nǐ',
    hanViet: 'Nhĩ',
    meaning: 'Bạn, anh, chị',
    tonePattern: [3],
    radicals: [{ char: '亻', name: 'Nhân đứng', meaning: 'Người' }],
    memoryTip: 'Có bộ Nhân đứng (亻) chỉ người đối diện.',
    exampleSentence: { hanzi: '你去哪儿？', pinyin: 'Nǐ qù nǎr?', meaning: 'Bạn đi đâu thế?' }
  },
  ta_he: {
    id: 'ta_he',
    hanzi: '他',
    pinyin: 'tā',
    hanViet: 'Tha',
    meaning: 'Anh ấy, ông ấy',
    tonePattern: [1],
    radicals: [{ char: '亻', name: 'Nhân đứng', meaning: 'Người' }],
    memoryTip: 'Bộ Nhân đứng (亻) dùng cho nam giới (hoặc chỉ chung).',
    exampleSentence: { hanzi: '他是我的朋友。', pinyin: 'Tā shì wǒ de péngyou.', meaning: 'Anh ấy là bạn của tôi.' }
  },
  ta_she: {
    id: 'ta_she',
    hanzi: '她',
    pinyin: 'tā',
    hanViet: 'Tha',
    meaning: 'Cô ấy, chị ấy',
    tonePattern: [1],
    radicals: [{ char: '女', name: 'Nữ', meaning: 'Phụ nữ' }],
    memoryTip: 'Thay bộ Nhân (亻) bằng bộ Nữ (女) để chỉ nữ giới, đọc giống hệt 他 (tā).',
    exampleSentence: { hanzi: '她是老师。', pinyin: 'Tā shì lǎoshī.', meaning: 'Cô ấy là giáo viên.' }
  },
  women: {
    id: 'women',
    hanzi: '我们',
    pinyin: 'wǒmen',
    hanViet: 'Ngã môn',
    meaning: 'Chúng tôi, chúng ta',
    tonePattern: [3, 0],
    radicals: [{ char: '亻', name: 'Nhân đứng', meaning: 'Người' }],
    memoryTip: 'Thêm 们 (men) sau đại từ để tạo số nhiều: 我们 (chúng tôi), 你们 (các bạn), 他们 (họ).',
    exampleSentence: { hanzi: '我们一起去吧。', pinyin: 'Wǒmen yìqǐ qù ba.', meaning: 'Chúng ta cùng đi nhé.' }
  },
  shui: {
    id: 'shui',
    hanzi: '谁',
    pinyin: 'shéi',
    hanViet: 'Thùy',
    meaning: 'Ai?',
    tonePattern: [2],
    radicals: [{ char: '讠', name: 'Ngôn', meaning: 'Lời nói' }],
    memoryTip: 'Đọc là shéi (văn nói) hoặc shuí.',
    exampleSentence: { hanzi: '他是谁？', pinyin: 'Tā shì shéi?', meaning: 'Anh ấy là ai?' }
  },
  baba: {
    id: 'baba',
    hanzi: '爸爸',
    pinyin: 'bàba',
    hanViet: 'Ba ba',
    meaning: 'Bố, ba',
    tonePattern: [4, 0],
    radicals: [{ char: '父', name: 'Phụ', meaning: 'Cha' }],
    memoryTip: 'Có bộ Phụ (父) ở trên chỉ người cha.',
    exampleSentence: { hanzi: '我爸爸很喜欢喝茶。', pinyin: 'Wǒ bàba hěn xǐhuan hē chá.', meaning: 'Bố tôi rất thích uống trà.' }
  },
  mama: {
    id: 'mama',
    hanzi: '妈妈',
    pinyin: 'māma',
    hanViet: 'Ma ma',
    meaning: 'Mẹ, má',
    tonePattern: [1, 0],
    radicals: [{ char: '女', name: 'Nữ', meaning: 'Phụ nữ' }],
    memoryTip: 'Bộ Nữ (女) + Mã (马 - mượn âm đọc mā).',
    exampleSentence: { hanzi: '妈妈做的菜很好吃。', pinyin: 'Māma zuò de cài hěn hǎochī.', meaning: 'Món mẹ nấu rất ngon.' }
  },
  erzi: {
    id: 'erzi',
    hanzi: '儿子',
    pinyin: 'érzi',
    hanViet: 'Nhi tử',
    meaning: 'Con trai',
    tonePattern: [2, 0],
    radicals: [{ char: '子', name: 'Tử', meaning: 'Con' }],
    memoryTip: 'Âm Hán-Việt là "Nhi tử" (con trai).',
    exampleSentence: { hanzi: '我有一个儿子。', pinyin: 'Wǒ yǒu yí gè érzi.', meaning: 'Tôi có một cậu con trai.' }
  },
  nver: {
    id: 'nver',
    hanzi: '女儿',
    pinyin: 'nǚér',
    hanViet: 'Nữ nhi',
    meaning: 'Con gái',
    tonePattern: [3, 2],
    radicals: [{ char: '女', name: 'Nữ', meaning: 'Phụ nữ' }],
    memoryTip: 'Âm Hán-Việt "Nữ nhi" = con gái.',
    exampleSentence: { hanzi: '她是我女儿。', pinyin: 'Tā shì wǒ nǚér.', meaning: 'Cô bé là con gái tôi.' }
  },
  pengyou: {
    id: 'pengyou',
    hanzi: '朋友',
    pinyin: 'péngyou',
    hanViet: 'Bằng hữu',
    meaning: 'Bạn bè',
    tonePattern: [2, 0],
    radicals: [{ char: '月', name: 'Nguyệt', meaning: 'Hai nửa ghép lại' }],
    memoryTip: 'Chữ 朋 (bằng) gồm 2 chữ Nguyệt (月) đứng cạnh nhau như đôi bạn thân.',
    exampleSentence: { hanzi: '他是我的好朋友。', pinyin: 'Tā shì wǒ de hǎo péngyou.', meaning: 'Anh ấy là bạn thân của tôi.' }
  },
  laoshi: {
    id: 'laoshi',
    hanzi: '老师',
    pinyin: 'lǎoshī',
    hanViet: 'Lão sư',
    meaning: 'Giáo viên, thầy/cô giáo',
    tonePattern: [3, 1],
    radicals: [{ char: '耂', name: 'Lão', meaning: 'Người lớn tuổi' }],
    memoryTip: 'Âm Hán-Việt "Lão sư" = thầy giáo.',
    exampleSentence: { hanzi: '王老师好！', pinyin: 'Wáng lǎoshī hǎo!', meaning: 'Chào thầy/cô Vương!' }
  },
  xuesheng: {
    id: 'xuesheng',
    hanzi: '学生',
    pinyin: 'xuésheng',
    hanViet: 'Học sinh',
    meaning: 'Học sinh, sinh viên',
    tonePattern: [2, 0],
    radicals: [{ char: '子', name: 'Tử', meaning: 'Trẻ nhỏ/Học trò' }],
    memoryTip: 'Âm Hán-Việt chính là "Học sinh".',
    exampleSentence: { hanzi: '我是大学生。', pinyin: 'Wǒ shì dàxuéshēng.', meaning: 'Tôi là sinh viên đại học.' }
  },
  tongxue: {
    id: 'tongxue',
    hanzi: '同学',
    pinyin: 'tóngxué',
    hanViet: 'Đồng học',
    meaning: 'Bạn học cùng lớp',
    tonePattern: [2, 2],
    radicals: [{ char: '口', name: 'Khẩu', meaning: 'Miệng' }],
    memoryTip: '同 (đồng = cùng) + 学 (học) = Bạn học.',
    exampleSentence: { hanzi: '我们是同学。', pinyin: 'Wǒmen shì tóngxué.', meaning: 'Chúng tôi là bạn học.' }
  },
  yisheng: {
    id: 'yisheng',
    hanzi: '医生',
    pinyin: 'yīshēng',
    hanViet: 'Y sinh',
    meaning: 'Bác sĩ',
    tonePattern: [1, 1],
    radicals: [{ char: '匚', name: 'Phương', meaning: 'Hộp thuốc' }],
    memoryTip: 'Âm Hán-Việt "Y sinh" = Bác sĩ.',
    exampleSentence: { hanzi: '我哥哥是医生。', pinyin: 'Wǒ gēge shì yīshēng.', meaning: 'Anh trai tôi là bác sĩ.' }
  },
  xiansheng: {
    id: 'xiansheng',
    hanzi: '先生',
    pinyin: 'xiānsheng',
    hanViet: 'Tiên sinh',
    meaning: 'Ông, ngài, anh (lịch sự)',
    tonePattern: [1, 0],
    radicals: [{ char: '牛', name: 'Ngưu', meaning: 'Mạnh mẽ' }],
    memoryTip: 'Dùng gọi nam giới lịch sự: 李先生 (Ông Lý).',
    exampleSentence: { hanzi: '先生，请问您贵姓？', pinyin: 'Xiānsheng, qǐngwèn nín guìxìng?', meaning: 'Thưa ông, xin hỏi quý danh ạ?' }
  },
  xiaojie: {
    id: 'xiaojie',
    hanzi: '小姐',
    pinyin: 'xiǎojiě',
    hanViet: 'Tiểu thư',
    meaning: 'Cô, tiểu thư',
    tonePattern: [3, 3],
    radicals: [{ char: '女', name: 'Nữ', meaning: 'Phụ nữ' }],
    memoryTip: '小 (tiểu) + 姐 (tỷ/chị) = Cô/Tiểu thư.',
    exampleSentence: { hanzi: '张小姐在吗？', pinyin: 'Zhāng xiǎojiě zài ma?', meaning: 'Cô Trương có ở đây không?' }
  },

  // --- 2. Numbers, Time & Calendar (14) ---
  si_wu_liu: {
    id: 'si_wu_liu',
    hanzi: '四五六',
    pinyin: 'sì wǔ liù',
    hanViet: 'Tứ Ngũ Lục',
    meaning: 'Bốn, Năm, Sáu',
    tonePattern: [4, 3, 4],
    radicals: [{ char: '囗', name: 'Vi', meaning: 'Bao quanh' }],
    memoryTip: '4 (sì), 5 (wǔ), 6 (liù) — đọc nhanh như đếm nhịp.',
    exampleSentence: { hanzi: '我买五个苹果。', pinyin: 'Wǒ mǎi wǔ gè píngguǒ.', meaning: 'Tôi mua 5 quả táo.' }
  },
  qi_ba_jiu_shi: {
    id: 'qi_ba_jiu_shi',
    hanzi: '七八九十',
    pinyin: 'qī bā jiǔ shí',
    hanViet: 'Thất Bát Cửu Thập',
    meaning: 'Bảy, Tám, Chín, Mười',
    tonePattern: [1, 1, 3, 2],
    radicals: [{ char: '十', name: 'Thập', meaning: 'Số mười' }],
    memoryTip: 'Chữ 十 (mười) giống dấu cộng (+).',
    exampleSentence: { hanzi: '现在十点了。', pinyin: 'Xiànzài shí diǎn le.', meaning: 'Bây giờ 10 giờ rồi.' }
  },
  ling: {
    id: 'ling',
    hanzi: '零',
    pinyin: 'líng',
    hanViet: 'Linh',
    meaning: 'Số không (0)',
    tonePattern: [2],
    radicals: [{ char: '雨', name: 'Vũ', meaning: 'Mưa' }],
    memoryTip: 'Dùng khi đọc năm hoặc số điện thoại: 二零二六 (2026).',
    exampleSentence: { hanzi: '今年是二零二六年。', pinyin: 'Jīnnián shì èr líng èr liù nián.', meaning: 'Năm nay là năm 2026.' }
  },
  nian: {
    id: 'nian',
    hanzi: '年',
    pinyin: 'nián',
    hanViet: 'Niên',
    meaning: 'Năm',
    tonePattern: [2],
    radicals: [{ char: '干', name: 'Can', meaning: 'Mùa màng' }],
    memoryTip: 'Âm Hán-Việt "Niên" (năm). 新年快乐 = Chúc mừng năm mới!',
    exampleSentence: { hanzi: '我在中国住了三年。', pinyin: 'Wǒ zài Zhōngguó zhù le sān nián.', meaning: 'Tôi sống ở Trung Quốc 3 năm rồi.' }
  },
  yue: {
    id: 'yue',
    hanzi: '月',
    pinyin: 'yuè',
    hanViet: 'Nguyệt',
    meaning: 'Tháng / Mặt trăng',
    tonePattern: [4],
    radicals: [{ char: '月', name: 'Nguyệt', meaning: 'Mặt trăng' }],
    memoryTip: 'Số đếm + 月 = Tháng: 一月 (tháng 1), 五月 (tháng 5).',
    exampleSentence: { hanzi: '今天是五月十号。', pinyin: 'Jīntiān shì wǔ yuè shí hào.', meaning: 'Hôm nay là ngày 10 tháng 5.' }
  },
  ri: {
    id: 'ri',
    hanzi: '日',
    pinyin: 'rì',
    hanViet: 'Nhật',
    meaning: 'Ngày / Mặt trời',
    tonePattern: [4],
    radicals: [{ char: '日', name: 'Nhật', meaning: 'Mặt trời' }],
    memoryTip: 'Trong văn nói dùng 号 (hào), văn viết dùng 日 (rì) để chỉ ngày.',
    exampleSentence: { hanzi: '今天是十月一日。', pinyin: 'Jīntiān shì shí yuè yī rì.', meaning: 'Hôm nay là ngày 1 tháng 10.' }
  },
  xingqi: {
    id: 'xingqi',
    hanzi: '星期',
    pinyin: 'xīngqī',
    hanViet: 'Tinh kỳ',
    meaning: 'Tuần / Thứ trong tuần',
    tonePattern: [1, 1],
    radicals: [{ char: '日', name: 'Nhật', meaning: 'Ngày' }],
    memoryTip: '星期 + số (1–6) = Thứ Hai đến Thứ Bảy; Chủ nhật là 星期天/星期日.',
    exampleSentence: { hanzi: '今天星期五。', pinyin: 'Jīntiān xīngqī wǔ.', meaning: 'Hôm nay là thứ Sáu.' }
  },
  zuotian: {
    id: 'zuotian',
    hanzi: '昨天',
    pinyin: 'zuótiān',
    hanViet: 'Tạc thiên',
    meaning: 'Hôm qua',
    tonePattern: [2, 1],
    radicals: [{ char: '日', name: 'Nhật', meaning: 'Ngày' }],
    memoryTip: 'Bộ ba thời gian: 昨天 (hôm qua) — 今天 (hôm nay) — 明天 (ngày mai).',
    exampleSentence: { hanzi: '昨天我去了北京。', pinyin: 'Zuótiān wǒ qù le Běijīng.', meaning: 'Hôm qua tôi đã đi Bắc Kinh.' }
  },
  xianzai: {
    id: 'xianzai',
    hanzi: '现在',
    pinyin: 'xiànzài',
    hanViet: 'Hiện tại',
    meaning: 'Bây giờ / Hiện tại',
    tonePattern: [4, 4],
    radicals: [{ char: '王', name: 'Ngọc', meaning: 'Ngọc' }],
    memoryTip: 'Âm Hán-Việt chính là "Hiện tại".',
    exampleSentence: { hanzi: '现在几点了？', pinyin: 'Xiànzài jǐ diǎn le?', meaning: 'Bây giờ là mấy giờ rồi?' }
  },
  shangwu: {
    id: 'shangwu',
    hanzi: '上午',
    pinyin: 'shàngwǔ',
    hanViet: 'Thượng ngọ',
    meaning: 'Buổi sáng (trước 12h)',
    tonePattern: [4, 3],
    radicals: [{ char: '十', name: 'Thập', meaning: 'Trục đứng' }],
    memoryTip: '上 (trên/trước) + 午 (trưa) = Buổi sáng.',
    exampleSentence: { hanzi: '我上午有课。', pinyin: 'Wǒ shàngwǔ yǒu kè.', meaning: 'Buổi sáng tôi có tiết học.' }
  },
  zhongwu: {
    id: 'zhongwu',
    hanzi: '中午',
    pinyin: 'zhōngwǔ',
    hanViet: 'Trung ngọ',
    meaning: 'Buổi trưa',
    tonePattern: [1, 3],
    radicals: [{ char: '丨', name: 'Cổn', meaning: 'Nét sổ' }],
    memoryTip: '中 (giữa) + 午 (ngọ/trưa) = Giữa trưa.',
    exampleSentence: { hanzi: '中午我们吃米饭。', pinyin: 'Zhōngwǔ wǒmen chī mǐfàn.', meaning: 'Buổi trưa tụi mình ăn cơm.' }
  },
  xiawu: {
    id: 'xiawu',
    hanzi: '下午',
    pinyin: 'xiàwǔ',
    hanViet: 'Hạ ngọ',
    meaning: 'Buổi chiều',
    tonePattern: [4, 3],
    radicals: [{ char: '一', name: 'Nhất', meaning: 'Nét ngang' }],
    memoryTip: '下 (dưới/sau) + 午 (trưa) = Buổi chiều.',
    exampleSentence: { hanzi: '下午三点见面吧。', pinyin: 'Xiàwǔ sān diǎn jiànmiàn ba.', meaning: 'Chiều 3 giờ gặp nhau nhé.' }
  },
  fenzhong: {
    id: 'fenzhong',
    hanzi: '分钟',
    pinyin: 'fēnzhōng',
    hanViet: 'Phân chung',
    meaning: 'Phút',
    tonePattern: [1, 1],
    radicals: [{ char: '钅', name: 'Kim', meaning: 'Kim loại/Đồng hồ' }],
    memoryTip: 'Khoảng thời gian tính bằng phút: 五分钟 (5 phút).',
    exampleSentence: { hanzi: '请等五分钟。', pinyin: 'Qǐng děng wǔ fēnzhōng.', meaning: 'Vui lòng đợi 5 phút.' }
  },
  shihou: {
    id: 'shihou',
    hanzi: '时候',
    pinyin: 'shíhou',
    hanViet: 'Thời hậu',
    meaning: 'Lúc, khi',
    tonePattern: [2, 0],
    radicals: [{ char: '日', name: 'Nhật', meaning: 'Thời gian' }],
    memoryTip: '什么时候？(Shénme shíhou?) = Khi nào / Bao giờ?',
    exampleSentence: { hanzi: '你什么时候回家？', pinyin: 'Nǐ shénme shíhou huí jiā?', meaning: 'Khi nào bạn về nhà?' }
  },

  // --- 3. Verbs & Daily Actions (28) ---
  shi: {
    id: 'shi',
    hanzi: '是',
    pinyin: 'shì',
    hanViet: 'Thị',
    meaning: 'Là / Đúng vậy',
    tonePattern: [4],
    radicals: [{ char: '日', name: 'Nhật', meaning: 'Mặt trời' }],
    memoryTip: 'Động từ "là" dùng nối 2 danh từ: 我是学生 (Tôi là học sinh).',
    exampleSentence: { hanzi: '这是我的书。', pinyin: 'Zhè shì wǒ de shū.', meaning: 'Đây là sách của tôi.' }
  },
  you: {
    id: 'you',
    hanzi: '有',
    pinyin: 'yǒu',
    hanViet: 'Hữu',
    meaning: 'Có',
    tonePattern: [3],
    radicals: [{ char: '月', name: 'Nguyệt', meaning: 'Thịt/Mặt trăng' }],
    memoryTip: 'Phủ định của 有 luôn dùng 没 (没有 = không có), KHÔNG dùng 不有.',
    exampleSentence: { hanzi: '你有很多朋友。', pinyin: 'Nǐ yǒu hěn duō péngyou.', meaning: 'Bạn có rất nhiều bạn bè.' }
  },
  mei: {
    id: 'mei',
    hanzi: '没',
    pinyin: 'méi',
    hanViet: 'Một',
    meaning: 'Không / Chưa',
    tonePattern: [2],
    radicals: [{ char: '氵', name: 'Thủy', meaning: 'Nước' }],
    memoryTip: 'Dùng để phủ định 有 (没有 = không có) hoặc việc đã qua.',
    exampleSentence: { hanzi: '我没有钱。', pinyin: 'Wǒ méiyǒu qián.', meaning: 'Tôi không có tiền.' }
  },
  zai: {
    id: 'zai',
    hanzi: '在',
    pinyin: 'zài',
    hanViet: 'Tại',
    meaning: 'Ở tại / Đang',
    tonePattern: [4],
    radicals: [{ char: '土', name: 'Thổ', meaning: 'Đất' }],
    memoryTip: 'Đứng trước địa điểm: 我在家 (Tôi ở nhà); đứng trước động từ: 我在看书 (Tôi đang đọc sách).',
    exampleSentence: { hanzi: '他在学校学习。', pinyin: 'Tā zài xuéxiào xuéxí.', meaning: 'Anh ấy đang học ở trường.' }
  },
  lai: {
    id: 'lai',
    hanzi: '来',
    pinyin: 'lái',
    hanViet: 'Lai',
    meaning: 'Đến, tới',
    tonePattern: [2],
    radicals: [{ char: '木', name: 'Mộc', meaning: 'Cây lúa' }],
    memoryTip: 'Ngược lại với 去 (đi) là 来 (đến).',
    exampleSentence: { hanzi: '他明天来我家。', pinyin: 'Tā míngtiān lái wǒ jiā.', meaning: 'Ngày mai anh ấy đến nhà tôi.' }
  },
  hui: {
    id: 'hui',
    hanzi: '回',
    pinyin: 'huí',
    hanViet: 'Hồi',
    meaning: 'Trở về, quay lại',
    tonePattern: [2],
    radicals: [{ char: '囗', name: 'Vi', meaning: 'Bao quanh' }],
    memoryTip: 'Hai ô vuông lồng nhau như đường quay về nhà: 回家 (về nhà).',
    exampleSentence: { hanzi: '我八点回家。', pinyin: 'Wǒ bā diǎn huí jiā.', meaning: '8 giờ tôi về nhà.' }
  },
  kan: {
    id: 'kan',
    hanzi: '看',
    pinyin: 'kàn',
    hanViet: 'Khán',
    meaning: 'Nhìn, xem, đọc',
    tonePattern: [4],
    radicals: [{ char: '目', name: 'Mục', meaning: 'Đôi mắt' }],
    memoryTip: 'Bàn tay (手) che trên mắt (目) để nhìn xa -> 看 (Xem/Nhìn).',
    exampleSentence: { hanzi: '我喜欢看电影。', pinyin: 'Wǒ xǐhuan kàn diànyǐng.', meaning: 'Tôi thích xem phim.' }
  },
  ting: {
    id: 'ting',
    hanzi: '听',
    pinyin: 'tīng',
    hanViet: 'Thính',
    meaning: 'Nghe',
    tonePattern: [1],
    radicals: [{ char: '口', name: 'Khẩu', meaning: 'Miệng' }],
    memoryTip: 'Dùng trong 听音乐 (nghe nhạc), 听老师说 (nghe thầy nói).',
    exampleSentence: { hanzi: '请听我说。', pinyin: 'Qǐng tīng wǒ shuō.', meaning: 'Xin hãy nghe tôi nói.' }
  },
  shuo: {
    id: 'shuo',
    hanzi: '说',
    pinyin: 'shuō',
    hanViet: 'Thuyết',
    meaning: 'Nói',
    tonePattern: [1],
    radicals: [{ char: '讠', name: 'Ngôn', meaning: 'Lời nói' }],
    memoryTip: 'Có bộ Ngôn (讠) đứng đầu: nói năng.',
    exampleSentence: { hanzi: '我会说一点汉语。', pinyin: 'Wǒ huì shuō yìdiǎn Hànyǔ.', meaning: 'Tôi biết nói một chút tiếng Trung.' }
  },
  du: {
    id: 'du',
    hanzi: '读',
    pinyin: 'dú',
    hanViet: 'Độc',
    meaning: 'Đọc thành tiếng',
    tonePattern: [2],
    radicals: [{ char: '讠', name: 'Ngôn', meaning: 'Lời nói' }],
    memoryTip: 'Có bộ Ngôn (讠): đọc to thành lời.',
    exampleSentence: { hanzi: '请跟我读。', pinyin: 'Qǐng gēn wǒ dú.', meaning: 'Vui lòng đọc theo tôi.' }
  },
  xie: {
    id: 'xie',
    hanzi: '写',
    pinyin: 'xiě',
    hanViet: 'Tả',
    meaning: 'Viết',
    tonePattern: [3],
    radicals: [{ char: '冖', name: 'Mịch', meaning: 'Che phủ' }],
    memoryTip: '写汉字 (xiě Hànzì) = Viết chữ Hán.',
    exampleSentence: { hanzi: '我会写我的名字。', pinyin: 'Wǒ huì xiě wǒ de míngzi.', meaning: 'Tôi biết viết tên mình.' }
  },
  zuo_do: {
    id: 'zuo_do',
    hanzi: '做',
    pinyin: 'zuò',
    hanViet: 'Tác',
    meaning: 'Làm, nấu',
    tonePattern: [4],
    radicals: [{ char: '亻', name: 'Nhân đứng', meaning: 'Người' }],
    memoryTip: 'Làm việc hoặc nấu ăn: 做饭 (nấu cơm).',
    exampleSentence: { hanzi: '你在做什么？', pinyin: 'Nǐ zài zuò shénme?', meaning: 'Bạn đang làm gì thế?' }
  },
  zuo_sit: {
    id: 'zuo_sit',
    hanzi: '坐',
    pinyin: 'zuò',
    hanViet: 'Tọa',
    meaning: 'Ngồi / Đi (xe, tàu)',
    tonePattern: [4],
    radicals: [{ char: '土', name: 'Thổ', meaning: 'Đất' }],
    memoryTip: 'Hai người (人 + 人) ngồi trên đất (土) -> 坐 (Ngồi).',
    exampleSentence: { hanzi: '请坐，喝杯茶吧。', pinyin: 'Qǐng zuò, hē bēi chá ba.', meaning: 'Mời ngồi, uống tách trà nhé.' }
  },
  zhu: {
    id: 'zhu',
    hanzi: '住',
    pinyin: 'zhù',
    hanViet: 'Trú',
    meaning: 'Ở, cư trú',
    tonePattern: [4],
    radicals: [{ char: '亻', name: 'Nhân đứng', meaning: 'Người' }],
    memoryTip: 'Người (亻) làm chủ (主) một nơi để ở -> 住.',
    exampleSentence: { hanzi: '你住在哪里？', pinyin: 'Nǐ zhù zài nǎlǐ?', meaning: 'Bạn sống ở đâu?' }
  },
  kai: {
    id: 'kai',
    hanzi: '开',
    pinyin: 'kāi',
    hanViet: 'Khai',
    meaning: 'Mở / Lái (xe)',
    tonePattern: [1],
    radicals: [{ char: '廾', name: 'Củng', meaning: 'Hai tay' }],
    memoryTip: '开门 (mở cửa), 开车 (lái xe).',
    exampleSentence: { hanzi: '请开门！', pinyin: 'Qǐng kāi mén!', meaning: 'Làm ơn mở cửa!' }
  },
  mai_buy: {
    id: 'mai_buy',
    hanzi: '买',
    pinyin: 'mǎi',
    hanViet: 'Mãi',
    meaning: 'Mua',
    tonePattern: [3],
    radicals: [{ char: '乛', name: 'Ất', meaning: 'Nét móc' }],
    memoryTip: '买 (mǎi - thanh 3) là Mua; thêm chữ 十 ở trên thành 卖 (mài - thanh 4) là Bán.',
    exampleSentence: { hanzi: '我想买一件衣服。', pinyin: 'Wǒ xiǎng mǎi yí jiàn yīfu.', meaning: 'Tôi muốn mua một bộ quần áo.' }
  },
  he: {
    id: 'he',
    hanzi: '喝',
    pinyin: 'hē',
    hanViet: 'Hát',
    meaning: 'Uống',
    tonePattern: [1],
    radicals: [{ char: '口', name: 'Khẩu', meaning: 'Miệng' }],
    memoryTip: 'Có bộ Khẩu (口) bên trái: mở miệng để uống.',
    exampleSentence: { hanzi: '我想喝水。', pinyin: 'Wǒ xiǎng hē shuǐ.', meaning: 'Tôi muốn uống nước.' }
  },
  chi: {
    id: 'chi',
    hanzi: '吃',
    pinyin: 'chī',
    hanViet: 'Ngật',
    meaning: 'Ăn',
    tonePattern: [1],
    radicals: [{ char: '口', name: 'Khẩu', meaning: 'Miệng' }],
    memoryTip: 'Cũng có bộ Khẩu (口) bên trái giống chữ 喝 (uống).',
    exampleSentence: { hanzi: '你吃米饭吗？', pinyin: 'Nǐ chī mǐfàn ma?', meaning: 'Bạn ăn cơm không?' }
  },
  shui_sleep: {
    id: 'shui_sleep',
    hanzi: '睡觉',
    pinyin: 'shuìjiào',
    hanViet: 'Thụy giác',
    meaning: 'Ngủ',
    tonePattern: [4, 4],
    radicals: [{ char: '目', name: 'Mục', meaning: 'Mắt nhắm lại' }],
    memoryTip: 'Chữ 睡 có bộ Mục (目 - mắt) rủ xuống: nhắm mắt đi ngủ.',
    exampleSentence: { hanzi: '我想睡觉了。', pinyin: 'Wǒ xiǎng shuìjiào le.', meaning: 'Tôi buồn ngủ rồi.' }
  },
  gongzuo: {
    id: 'gongzuo',
    hanzi: '工作',
    pinyin: 'gōngzuò',
    hanViet: 'Công tác',
    meaning: 'Làm việc / Công việc',
    tonePattern: [1, 4],
    radicals: [{ char: '工', name: 'Công', meaning: 'Công việc' }],
    memoryTip: 'Âm Hán-Việt là "Công tác" (làm việc).',
    exampleSentence: { hanzi: '他在医院工作。', pinyin: 'Tā zài yīyuàn gōngzuò.', meaning: 'Anh ấy làm việc ở bệnh viện.' }
  },
  xuexi: {
    id: 'xuexi',
    hanzi: '学习',
    pinyin: 'xuéxí',
    hanViet: 'Học tập',
    meaning: 'Học tập',
    tonePattern: [2, 2],
    radicals: [{ char: '子', name: 'Tử', meaning: 'Học trò' }],
    memoryTip: 'Âm Hán-Việt chính là "Học tập".',
    exampleSentence: { hanzi: '我喜欢学习汉语。', pinyin: 'Wǒ xǐhuan xuéxí Hànyǔ.', meaning: 'Tôi thích học tiếng Trung.' }
  },
  ai: {
    id: 'ai',
    hanzi: '爱',
    pinyin: 'ài',
    hanViet: 'Ái',
    meaning: 'Yêu, thích',
    tonePattern: [4],
    radicals: [{ char: '友', name: 'Hữu', meaning: 'Bạn bè' }],
    memoryTip: '我爱你 (Wǒ ài nǐ) = Anh yêu em / Tôi yêu bạn.',
    exampleSentence: { hanzi: '我爱我的家人。', pinyin: 'Wǒ ài wǒ de jiārén.', meaning: 'Tôi yêu gia đình của mình.' }
  },
  xihuan: {
    id: 'xihuan',
    hanzi: '喜欢',
    pinyin: 'xǐhuan',
    hanViet: 'Hỉ hoan',
    meaning: 'Thích',
    tonePattern: [3, 0],
    radicals: [{ char: '口', name: 'Khẩu', meaning: 'Cười nói' }],
    memoryTip: '喜欢 + danh từ / động từ = Thích cái gì hoặc thích làm gì.',
    exampleSentence: { hanzi: '我喜欢喝奶茶。', pinyin: 'Wǒ xǐhuan hē nǎichá.', meaning: 'Tôi thích uống trà sữa.' }
  },
  xiang: {
    id: 'xiang',
    hanzi: '想',
    pinyin: 'xiǎng',
    hanViet: 'Tưởng',
    meaning: 'Muốn / Nghĩ / Nhớ',
    tonePattern: [3],
    radicals: [{ char: '心', name: 'Tâm', meaning: 'Trái tim' }],
    memoryTip: 'Có bộ Tâm (心) ở dưới: suy nghĩ và nhớ nhung xuất phát từ trái tim.',
    exampleSentence: { hanzi: '我想去中国旅游。', pinyin: 'Wǒ xiǎng qù Zhōngguó lǚyóu.', meaning: 'Tôi muốn đi du lịch Trung Quốc.' }
  },
  renshi: {
    id: 'renshi',
    hanzi: '认识',
    pinyin: 'rènshi',
    hanViet: 'Nhận thức',
    meaning: 'Quen biết',
    tonePattern: [4, 0],
    radicals: [{ char: '讠', name: 'Ngôn', meaning: 'Lời nói' }],
    memoryTip: '很高兴认识你 = Rất vui được làm quen với bạn!',
    exampleSentence: { hanzi: '你认识他吗？', pinyin: 'Nǐ rènshi tā ma?', meaning: 'Bạn có quen anh ấy không?' }
  },
  huida: {
    id: 'huida',
    hanzi: '会',
    pinyin: 'huì',
    hanViet: 'Hội',
    meaning: 'Biết (kỹ năng) / Sẽ',
    tonePattern: [4],
    radicals: [{ char: '人', name: 'Nhân', meaning: 'Người' }],
    memoryTip: 'Biết qua học tập (như biết tiếng Trung, biết bơi): 我会说汉语.',
    exampleSentence: { hanzi: '你会写这个字吗？', pinyin: 'Nǐ huì xiě zhège zì ma?', meaning: 'Bạn có biết viết chữ này không?' }
  },
  neng: {
    id: 'neng',
    hanzi: '能',
    pinyin: 'néng',
    hanViet: 'Năng',
    meaning: 'Có thể (khả năng/cho phép)',
    tonePattern: [2],
    radicals: [{ char: '月', name: 'Nguyệt', meaning: 'Cơ thể' }],
    memoryTip: 'Âm Hán-Việt "Năng" (khả năng): 我能帮你 = Tôi có thể giúp bạn.',
    exampleSentence: { hanzi: '我能坐这儿吗？', pinyin: 'Wǒ néng zuò zhèr ma?', meaning: 'Tôi có thể ngồi đây không?' }
  },
  qing: {
    id: 'qing',
    hanzi: '请',
    pinyin: 'qǐng',
    hanViet: 'Thỉnh',
    meaning: 'Mời / Xin / Làm ơn',
    tonePattern: [3],
    radicals: [{ char: '讠', name: 'Ngôn', meaning: 'Lời nói' }],
    memoryTip: 'Từ lịch sự vàng trong giao tiếp: 请坐 (mời ngồi), 请问 (xin hỏi).',
    exampleSentence: { hanzi: '请进！', pinyin: 'Qǐng jìn!', meaning: 'Mời vào!' }
  },

  // --- 4. Nouns: Places, Things, Food (25) ---
  jia: {
    id: 'jia',
    hanzi: '家',
    pinyin: 'jiā',
    hanViet: 'Gia',
    meaning: 'Nhà / Gia đình',
    tonePattern: [1],
    radicals: [{ char: '宀', name: 'Miên', meaning: 'Mái nhà' }],
    memoryTip: 'Dưới mái nhà (宀) có con lợn (豕) = Gia đình sung túc.',
    exampleSentence: { hanzi: '我家有三口人。', pinyin: 'Wǒ jiā yǒu sān kǒu rén.', meaning: 'Nhà tôi có 3 người.' }
  },
  xuexiao: {
    id: 'xuexiao',
    hanzi: '学校',
    pinyin: 'xuéxiào',
    hanViet: 'Học hiệu',
    meaning: 'Trường học',
    tonePattern: [2, 4],
    radicals: [{ char: '木', name: 'Mộc', meaning: 'Cây/Gỗ' }],
    memoryTip: '学 (học) + 校 (trường) = Trường học.',
    exampleSentence: { hanzi: '学校很大。', pinyin: 'Xuéxiào hěn dà.', meaning: 'Trường học rất rộng.' }
  },
  yiyuan: {
    id: 'yiyuan',
    hanzi: '医院',
    pinyin: 'yīyuàn',
    hanViet: 'Y viện',
    meaning: 'Bệnh viện',
    tonePattern: [1, 4],
    radicals: [{ char: '阝', name: 'Phụ', meaning: 'Tòa nhà' }],
    memoryTip: 'Âm Hán-Việt "Y viện" = Bệnh viện.',
    exampleSentence: { hanzi: '我去医院看医生。', pinyin: 'Wǒ qù yīyuàn kàn yīshēng.', meaning: 'Tôi đi bệnh viện khám bác sĩ.' }
  },
  fandian: {
    id: 'fandian',
    hanzi: '饭店',
    pinyin: 'fàndiàn',
    hanViet: 'Phạn điếm',
    meaning: 'Nhà hàng / Quán ăn',
    tonePattern: [4, 4],
    radicals: [{ char: '饣', name: 'Thực', meaning: 'Thức ăn' }],
    memoryTip: '饭 (cơm) + 店 (cửa hàng) = Quán cơm / Nhà hàng.',
    exampleSentence: { hanzi: '这家饭店很有名。', pinyin: 'Zhè jiā fàndiàn hěn yǒumíng.', meaning: 'Nhà hàng này rất nổi tiếng.' }
  },
  shangdian: {
    id: 'shangdian',
    hanzi: '商店',
    pinyin: 'shāngdiàn',
    hanViet: 'Thương điếm',
    meaning: 'Cửa hàng / Tiệm',
    tonePattern: [1, 4],
    radicals: [{ char: '广', name: 'Nghiễm', meaning: 'Mái hiên' }],
    memoryTip: '商 (buôn bán) + 店 (tiệm) = Cửa hàng.',
    exampleSentence: { hanzi: '我去商店买水。', pinyin: 'Wǒ qù shāngdiàn mǎi shuǐ.', meaning: 'Tôi ra cửa hàng mua nước.' }
  },
  beijing: {
    id: 'beijing',
    hanzi: '北京',
    pinyin: 'Běijīng',
    hanViet: 'Bắc Kinh',
    meaning: 'Thủ đô Bắc Kinh',
    tonePattern: [3, 1],
    radicals: [{ char: '亠', name: 'Đầu', meaning: 'Kinh đô' }],
    memoryTip: 'Âm Hán-Việt chính là "Bắc Kinh".',
    exampleSentence: { hanzi: '北京的秋天很美。', pinyin: 'Běijīng de qiūtiān hěn měi.', meaning: 'Mùa thu Bắc Kinh rất đẹp.' }
  },
  zhongguo: {
    id: 'zhongguo',
    hanzi: '中国',
    pinyin: 'Zhōngguó',
    hanViet: 'Trung Quốc',
    meaning: 'Trung Quốc',
    tonePattern: [1, 2],
    radicals: [{ char: '囗', name: 'Vi', meaning: 'Biên giới quốc gia' }],
    memoryTip: 'Âm Hán-Việt "Trung Quốc".',
    exampleSentence: { hanzi: '中国菜很好吃。', pinyin: 'Zhōngguó cài hěn hǎochī.', meaning: 'Món ăn Trung Quốc rất ngon.' }
  },
  dongxi: {
    id: 'dongxi',
    hanzi: '东西',
    pinyin: 'dōngxi',
    hanViet: 'Đông tây',
    meaning: 'Đồ vật / Thứ đồ',
    tonePattern: [1, 0],
    radicals: [{ char: '木', name: 'Mộc', meaning: 'Cây' }],
    memoryTip: 'Khi đọc thanh nhẹ (dōngxi) nghĩa là đồ đạc, vật dụng: 买东西 (mua đồ).',
    exampleSentence: { hanzi: '我去买点东西。', pinyin: 'Wǒ qù mǎi diǎn dōngxi.', meaning: 'Tôi đi mua ít đồ.' }
  },
  shu: {
    id: 'shu',
    hanzi: '书',
    pinyin: 'shū',
    hanViet: 'Thư',
    meaning: 'Sách',
    tonePattern: [1],
    radicals: [{ char: '乙', name: 'Ất', meaning: 'Nét móc' }],
    memoryTip: '看书 (đọc sách), 买书 (mua sách).',
    exampleSentence: { hanzi: '这本书很有意思。', pinyin: 'Zhè běn shū hěn yǒuyìsi.', meaning: 'Cuốn sách này rất thú vị.' }
  },
  diannao: {
    id: 'diannao',
    hanzi: '电脑',
    pinyin: 'diànnǎo',
    hanViet: 'Điện não',
    meaning: 'Máy tính',
    tonePattern: [4, 3],
    radicals: [{ char: '月', name: 'Nguyệt', meaning: 'Bộ phận cơ thể' }],
    memoryTip: '电 (điện) + 脑 (bộ não) = Máy tính (bộ não điện tử).',
    exampleSentence: { hanzi: '我用电脑工作。', pinyin: 'Wǒ yòng diànnǎo gōngzuò.', meaning: 'Tôi dùng máy tính để làm việc.' }
  },
  dianshi: {
    id: 'dianshi',
    hanzi: '电视',
    pinyin: 'diànshì',
    hanViet: 'Điện thị',
    meaning: 'Ti vi (Truyền hình)',
    tonePattern: [4, 4],
    radicals: [{ char: '见', name: 'Kiến', meaning: 'Nhìn thấy' }],
    memoryTip: '电 (điện) + 视 (nhìn) = Ti vi.',
    exampleSentence: { hanzi: '爷爷喜欢看电视。', pinyin: 'Yéye xǐhuan kàn diànshì.', meaning: 'Ông thích xem ti vi.' }
  },
  dianying: {
    id: 'dianying',
    hanzi: '电影',
    pinyin: 'diànyǐng',
    hanViet: 'Điện ảnh',
    meaning: 'Phim ảnh',
    tonePattern: [4, 3],
    radicals: [{ char: '彡', name: 'Sam', meaning: 'Ánh sáng/Bóng' }],
    memoryTip: 'Âm Hán-Việt "Điện ảnh" = Phim.',
    exampleSentence: { hanzi: '今晚我们看电影吧。', pinyin: 'Jīnwǎn wǒmen kàn diànyǐng ba.', meaning: 'Tối nay tụi mình xem phim nhé.' }
  },
  zhuozi: {
    id: 'zhuozi',
    hanzi: '桌子',
    pinyin: 'zhuōzi',
    hanViet: 'Trác tử',
    meaning: 'Cái bàn',
    tonePattern: [1, 0],
    radicals: [{ char: '木', name: 'Mộc', meaning: 'Gỗ' }],
    memoryTip: 'Có bộ Mộc (木) ở dưới vì bàn xưa làm bằng gỗ.',
    exampleSentence: { hanzi: '书在桌子上。', pinyin: 'Shū zài zhuōzi shàng.', meaning: 'Quyển sách ở trên bàn.' }
  },
  yizi: {
    id: 'yizi',
    hanzi: '椅子',
    pinyin: 'yǐzi',
    hanViet: 'Ỷ tử',
    meaning: 'Cái ghế',
    tonePattern: [3, 0],
    radicals: [{ char: '木', name: 'Mộc', meaning: 'Gỗ' }],
    memoryTip: 'Có bộ Mộc (木) bên trái giống bàn (桌).',
    exampleSentence: { hanzi: '桌子和椅子都很新。', pinyin: 'Zhuōzi hé yǐzi dōu hěn xīn.', meaning: 'Bàn và ghế đều rất mới.' }
  },
  beizi: {
    id: 'beizi',
    hanzi: '杯子',
    pinyin: 'bēizi',
    hanViet: 'Bôi tử',
    meaning: 'Cái cốc, cái ly',
    tonePattern: [1, 0],
    radicals: [{ char: '木', name: 'Mộc', meaning: 'Gỗ' }],
    memoryTip: '一杯水 (một cốc nước), 一杯奶茶 (một ly trà sữa).',
    exampleSentence: { hanzi: '这个杯子很漂亮。', pinyin: 'Zhège bēizi hěn piàoliang.', meaning: 'Chiếc cốc này rất đẹp.' }
  },
  yifu: {
    id: 'yifu',
    hanzi: '衣服',
    pinyin: 'yīfu',
    hanViet: 'Y phục',
    meaning: 'Quần áo',
    tonePattern: [1, 0],
    radicals: [{ char: '衣', name: 'Y', meaning: 'Áo' }],
    memoryTip: 'Âm Hán-Việt "Y phục" = Quần áo.',
    exampleSentence: { hanzi: '这件衣服多少钱？', pinyin: 'Zhè jiàn yīfu duōshao qián?', meaning: 'Bộ quần áo này bao nhiêu tiền?' }
  },
  mifan: {
    id: 'mifan',
    hanzi: '米饭',
    pinyin: 'mǐfàn',
    hanViet: 'Mễ phạn',
    meaning: 'Cơm',
    tonePattern: [3, 4],
    radicals: [{ char: '米', name: 'Mễ', meaning: 'Hạt gạo' }],
    memoryTip: '米 (gạo) + 饭 (cơm) = Cơm trắng.',
    exampleSentence: { hanzi: '我要一碗米饭。', pinyin: 'Wǒ yào yì wǎn mǐfàn.', meaning: 'Cho tôi một bát cơm.' }
  },
  cai: {
    id: 'cai',
    hanzi: '菜',
    pinyin: 'cài',
    hanViet: 'Thái',
    meaning: 'Món ăn / Rau',
    tonePattern: [4],
    radicals: [{ char: '艹', name: 'Thảo', meaning: 'Cây cỏ/Rau' }],
    memoryTip: 'Có bộ Thảo (艹) ở trên chỉ rau xanh và món ăn.',
    exampleSentence: { hanzi: '你喜欢吃什么菜？', pinyin: 'Nǐ xǐhuan chī shénme cài?', meaning: 'Bạn thích ăn món gì?' }
  },
  pingguo: {
    id: 'pingguo',
    hanzi: '苹果',
    pinyin: 'píngguǒ',
    hanViet: 'Bình quả',
    meaning: 'Quả táo',
    tonePattern: [2, 3],
    radicals: [{ char: '艹', name: 'Thảo', meaning: 'Thực vật' }],
    memoryTip: '苹 (cỏ bình) + 果 (quả) = Quả táo (cũng là tên hãng Apple!).',
    exampleSentence: { hanzi: '苹果很好吃。', pinyin: 'Píngguǒ hěn hǎochī.', meaning: 'Táo ăn rất ngon.' }
  },
  shui_water: {
    id: 'shui_water',
    hanzi: '水',
    pinyin: 'shuǐ',
    hanViet: 'Thủy',
    meaning: 'Nước',
    tonePattern: [3],
    radicals: [{ char: '水', name: 'Thủy', meaning: 'Dòng nước' }],
    memoryTip: 'Hình tượng dòng suối đang chảy. Âm Hán-Việt: Thủy.',
    exampleSentence: { hanzi: '请给我一杯水。', pinyin: 'Qǐng gěi wǒ yì bēi shuǐ.', meaning: 'Làm ơn cho tôi một cốc nước.' }
  },
  cha: {
    id: 'cha',
    hanzi: '茶',
    pinyin: 'chá',
    hanViet: 'Trà',
    meaning: 'Trà',
    tonePattern: [2],
    radicals: [{ char: '艹', name: 'Thảo', meaning: 'Lá cây' }],
    memoryTip: 'Người (人) hái lá cây (艹) dưới tán cây (木) -> 茶 (Trà).',
    exampleSentence: { hanzi: '请喝茶！', pinyin: 'Qǐng hē chá!', meaning: 'Mời uống trà!' }
  },
  mao: {
    id: 'mao',
    hanzi: '猫',
    pinyin: 'māo',
    hanViet: 'Miêu',
    meaning: 'Con mèo',
    tonePattern: [1],
    radicals: [{ char: '犭', name: 'Khuyển', meaning: 'Động vật' }],
    memoryTip: 'Đọc gần giống tiếng mèo kêu "meo" (māo).',
    exampleSentence: { hanzi: '这只小猫很可爱。', pinyin: 'Zhè zhī xiǎo māo hěn kěài.', meaning: 'Chú mèo nhỏ này rất đáng yêu.' }
  },
  gou: {
    id: 'gou',
    hanzi: '狗',
    pinyin: 'gǒu',
    hanViet: 'Cẩu',
    meaning: 'Con chó',
    tonePattern: [3],
    radicals: [{ char: '犭', name: 'Khuyển', meaning: 'Động vật' }],
    memoryTip: 'Cũng có bộ Khuyển (犭) chỉ loài thú.',
    exampleSentence: { hanzi: '他有一只大狗。', pinyin: 'Tā yǒu yì zhī dà gǒu.', meaning: 'Anh ấy có một chú chó lớn.' }
  },
  feiji: {
    id: 'feiji',
    hanzi: '飞机',
    pinyin: 'fēijī',
    hanViet: 'Phi cơ',
    meaning: 'Máy bay',
    tonePattern: [1, 1],
    radicals: [{ char: '木', name: 'Mộc', meaning: 'Máy móc' }],
    memoryTip: 'Âm Hán-Việt chính là "Phi cơ" (飞 = bay, 机 = máy).',
    exampleSentence: { hanzi: '我坐飞机去北京。', pinyin: 'Wǒ zuò fēijī qù Běijīng.', meaning: 'Tôi đi máy bay tới Bắc Kinh.' }
  },
  huoche: {
    id: 'huoche',
    hanzi: '火车',
    pinyin: 'huǒchē',
    hanViet: 'Hỏa xa',
    meaning: 'Tàu hỏa',
    tonePattern: [3, 1],
    radicals: [{ char: '火', name: 'Hỏa', meaning: 'Lửa' }],
    memoryTip: '火 (lửa/hỏa) + 车 (xe/xa) = Tàu hỏa.',
    exampleSentence: { hanzi: '火车站离这儿不远。', pinyin: 'Huǒchēzhàn lí zhèr bù yuǎn.', meaning: 'Ga tàu hỏa cách đây không xa.' }
  },

  // --- 5. Adjectives, Adverbs & Question Words (17) ---
  da: {
    id: 'da',
    hanzi: '大',
    pinyin: 'dà',
    hanViet: 'Đại',
    meaning: 'To, lớn',
    tonePattern: [4],
    radicals: [{ char: '大', name: 'Đại', meaning: 'To lớn' }],
    memoryTip: 'Hình người dang rộng hai tay hai chân: to lớn (Đại).',
    exampleSentence: { hanzi: '这个苹果很大。', pinyin: 'Zhège píngguǒ hěn dà.', meaning: 'Quả táo này rất to.' }
  },
  xiao: {
    id: 'xiao',
    hanzi: '小',
    pinyin: 'xiǎo',
    hanViet: 'Tiểu',
    meaning: 'Nhỏ, bé',
    tonePattern: [3],
    radicals: [{ char: '小', name: 'Tiểu', meaning: 'Nhỏ bé' }],
    memoryTip: 'Ngược nghĩa với 大 (lớn) là 小 (nhỏ).',
    exampleSentence: { hanzi: '小猫在椅子下面。', pinyin: 'Xiǎo māo zài yǐzi xiàmiàn.', meaning: 'Mèo con ở dưới gầm ghế.' }
  },
  duo: {
    id: 'duo',
    hanzi: '多',
    pinyin: 'duō',
    hanViet: 'Đa',
    meaning: 'Nhiều',
    tonePattern: [1],
    radicals: [{ char: '夕', name: 'Tịch', meaning: 'Chiều tối' }],
    memoryTip: 'Hai chữ Tịch (夕) chồng lên nhau = Nhiều (Đa).',
    exampleSentence: { hanzi: '这里人很多。', pinyin: 'Zhèlǐ rén hěn duō.', meaning: 'Ở đây đông người lắm.' }
  },
  shao: {
    id: 'shao',
    hanzi: '少',
    pinyin: 'shǎo',
    hanViet: 'Thiểu',
    meaning: 'Ít',
    tonePattern: [3],
    radicals: [{ char: '小', name: 'Tiểu', meaning: 'Nhỏ, ít' }],
    memoryTip: 'Từ 小 (nhỏ) thêm nét phẩy thành 少 (ít).',
    exampleSentence: { hanzi: '今天人很少。', pinyin: 'Jīntiān rén hěn shǎo.', meaning: 'Hôm nay ít người.' }
  },
  leng: {
    id: 'leng',
    hanzi: '冷',
    pinyin: 'lěng',
    hanViet: 'Lãnh',
    meaning: 'Lạnh',
    tonePattern: [3],
    radicals: [{ char: '冫', name: 'Băng', meaning: 'Nước đá' }],
    memoryTip: 'Có 2 chấm Băng (冫) bên trái biểu thị giá lạnh.',
    exampleSentence: { hanzi: '今天有点冷。', pinyin: 'Jīntiān yǒudiǎn lěng.', meaning: 'Hôm nay hơi lạnh.' }
  },
  gaoxing: {
    id: 'gaoxing',
    hanzi: '高兴',
    pinyin: 'gāoxìng',
    hanViet: 'Cao hứng',
    meaning: 'Vui vẻ, phấn khởi',
    tonePattern: [1, 4],
    radicals: [{ char: '高', name: 'Cao', meaning: 'Cao' }],
    memoryTip: 'Âm Hán-Việt "Cao hứng" = Vui vẻ.',
    exampleSentence: { hanzi: '认识你我很高兴！', pinyin: 'Rènshi nǐ wǒ hěn gāoxìng!', meaning: 'Quen bạn tôi rất vui!' }
  },
  piaoliang: {
    id: 'piaoliang',
    hanzi: '漂亮',
    pinyin: 'piàoliang',
    hanViet: 'Phiếu lượng',
    meaning: 'Xinh đẹp',
    tonePattern: [4, 0],
    radicals: [{ char: '氵', name: 'Thủy', meaning: 'Trong sáng' }],
    memoryTip: 'Dùng khen người, quần áo hoặc đồ vật đẹp.',
    exampleSentence: { hanzi: '你的衣服很漂亮！', pinyin: 'Nǐ de yīfu hěn piàoliang!', meaning: 'Áo của bạn đẹp quá!' }
  },
  hen: {
    id: 'hen',
    hanzi: '很',
    pinyin: 'hěn',
    hanViet: 'Ngận',
    meaning: 'Rất',
    tonePattern: [3],
    radicals: [{ char: '彳', name: 'Xích', meaning: 'Bước đi' }],
    memoryTip: 'Trong tiếng Trung, trước tính từ thường đệm 很: 很好 (tốt), 很忙 (bận).',
    exampleSentence: { hanzi: '汉语很有意思。', pinyin: 'Hànyǔ hěn yǒuyìsi.', meaning: 'Tiếng Trung rất thú vị.' }
  },
  tai: {
    id: 'tai',
    hanzi: '太',
    pinyin: 'tài',
    hanViet: 'Thái',
    meaning: 'Quá (mức)',
    tonePattern: [4],
    radicals: [{ char: '大', name: 'Đại', meaning: 'Lớn' }],
    memoryTip: 'Chữ 大 (lớn) thêm 1 chấm thành 太 (quá): 太好了 (tuyệt quá!).',
    exampleSentence: { hanzi: '太好了！', pinyin: 'Tài hǎo le!', meaning: 'Tuyệt vời quá!' }
  },
  dou: {
    id: 'dou',
    hanzi: '都',
    pinyin: 'dōu',
    hanViet: 'Đô',
    meaning: 'Đều, tất cả',
    tonePattern: [1],
    radicals: [{ char: '阝', name: 'Ấp', meaning: 'Đô thị' }],
    memoryTip: '我们都是越南人 = Chúng tôi đều là người Việt Nam.',
    exampleSentence: { hanzi: '我们都喜欢喝茶。', pinyin: 'Wǒmen dōu xǐhuan hē chá.', meaning: 'Chúng tôi đều thích uống trà.' }
  },
  he_and: {
    id: 'he_and',
    hanzi: '和',
    pinyin: 'hé',
    hanViet: 'Hòa',
    meaning: 'Và (nối 2 danh từ)',
    tonePattern: [2],
    radicals: [{ char: '口', name: 'Khẩu', meaning: 'Miệng' }],
    memoryTip: 'Chỉ dùng nối danh từ (Tôi và bạn: 我和你), không dùng nối 2 mệnh đề.',
    exampleSentence: { hanzi: '爸爸和妈妈都在家。', pinyin: 'Bàba hé māma dōu zài jiā.', meaning: 'Bố và mẹ đều ở nhà.' }
  },
  zhe: {
    id: 'zhe',
    hanzi: '这',
    pinyin: 'zhè',
    hanViet: 'Giá',
    meaning: 'Đây, này (ở gần)',
    tonePattern: [4],
    radicals: [{ char: '辶', name: 'Sước', meaning: 'Bước đi' }],
    memoryTip: '这是... (Đây là...), 这个 (Cái này).',
    exampleSentence: { hanzi: '这是我的电脑。', pinyin: 'Zhè shì wǒ de diànnǎo.', meaning: 'Đây là máy tính của tôi.' }
  },
  na: {
    id: 'na',
    hanzi: '那',
    pinyin: 'nà',
    hanViet: 'Na',
    meaning: 'Kia, đó (ở xa)',
    tonePattern: [4],
    radicals: [{ char: '阝', name: 'Ấp', meaning: 'Vùng đất' }],
    memoryTip: '这 (này - gần) ↔ 那 (kia - xa). Thêm bộ Khẩu 口 thành 哪 (nǎ = nào?).',
    exampleSentence: { hanzi: '那个人是谁？', pinyin: 'Nàge rén shì shéi?', meaning: 'Người kia là ai?' }
  },
  shenme: {
    id: 'shenme',
    hanzi: '什么',
    pinyin: 'shénme',
    hanViet: 'Thập ma',
    meaning: 'Cái gì?',
    tonePattern: [2, 0],
    radicals: [{ char: '亻', name: 'Nhân đứng', meaning: 'Người' }],
    memoryTip: 'Từ hỏi phổ biến nhất: 叫什么名字？(Tên gì?), 吃什么？(Ăn gì?).',
    exampleSentence: { hanzi: '这是什么？', pinyin: 'Zhè shì shénme?', meaning: 'Đây là cái gì?' }
  },
  zenme: {
    id: 'zenme',
    hanzi: '怎么',
    pinyin: 'zěnme',
    hanViet: 'Chẩm ma',
    meaning: 'Làm sao / Như thế nào?',
    tonePattern: [3, 0],
    radicals: [{ char: '心', name: 'Tâm', meaning: 'Tâm trí' }],
    memoryTip: '怎么去？(Đi bằng cách nào?), 怎么写？(Viết thế nào?).',
    exampleSentence: { hanzi: '这个字怎么读？', pinyin: 'Zhège zì zěnme dú?', meaning: 'Chữ này đọc thế nào?' }
  },
  zenmeyang: {
    id: 'zenmeyang',
    hanzi: '怎么样',
    pinyin: 'zěnmeyàng',
    hanViet: 'Chẩm ma dạng',
    meaning: 'Thế nào / Ra sao?',
    tonePattern: [3, 0, 4],
    radicals: [{ char: '木', name: 'Mộc', meaning: 'Kiểu mẫu' }],
    memoryTip: 'Đặt ở cuối câu để hỏi ý kiến hoặc tình hình: 今天天气怎么样？',
    exampleSentence: { hanzi: '去喝奶茶，怎么样？', pinyin: 'Qù hē nǎichá, zěnmeyàng?', meaning: 'Đi uống trà sữa nhé, thấy sao?' }
  },
  wei: {
    id: 'wei',
    hanzi: '喂',
    pinyin: 'wèi',
    hanViet: 'Úy',
    meaning: 'Alo! (nghe điện thoại)',
    tonePattern: [4],
    radicals: [{ char: '口', name: 'Khẩu', meaning: 'Miệng' }],
    memoryTip: 'Mở đầu mọi cuộc gọi điện thoại bằng 喂 (Wèi / Wéi)!',
    exampleSentence: { hanzi: '喂，请问李先生在吗？', pinyin: 'Wèi, qǐngwèn Lǐ xiānsheng zài ma?', meaning: 'Alo, xin hỏi ông Lý có ở đó không ạ?' }
  }
};

export const HSK1_EXTRA_LESSONS: Lesson[] = [
  {
    id: 'lesson-16',
    stageId: 5,
    order: 16,
    title: 'Đại từ & Gia đình thân yêu',
    subtitle: 'Xưng hô bố mẹ, con cái và bạn bè',
    durationMinutes: 5,
    xpReward: 75,
    icon: '👨‍👩‍👧‍👦',
    situationTitle: 'Xem ảnh gia đình',
    situationContext: 'Bạn giới thiệu ảnh gia đình và người bạn thân của mình cho đồng nghiệp xem.',
    dialogue: [
      { speaker: 'A', speakerName: 'An', hanzi: '这是我爸爸和妈妈。', pinyin: 'Zhè shì wǒ bàba hé māma.', meaning: 'Đây là bố và mẹ của mình.' },
      { speaker: 'B', speakerName: 'Tiểu Lan', hanzi: '她是谁？你女儿吗？', pinyin: 'Tā shì shéi? Nǐ nǚér ma?', meaning: 'Cô bé là ai thế? Con gái bạn à?' }
    ],
    vocabIds: ['ni', 'ta_he', 'ta_she', 'women', 'shui', 'baba', 'mama', 'erzi', 'nver', 'pengyou'],
    writeTargetHanzi: ['爸', '妈'],
    quizzes: [
      {
        id: 'q16-1',
        type: 'listen_choose',
        prompt: 'Nghe và chọn nghĩa đúng:',
        audioText: '朋友',
        options: ['Bố mẹ', 'Bạn bè', 'Con trai', 'Giáo viên'],
        correctAnswer: 'Bạn bè',
        explanation: '朋友 (péngyou) = Bạn bè (Bằng hữu).'
      },
      {
        id: 'q16-2',
        type: 'meaning_choose',
        prompt: 'Chữ đại từ nào dùng để chỉ "Cô ấy" (nữ giới)?',
        options: ['她 (có bộ Nữ 女)', '他 (có bộ Nhân 亻)', '我', '谁'],
        correctAnswer: '她 (có bộ Nữ 女)',
        explanation: '她 có bộ Nữ (女) bên trái dùng cho nữ giới.'
      },
      {
        id: 'q16-3',
        type: 'sentence_build',
        prompt: 'Ghép câu: "Chúng tôi là bạn bè"',
        tiles: ['朋友', '我们', '是'],
        correctAnswer: '我们 是 朋友',
        explanation: '我们 (Chúng tôi) + 是 (là) + 朋友 (bạn bè).'
      }
    ]
  },
  {
    id: 'lesson-17',
    stageId: 5,
    order: 17,
    title: 'Thầy cô, Bác sĩ & Xưng hô',
    subtitle: 'Giới thiệu nghề nghiệp và gọi tên lịch sự',
    durationMinutes: 5,
    xpReward: 75,
    icon: '👩‍🏫',
    situationTitle: 'Gặp gỡ ở trường học',
    situationContext: 'Bạn gặp thầy giáo, bạn học và giới thiệu anh trai làm bác sĩ.',
    dialogue: [
      { speaker: 'A', speakerName: 'An', hanzi: '王老师好，我是您的学生。', pinyin: 'Wáng lǎoshī hǎo, wǒ shì nín de xuésheng.', meaning: 'Chào thầy Vương, em là học sinh của thầy.' },
      { speaker: 'B', speakerName: 'Thầy Vương', hanzi: '你好！张小姐是医生吗？', pinyin: 'Nǐ hǎo! Zhāng xiǎojiě shì yīshēng ma?', meaning: 'Chào em! Cô Trương là bác sĩ phải không?' }
    ],
    vocabIds: ['laoshi', 'xuesheng', 'tongxue', 'yisheng', 'xiansheng', 'xiaojie', 'shi', 'renshi', 'gaoxing'],
    writeTargetHanzi: ['师', '生'],
    quizzes: [
      {
        id: 'q17-1',
        type: 'listen_choose',
        prompt: 'Nghe và chọn nghề nghiệp đúng:',
        audioText: '医生',
        options: ['Giáo viên', 'Học sinh', 'Bác sĩ', 'Bạn học'],
        correctAnswer: 'Bác sĩ',
        explanation: '医生 (yīshēng) = Bác sĩ (Y sinh).'
      },
      {
        id: 'q17-2',
        type: 'meaning_choose',
        prompt: 'Chữ 同学 (tóngxué) nghĩa là gì?',
        options: ['Bạn học cùng lớp', 'Thầy giáo', 'Ông chủ', 'Cô gái'],
        correctAnswer: 'Bạn học cùng lớp',
        explanation: '同 (cùng) + 学 (học) = Bạn học.'
      },
      {
        id: 'q17-3',
        type: 'sentence_build',
        prompt: 'Ghép câu: "Rất vui được quen bạn"',
        tiles: ['认识', '高兴', '你', '很'],
        correctAnswer: '认识 你 很 高兴',
        explanation: '认识你很高兴 (Rất vui được làm quen với bạn).'
      }
    ]
  },
  {
    id: 'lesson-18',
    stageId: 5,
    order: 18,
    title: 'Số đếm 0–10 & Lịch ngày tháng',
    subtitle: 'Nói năm, tháng, ngày và thứ trong tuần',
    durationMinutes: 5,
    xpReward: 80,
    icon: '📅',
    situationTitle: 'Hẹn lịch trong tuần',
    situationContext: 'Bạn và bạn bè thống nhất ngày tháng và thứ trong tuần cho buổi gặp mặt.',
    dialogue: [
      { speaker: 'A', speakerName: 'Minh', hanzi: '今天星期几？', pinyin: 'Jīntiān xīngqī jǐ?', meaning: 'Hôm nay thứ mấy?' },
      { speaker: 'B', speakerName: 'An', hanzi: '今天五月十日，星期五。', pinyin: 'Jīntiān wǔ yuè shí rì, xīngqī wǔ.', meaning: 'Hôm nay ngày 10 tháng 5, thứ Sáu.' }
    ],
    vocabIds: ['si_wu_liu', 'qi_ba_jiu_shi', 'ling', 'nian', 'yue', 'ri', 'xingqi', 'zuotian'],
    writeTargetHanzi: ['年', '月'],
    quizzes: [
      {
        id: 'q18-1',
        type: 'listen_choose',
        prompt: 'Nghe và chọn nghĩa đúng:',
        audioText: '星期',
        options: ['Tháng', 'Năm', 'Tuần / Thứ', 'Hôm qua'],
        correctAnswer: 'Tuần / Thứ',
        explanation: '星期 (xīngqī) dùng để nói các thứ trong tuần.'
      },
      {
        id: 'q18-2',
        type: 'meaning_choose',
        prompt: 'Trong tiếng Trung, "Tháng 5" nói là:',
        options: ['五月 (wǔ yuè)', '五日 (wǔ rì)', '五年 (wǔ nián)', '星期五 (xīngqī wǔ)'],
        correctAnswer: '五月 (wǔ yuè)',
        explanation: 'Số đếm + 月 (yuè) = Tháng.'
      },
      {
        id: 'q18-3',
        type: 'sentence_build',
        prompt: 'Ghép câu: "Hôm qua trời mưa"',
        tiles: ['下雨', '昨天'],
        correctAnswer: '昨天 下雨',
        explanation: '昨天 (Hôm qua) + 下雨 (trời mưa).'
      }
    ]
  },
  {
    id: 'lesson-19',
    stageId: 5,
    order: 19,
    title: 'Buổi trong ngày & Hỏi khi nào',
    subtitle: 'Phân biệt sáng, trưa, chiều và hỏi thời điểm',
    durationMinutes: 4,
    xpReward: 80,
    icon: '🌤️',
    situationTitle: 'Sắp xếp lịch hẹn trong ngày',
    situationContext: 'Bạn hỏi lịch làm việc buổi sáng, trưa, chiều và hẹn đợi 5 phút.',
    dialogue: [
      { speaker: 'A', speakerName: 'An', hanzi: '你什么时候来？', pinyin: 'Nǐ shénme shíhou lái?', meaning: 'Khi nào bạn tới?' },
      { speaker: 'B', speakerName: 'Minh', hanzi: '我现在来，请等五分钟！', pinyin: 'Wǒ xiànzài lái, qǐng děng wǔ fēnzhōng!', meaning: 'Mình tới ngay bây giờ, đợi 5 phút nhé!' }
    ],
    vocabIds: ['xianzai', 'shangwu', 'zhongwu', 'xiawu', 'fenzhong', 'shihou', 'lai', 'hui', 'zai'],
    writeTargetHanzi: ['午', '回'],
    quizzes: [
      {
        id: 'q19-1',
        type: 'listen_choose',
        prompt: 'Nghe và chọn buổi đúng:',
        audioText: '下午',
        options: ['Buổi sáng', 'Buổi trưa', 'Buổi chiều', 'Bây giờ'],
        correctAnswer: 'Buổi chiều',
        explanation: '下午 (xiàwǔ) = Buổi chiều (Hạ ngọ).'
      },
      {
        id: 'q19-2',
        type: 'meaning_choose',
        prompt: 'Cụm từ "什么时候" dùng để hỏi gì?',
        options: ['Khi nào / Bao giờ?', 'Bao nhiêu tiền?', 'Ở đâu?', 'Ai vậy?'],
        correctAnswer: 'Khi nào / Bao giờ?',
        explanation: '什么 (gì) + 时候 (lúc) = Lúc nào / Khi nào.'
      },
      {
        id: 'q19-3',
        type: 'sentence_build',
        prompt: 'Ghép câu: "Bây giờ tôi về nhà"',
        tiles: ['家', '我', '回', '现在'],
        correctAnswer: '现在 我 回 家',
        explanation: '现在 (Bây giờ) + 我回家 (tôi về nhà).'
      }
    ]
  },
  {
    id: 'lesson-20',
    stageId: 5,
    order: 20,
    title: 'Động từ giao tiếp hằng ngày',
    subtitle: 'Nghe, nói, đọc, viết, làm và ngủ',
    durationMinutes: 5,
    xpReward: 85,
    icon: '🗣️',
    situationTitle: 'Trong lớp học & ở nhà',
    situationContext: 'Thực hành các động từ thông dụng nhất: nghe, nói, đọc, viết, làm việc và học tập.',
    dialogue: [
      { speaker: 'A', speakerName: 'Cô giáo', hanzi: '请听我说，跟我读。', pinyin: 'Qǐng tīng wǒ shuō, gēn wǒ dú.', meaning: 'Xin nghe cô nói và đọc theo cô.' },
      { speaker: 'B', speakerName: 'Học sinh', hanzi: '老师，我会写这个字了！', pinyin: 'Lǎoshī, wǒ huì xiě zhège zì le!', meaning: 'Cô ơi, em biết viết chữ này rồi!' }
    ],
    vocabIds: ['kan', 'ting', 'shuo', 'du', 'xie', 'zuo_do', 'zuo_sit', 'zhu', 'kai', 'shui_sleep', 'gongzuo', 'xuexi'],
    writeTargetHanzi: ['听', '写'],
    quizzes: [
      {
        id: 'q20-1',
        type: 'listen_choose',
        prompt: 'Nghe và chọn hành động đúng:',
        audioText: '睡觉',
        options: ['Đọc sách', 'Nghe nhạc', 'Ngủ', 'Mở cửa'],
        correctAnswer: 'Ngủ',
        explanation: '睡觉 (shuìjiào) = Ngủ.'
      },
      {
        id: 'q20-2',
        type: 'meaning_choose',
        prompt: 'Chữ 坐 (ngồi) có cấu trúc gợi nhớ thế nào?',
        options: ['Hai người (人) ngồi trên đất (土)', 'Bàn tay che trên mắt', 'Người tựa gốc cây', 'Mặt trời và mặt trăng'],
        correctAnswer: 'Hai người (人) ngồi trên đất (土)',
        explanation: '人 + 人 trên 土 -> 坐 (Tọa = ngồi).'
      },
      {
        id: 'q20-3',
        type: 'sentence_build',
        prompt: 'Ghép câu: "Tôi thích học tập"',
        tiles: ['学习', '我', '喜欢'],
        correctAnswer: '我 喜欢 学习',
        explanation: '我 (Tôi) + 喜欢 (thích) + 学习 (học tập).'
      }
    ]
  },
  {
    id: 'lesson-21',
    stageId: 6,
    order: 21,
    title: 'Sở thích, Khả năng & Phủ định',
    subtitle: 'Dùng 有/没, 会, 能 và bày tỏ tình cảm',
    durationMinutes: 5,
    xpReward: 85,
    icon: '❤️',
    situationTitle: 'Tâm sự sở thích',
    situationContext: 'Bạn chia sẻ điều mình thích, biết làm gì và mời bạn bè ngồi chơi.',
    dialogue: [
      { speaker: 'A', speakerName: 'An', hanzi: '请坐！你会说汉语吗？', pinyin: 'Qǐng zuò! Nǐ huì shuō Hànyǔ ma?', meaning: 'Mời ngồi! Bạn biết nói tiếng Trung không?' },
      { speaker: 'B', speakerName: 'Lan', hanzi: '我会说一点，我很喜欢看电影。', pinyin: 'Wǒ huì shuō yìdiǎn, wǒ hěn xǐhuan kàn diànyǐng.', meaning: 'Mình biết nói chút ít, mình thích xem phim lắm.' }
    ],
    vocabIds: ['you', 'mei', 'mai_buy', 'he', 'chi', 'ai', 'xihuan', 'xiang', 'huida', 'neng', 'qing'],
    writeTargetHanzi: ['爱', '请'],
    quizzes: [
      {
        id: 'q21-1',
        type: 'listen_choose',
        prompt: 'Nghe và chọn nghĩa đúng:',
        audioText: '喜欢',
        options: ['Yêu', 'Thích', 'Không có', 'Biết'],
        correctAnswer: 'Thích',
        explanation: '喜欢 (xǐhuan) = Thích.'
      },
      {
        id: 'q21-2',
        type: 'meaning_choose',
        prompt: 'Để nói "Không có", phải dùng cặp từ nào?',
        options: ['没有 (méiyǒu)', '不有 (bùyǒu)', '没是 (méishì)', '不能 (bùnéng)'],
        correctAnswer: '没有 (méiyǒu)',
        explanation: 'Phủ định của 有 luôn là 没有!'
      },
      {
        id: 'q21-3',
        type: 'sentence_build',
        prompt: 'Ghép câu: "Tôi muốn uống trà"',
        tiles: ['茶', '喝', '想', '我'],
        correctAnswer: '我 想 喝 茶',
        explanation: '我 (Tôi) + 想 (muốn) + 喝 (uống) + 茶 (trà).'
      }
    ]
  },
  {
    id: 'lesson-22',
    stageId: 6,
    order: 22,
    title: 'Nhà cửa & Địa điểm quen thuộc',
    subtitle: 'Nhà, trường học, bệnh viện, cửa hàng & Bắc Kinh',
    durationMinutes: 5,
    xpReward: 90,
    icon: '🏙️',
    situationTitle: 'Giới thiệu nơi chốn',
    situationContext: 'Nói về gia đình, trường học, bệnh viện, nhà hàng và đất nước Trung Quốc.',
    dialogue: [
      { speaker: 'A', speakerName: 'An', hanzi: '你在哪里工作？', pinyin: 'Nǐ zài nǎlǐ gōngzuò?', meaning: 'Bạn làm việc ở đâu?' },
      { speaker: 'B', speakerName: 'Minh', hanzi: '我在北京的一家商店工作。', pinyin: 'Wǒ zài Běijīng de yì jiā shāngdiàn gōngzuò.', meaning: 'Mình làm việc ở một cửa hàng tại Bắc Kinh.' }
    ],
    vocabIds: ['jia', 'xuexiao', 'yiyuan', 'fandian', 'shangdian', 'beijing', 'zhongguo'],
    writeTargetHanzi: ['家', '国'],
    quizzes: [
      {
        id: 'q22-1',
        type: 'listen_choose',
        prompt: 'Nghe và chọn địa điểm đúng:',
        audioText: '医院',
        options: ['Trường học', 'Bệnh viện', 'Nhà hàng', 'Cửa hàng'],
        correctAnswer: 'Bệnh viện',
        explanation: '医院 (yīyuàn) = Bệnh viện (Y viện).'
      },
      {
        id: 'q22-2',
        type: 'meaning_choose',
        prompt: 'Từ 饭店 (fàndiàn) nghĩa là gì?',
        options: ['Nhà hàng / Quán ăn', 'Trường học', 'Bệnh viện', 'Bắc Kinh'],
        correctAnswer: 'Nhà hàng / Quán ăn',
        explanation: '饭 (cơm) + 店 (tiệm) = Nhà hàng.'
      },
      {
        id: 'q22-3',
        type: 'sentence_build',
        prompt: 'Ghép câu: "Tôi ở nhà"',
        tiles: ['家', '在', '我'],
        correctAnswer: '我 在 家',
        explanation: '我 (Tôi) + 在 (ở) + 家 (nhà).'
      }
    ]
  },
  {
    id: 'lesson-23',
    stageId: 6,
    order: 23,
    title: 'Đồ dùng, Sách vở & Công nghệ',
    subtitle: 'Bàn ghế, cốc, sách, máy tính, tivi & phim ảnh',
    durationMinutes: 5,
    xpReward: 90,
    icon: '💻',
    situationTitle: 'Trong phòng làm việc',
    situationContext: 'Gọi tên các đồ vật quen thuộc trên bàn làm việc và giải trí ở nhà.',
    dialogue: [
      { speaker: 'A', speakerName: 'An', hanzi: '我的电脑在桌子上。', pinyin: 'Wǒ de diànnǎo zài zhuōzi shàng.', meaning: 'Máy tính của mình ở trên bàn.' },
      { speaker: 'B', speakerName: 'Lan', hanzi: '这个杯子很漂亮！', pinyin: 'Zhège bēizi hěn piàoliang!', meaning: 'Chiếc cốc này đẹp quá!' }
    ],
    vocabIds: ['dongxi', 'shu', 'diannao', 'dianshi', 'dianying', 'zhuozi', 'yizi', 'beizi', 'yifu'],
    writeTargetHanzi: ['书', '电'],
    quizzes: [
      {
        id: 'q23-1',
        type: 'listen_choose',
        prompt: 'Nghe và chọn đồ vật đúng:',
        audioText: '电脑',
        options: ['Ti vi', 'Máy tính', 'Cái bàn', 'Quyển sách'],
        correctAnswer: 'Máy tính',
        explanation: '电脑 (diànnǎo = Điện não) là Máy tính.'
      },
      {
        id: 'q23-2',
        type: 'meaning_choose',
        prompt: 'Từ 东西 (dōngxi) trong giao tiếp hằng ngày nghĩa là:',
        options: ['Đồ đạc / Thứ đồ', 'Quần áo', 'Phim ảnh', 'Cái ghế'],
        correctAnswer: 'Đồ đạc / Thứ đồ',
        explanation: '买东西 = Đi mua đồ.'
      },
      {
        id: 'q23-3',
        type: 'sentence_build',
        prompt: 'Ghép câu: "Tôi mua quần áo"',
        tiles: ['衣服', '买', '我'],
        correctAnswer: '我 买 衣服',
        explanation: '我 (Tôi) + 买 (mua) + 衣服 (quần áo).'
      }
    ]
  },
  {
    id: 'lesson-24',
    stageId: 6,
    order: 24,
    title: 'Ẩm thực, Thú cưng & Di chuyển',
    subtitle: 'Cơm, rau, táo, nước, trà, mèo, chó & máy bay/tàu hỏa',
    durationMinutes: 5,
    xpReward: 95,
    icon: '🍎',
    situationTitle: 'Cuối tuần thư giãn',
    situationContext: 'Chuẩn bị bữa cơm gia đình, chơi cùng thú cưng và chọn phương tiện đi xa.',
    dialogue: [
      { speaker: 'A', speakerName: 'An', hanzi: '我吃米饭，喝一杯茶。', pinyin: 'Wǒ chī mǐfàn, hē yì bēi chá.', meaning: 'Mình ăn cơm và uống một tách trà.' },
      { speaker: 'B', speakerName: 'Minh', hanzi: '你坐飞机还是火车去？', pinyin: 'Nǐ zuò fēijī háishi huǒchē qù?', meaning: 'Bạn đi bằng máy bay hay tàu hỏa?' }
    ],
    vocabIds: ['mifan', 'cai', 'pingguo', 'shui_water', 'cha', 'mao', 'gou', 'feiji', 'huoche'],
    writeTargetHanzi: ['米', '水'],
    quizzes: [
      {
        id: 'q24-1',
        type: 'listen_choose',
        prompt: 'Nghe và chọn phương tiện đúng:',
        audioText: '飞机',
        options: ['Tàu hỏa', 'Máy bay', 'Xe taxi', 'Con mèo'],
        correctAnswer: 'Máy bay',
        explanation: '飞机 (fēijī = Phi cơ) là Máy bay.'
      },
      {
        id: 'q24-2',
        type: 'meaning_choose',
        prompt: 'Hai con vật nào có chung bộ Khuyển (犭)?',
        options: ['猫 (mèo) và 狗 (chó)', '米 (gạo) và 茶 (trà)', '水 (nước) và 火 (lửa)', '书 (sách) và 桌 (bàn)'],
        correctAnswer: '猫 (mèo) và 狗 (chó)',
        explanation: 'Cả 猫 và 狗 đều có bộ Khuyển (犭) bên trái.'
      },
      {
        id: 'q24-3',
        type: 'sentence_build',
        prompt: 'Ghép câu: "Tôi uống nước"',
        tiles: ['水', '我', '喝'],
        correctAnswer: '我 喝 水',
        explanation: '我 (Tôi) + 喝 (uống) + 水 (nước).'
      }
    ]
  },
  {
    id: 'lesson-25',
    stageId: 6,
    order: 25,
    title: 'Tổng kết HSK 1 — Mô tả & Hỏi đáp',
    subtitle: 'To/nhỏ, nhiều/ít, lạnh, đẹp, và từ để hỏi',
    durationMinutes: 5,
    xpReward: 100,
    icon: '🏆',
    situationTitle: 'Gọi điện rủ bạn đi chơi',
    situationContext: 'Tổng hợp toàn bộ từ vựng HSK 1 qua cuộc gọi điện thoại tự nhiên.',
    dialogue: [
      { speaker: 'A', speakerName: 'An', hanzi: '喂，今天天气怎么样？', pinyin: 'Wèi, jīntiān tiānqì zěnmeyàng?', meaning: 'Alo, hôm nay thời tiết thế nào?' },
      { speaker: 'B', speakerName: 'Lan', hanzi: '有点冷，但是太好了，我们都去吧！', pinyin: 'Yǒudiǎn lěng, dànshì tài hǎo le, wǒmen dōu qù ba!', meaning: 'Hơi lạnh chút nhưng tuyệt lắm, tụi mình đều đi nhé!' }
    ],
    vocabIds: ['da', 'xiao', 'duo', 'shao', 'leng', 'piaoliang', 'hen', 'tai', 'dou', 'he_and', 'zhe', 'na', 'shenme', 'zenme', 'zenmeyang', 'wei'],
    writeTargetHanzi: ['大', '小'],
    quizzes: [
      {
        id: 'q25-1',
        type: 'listen_choose',
        prompt: 'Nghe và chọn nghĩa đúng:',
        audioText: '漂亮',
        options: ['Lạnh', 'Xinh đẹp', 'Nhiều', 'Alo'],
        correctAnswer: 'Xinh đẹp',
        explanation: '漂亮 (piàoliang) = Xinh đẹp.'
      },
      {
        id: 'q25-2',
        type: 'meaning_choose',
        prompt: 'Khi bắt máy nghe điện thoại, người Trung Quốc nói:',
        options: ['喂 (wèi)', '那 (nà)', '都 (dōu)', '太 (tài)'],
        correctAnswer: '喂 (wèi)',
        explanation: '喂 (wèi) = Alo!'
      },
      {
        id: 'q25-3',
        type: 'sentence_build',
        prompt: 'Ghép câu: "Đây là cái gì?"',
        tiles: ['什么', '这', '是'],
        correctAnswer: '这 是 什么',
        explanation: '这 (Đây) + 是 (là) + 什么 (cái gì?).'
      }
    ]
  }
];
