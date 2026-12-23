export interface GrammarNote {
  title: string;
  formula: string;
  explanation: string;
  examples: {
    hanzi: string;
    pinyin: string;
    meaning: string;
  }[];
}

export const LESSON_GRAMMAR: Record<string, GrammarNote> = {
  'lesson-1': {
    title: 'Biến điệu thanh 3 (你 + 好)',
    formula: 'Thanh 3 + Thanh 3 → Thanh 2 + Thanh 3',
    explanation:
      'Khi hai chữ mang thanh 3 đi liền nhau, chữ đầu tiên tự động đọc nhẹ thành thanh 2 (dấu sắc) để phát âm mượt hơn.',
    examples: [
      { hanzi: '你好', pinyin: 'nǐ hǎo → đọc "ní hǎo"', meaning: 'Xin chào' },
      { hanzi: '很好', pinyin: 'hěn hǎo → đọc "hén hǎo"', meaning: 'Rất tốt' }
    ]
  },
  'lesson-2': {
    title: 'Giới thiệu tên & quốc tịch',
    formula: '我叫 + [Tên]  |  我是 + [Quốc gia] + 人',
    explanation:
      'Dùng 叫 (jiào) để nói tên riêng và 是 (shì) để khẳng định quốc tịch hoặc nghề nghiệp.',
    examples: [
      { hanzi: '我叫安。', pinyin: 'Wǒ jiào Ān.', meaning: 'Tôi tên là An.' },
      { hanzi: '我是越南人。', pinyin: 'Wǒ shì Yuènán rén.', meaning: 'Tôi là người Việt Nam.' }
    ]
  },
  'lesson-3': {
    title: 'Hỏi giá & Báo giá tiền',
    formula: '[Đồ vật] + 多少钱？  →  [Số đếm] + 块',
    explanation:
      'Trong văn nói hằng ngày, dùng 块 (kuài) thay cho 元 (yuán) sau con số để báo giá.',
    examples: [
      { hanzi: '这个多少钱？', pinyin: 'Zhège duōshao qián?', meaning: 'Cái này bao nhiêu tiền?' },
      { hanzi: '三块。', pinyin: 'Sān kuài.', meaning: 'Ba tệ.' }
    ]
  },
  'lesson-4': {
    title: 'Gọi món & Yêu cầu khẩu vị',
    formula: '我要 + [Số lượng] + [Tên món] + [少糖/少冰]',
    explanation:
      'Cấu trúc đặt đồ uống/đồ ăn cực gọn: nêu món trước, thêm yêu cầu ít đường/ít đá ở cuối câu.',
    examples: [
      { hanzi: '我要一杯奶茶，少糖。', pinyin: 'Wǒ yào yì bēi nǎichá, shǎo táng.', meaning: 'Cho tôi 1 ly trà sữa ít đường.' },
      { hanzi: '我要咖啡，少冰。', pinyin: 'Wǒ yào kāfēi, shǎo bīng.', meaning: 'Cho tôi cà phê ít đá.' }
    ]
  },
  'lesson-5': {
    title: 'Xin menu, khen món & tính tiền',
    formula: '请给我 + [Danh từ]  |  这个很 + [好吃/好喝]',
    explanation:
      'Thêm 请 (qǐng - làm ơn) đầu câu để tăng sự lịch sự khi nhờ nhân viên phục vụ.',
    examples: [
      { hanzi: '请给我菜单。', pinyin: 'Qǐng gěi wǒ càidān.', meaning: 'Làm ơn cho tôi xem thực đơn.' },
      { hanzi: '服务员，买单！', pinyin: 'Fúwùyuán, mǎidān!', meaning: 'Phục vụ ơi, tính tiền!' }
    ]
  },
  'lesson-6': {
    title: 'Hỏi vị trí & Chỉ phương hướng',
    formula: '[Địa điểm] + 在 + [左边 / 右边 / 哪里]？',
    explanation:
      'Động từ 在 (zài - ở tại) đứng ngay sau địa điểm hoặc người được hỏi.',
    examples: [
      { hanzi: '洗手间在哪里？', pinyin: 'Xǐshǒujiān zài nǎlǐ?', meaning: 'Nhà vệ sinh ở đâu ạ?' },
      { hanzi: '在左边。', pinyin: 'Zài zuǒbiān.', meaning: 'Ở bên trái.' }
    ]
  },
  'lesson-7': {
    title: 'Cấu trúc cảm thán & Mặc cả',
    formula: '太 + [Tính từ] + 了！  |  [Đề xuất] + 可以吗？',
    explanation:
      'Cặp 太...了 (quá... rồi) nhấn mạnh mức độ; thêm 可以吗 cuối câu để thương lượng nhẹ nhàng.',
    examples: [
      { hanzi: '太贵了！', pinyin: 'Tài guì le!', meaning: 'Đắt quá rồi!' },
      { hanzi: '便宜一点，可以吗？', pinyin: 'Piányi yìdiǎn, kěyǐ ma?', meaning: 'Rẻ chút có được không?' }
    ]
  },
  'lesson-8': {
    title: 'Hỏi giờ & Hẹn ngày gặp',
    formula: '[Thời gian] + 几点 + [Hành động]？',
    explanation:
      'Trong tiếng Trung, từ chỉ thời gian (今天, 明天) luôn đặt trước động từ hoặc đầu câu.',
    examples: [
      { hanzi: '今天几点见面？', pinyin: 'Jīntiān jǐ diǎn jiànmiàn?', meaning: 'Hôm nay mấy giờ gặp?' },
      { hanzi: '明天见！', pinyin: 'Míngtiān jiàn!', meaning: 'Ngày mai gặp nhé!' }
    ]
  },
  'lesson-9': {
    title: 'Diễn tả trạng thái thay đổi với 了',
    formula: '[Hiện tượng / Trạng thái] + 了',
    explanation:
      'Trợ từ 了 (le) cuối câu báo hiệu sự việc mới xảy ra (như trời bắt đầu mưa).',
    examples: [
      { hanzi: '今天下雨了。', pinyin: 'Jīntiān xià yǔ le.', meaning: 'Hôm nay trời mưa rồi.' },
      { hanzi: '外面很热。', pinyin: 'Wàimiàn hěn rè.', meaning: 'Bên ngoài rất nóng.' }
    ]
  },
  'lesson-10': {
    title: 'Hỏi thăm sức khỏe & Đề nghị với 吧',
    formula: '[Chủ ngữ] + 要 + [Hành động] + 了  |  [Câu] + 吧',
    explanation:
      'Đặt 吧 (ba) cuối câu tạo sắc thái rủ rê, khuyên nhủ nhẹ nhàng ("nhé / đi").',
    examples: [
      { hanzi: '我要休息了。', pinyin: 'Wǒ yào xiūxi le.', meaning: 'Tôi đi nghỉ đây.' },
      { hanzi: '你早点休息吧！', pinyin: 'Nǐ zǎodiǎn xiūxi ba!', meaning: 'Bạn nghỉ ngơi sớm đi nhé!' }
    ]
  },
  'lesson-11': {
    title: 'Câu lựa chọn với 还是 (hay là)',
    formula: '用 + [A] + 还是 + [B]？',
    explanation:
      'Dùng 还是 (háishi) trong câu hỏi lựa chọn giữa hai phương án A hoặc B.',
    examples: [
      { hanzi: '用微信还是支付宝？', pinyin: 'Yòng Wēixìn háishi Zhīfùbǎo?', meaning: 'Dùng WeChat hay Alipay?' },
      { hanzi: '我有现金。', pinyin: 'Wǒ yǒu xiànjīn.', meaning: 'Tôi có tiền mặt.' }
    ]
  },
  'lesson-12': {
    title: 'Báo trạng thái đã hoàn thành',
    formula: '[Chủ ngữ / Vật] + 到了',
    explanation:
      'Động từ 到 (đến) kết hợp với 了 diễn tả đã tới nơi hoặc hàng đã được giao tới.',
    examples: [
      { hanzi: '你的快递到了！', pinyin: 'Nǐ de kuàidì dào le!', meaning: 'Hàng ship của bạn tới rồi!' },
      { hanzi: '我已经到了。', pinyin: 'Wǒ yǐjīng dào le.', meaning: 'Tôi đã tới nơi rồi.' }
    ]
  },
  'lesson-13': {
    title: 'Câu hỏi Có/Không với 吗',
    formula: '[Câu khẳng định] + 吗？',
    explanation:
      'Chỉ cần thêm trợ từ 吗 (ma) vào cuối bất kỳ câu trần thuật nào là thành câu hỏi Có/Không.',
    examples: [
      { hanzi: '要袋子吗？', pinyin: 'Yào dàizi ma?', meaning: 'Có lấy túi không ạ?' },
      { hanzi: '附近有超市吗？', pinyin: 'Fùjìn yǒu chāoshì ma?', meaning: 'Gần đây có siêu thị không?' }
    ]
  },
  'lesson-14': {
    title: 'Sở hữu với 的 (của)',
    formula: '[Chủ sở hữu] + 的 + [Danh từ]',
    explanation:
      'Trợ từ 的 (de) nối người/vật sở hữu với danh từ phía sau, dịch là "của".',
    examples: [
      { hanzi: '这是我的房间。', pinyin: 'Zhè shì wǒ de fángjiān.', meaning: 'Đây là phòng của tôi.' },
      { hanzi: '酒店的Wifi密码', pinyin: 'Jiǔdiàn de Wifi mìmǎ', meaning: 'Mật khẩu Wifi của khách sạn' }
    ]
  },
  'lesson-15': {
    title: 'Nhờ vả & Chỉ đường đi',
    formula: '我去 + [Địa điểm]  |  请 + [Động từ] + 一点',
    explanation:
      'Thêm 一点 (yìdiǎn - một chút) sau tính từ giúp lời nhờ vả nghe mềm mại, lịch sự hơn.',
    examples: [
      { hanzi: '我去机场。', pinyin: 'Wǒ qù jīchǎng.', meaning: 'Tôi đi sân bay.' },
      { hanzi: '请快一点！', pinyin: 'Qǐng kuài yìdiǎn!', meaning: 'Làm ơn nhanh một chút!' }
    ]
  },
  'lesson-16': {
    title: 'Nối 2 danh từ với 和 (và)',
    formula: '[Danh từ A] + 和 + [Danh từ B]',
    explanation:
      'Từ 和 (hé) chỉ dùng để nối hai danh từ hoặc đại từ ngang hàng nhau (không dùng nối hai câu).',
    examples: [
      { hanzi: '爸爸和妈妈', pinyin: 'Bàba hé māma', meaning: 'Bố và mẹ' },
      { hanzi: '我和我的朋友', pinyin: 'Wǒ hé wǒ de péngyou', meaning: 'Tôi và bạn của tôi' }
    ]
  },
  'lesson-17': {
    title: 'Câu phán đoán với 是 (là)',
    formula: '[Chủ ngữ] + 是 + [Nghề nghiệp / Danh từ]',
    explanation:
      'Phủ định của 是 là 不是 (bú shì - không phải). Lưu ý 不 đọc thành bú trước thanh 4.',
    examples: [
      { hanzi: '我是学生。', pinyin: 'Wǒ shì xuésheng.', meaning: 'Tôi là học sinh.' },
      { hanzi: '他不是医生。', pinyin: 'Tā bú shì yīshēng.', meaning: 'Anh ấy không phải bác sĩ.' }
    ]
  },
  'lesson-18': {
    title: 'Thứ tự nói Thời gian (Lớn → Nhỏ)',
    formula: '[Năm] 年 + [Tháng] 月 + [Ngày] 日/号 + 星期 [Thứ]',
    explanation:
      'Ngược với tiếng Việt (Ngày/Tháng/Năm), tiếng Trung luôn xếp đơn vị thời gian từ lớn đến nhỏ.',
    examples: [
      { hanzi: '五月十日，星期五', pinyin: 'Wǔ yuè shí rì, xīngqī wǔ', meaning: 'Ngày 10 tháng 5, thứ Sáu' },
      { hanzi: '二零二六年', pinyin: 'Èr líng èr liù nián', meaning: 'Năm 2026' }
    ]
  },
  'lesson-19': {
    title: 'Hỏi thời điểm với 什么时候',
    formula: '[Chủ ngữ] + 什么时候 + [Động từ]？',
    explanation:
      'Từ để hỏi 什么时候 (khi nào) đặt đúng vào vị trí của từ chỉ thời gian trong câu.',
    examples: [
      { hanzi: '你什么时候来？', pinyin: 'Nǐ shénme shíhou lái?', meaning: 'Khi nào bạn tới?' },
      { hanzi: '我下午三点去。', pinyin: 'Wǒ xiàwǔ sān diǎn qù.', meaning: 'Chiều 3 giờ tôi đi.' }
    ]
  },
  'lesson-20': {
    title: 'Diễn tả hành động đang diễn ra',
    formula: '[Chủ ngữ] + 在 + [Động từ / Cụm động từ]',
    explanation:
      'Đặt 在 (zài) ngay trước động từ để diễn tả hành động đang diễn ra ngay lúc nói.',
    examples: [
      { hanzi: '他在看书。', pinyin: 'Tā zài kàn shū.', meaning: 'Anh ấy đang đọc sách.' },
      { hanzi: '我在写汉字。', pinyin: 'Wǒ zài xiě Hànzì.', meaning: 'Tôi đang viết chữ Hán.' }
    ]
  },
  'lesson-21': {
    title: 'Phủ định 有 & Diễn tả kỹ năng 会',
    formula: '没有 + [Danh từ]  |  会 + [Kỹ năng đã học]',
    explanation:
      'Luôn dùng 没有 (không dùng 不有) để phủ định 有. Dùng 会 để nói về kỹ năng học được (nói ngoại ngữ, viết chữ...).',
    examples: [
      { hanzi: '我没有钱。', pinyin: 'Wǒ méiyǒu qián.', meaning: 'Tôi không có tiền.' },
      { hanzi: '我会说一点汉语。', pinyin: 'Wǒ huì shuō yìdiǎn Hànyǔ.', meaning: 'Tôi biết nói chút tiếng Trung.' }
    ]
  },
  'lesson-22': {
    title: 'Ở đâu làm gì (在 + Địa điểm + Động từ)',
    formula: '[Chủ ngữ] + 在 + [Địa điểm] + [Động từ]',
    explanation:
      'Địa điểm có 在 đi kèm luôn đứng TRƯỚC động từ thực hiện hành động đó.',
    examples: [
      { hanzi: '我在北京工作。', pinyin: 'Wǒ zài Běijīng gōngzuò.', meaning: 'Tôi làm việc ở Bắc Kinh.' },
      { hanzi: '他在学校学习。', pinyin: 'Tā zài xuéxiào xuéxí.', meaning: 'Anh ấy học ở trường.' }
    ]
  },
  'lesson-23': {
    title: 'Nêu vị trí đồ vật trên/dưới',
    formula: '[Đồ vật] + 在 + [Vật mốc] + 上 / 下',
    explanation:
      'Chữ 上 (shàng - trên) và 下 (xià - dưới) đặt sau danh từ làm mốc.',
    examples: [
      { hanzi: '电脑在桌子上。', pinyin: 'Diànnǎo zài zhuōzi shàng.', meaning: 'Máy tính ở trên bàn.' },
      { hanzi: '小猫在椅子下面。', pinyin: 'Xiǎo māo zài yǐzi xiàmiàn.', meaning: 'Mèo con ở dưới ghế.' }
    ]
  },
  'lesson-24': {
    title: 'Đi bằng phương tiện gì',
    formula: '坐 + [Phương tiện] + 去 + [Địa điểm]',
    explanation:
      'Dùng động từ 坐 (zuò - ngồi/đi) trước máy bay (飞机), tàu hỏa (火车), tàu điện...',
    examples: [
      { hanzi: '我坐飞机去北京。', pinyin: 'Wǒ zuò fēijī qù Běijīng.', meaning: 'Tôi đi máy bay tới Bắc Kinh.' },
      { hanzi: '他坐火车回家。', pinyin: 'Tā zuò huǒchē huí jiā.', meaning: 'Anh ấy đi tàu hỏa về nhà.' }
    ]
  },
  'lesson-25': {
    title: 'Phó từ 很, 都 & Câu hỏi 怎么样',
    formula: '[Chủ ngữ] + 都 + 很 + [Tính từ]  |  [Chủ đề] + 怎么样？',
    explanation:
      'Phó từ 都 (dōu - đều) luôn đứng trước động từ/tính từ và đứng sau chủ ngữ số nhiều.',
    examples: [
      { hanzi: '我们都很高兴。', pinyin: 'Wǒmen dōu hěn gāoxìng.', meaning: 'Chúng tôi đều rất vui.' },
      { hanzi: '今天天气怎么样？', pinyin: 'Jīntiān tiānqì zěnmeyàng?', meaning: 'Hôm nay thời tiết thế nào?' }
    ]
  }
};
