import { Lesson, Stage, VocabItem } from '../types/curriculum';

export const STAGES: Stage[] = [
  {
    id: 1,
    title: 'Chặng 1: Phá băng & Sinh tồn',
    subtitle: 'Thanh điệu, Pinyin & Câu chào hỏi đầu tiên',
    badgeColor: 'bg-[#FF5A36] text-white',
    accentBg: 'from-[#FF5A36]/12 to-[#FFB800]/10',
    description: 'Làm quen 4 thanh điệu tiếng Trung qua thanh điệu tiếng Việt và nói ngay các câu giao tiếp cơ bản.'
  },
  {
    id: 2,
    title: 'Chặng 2: Đời sống hằng ngày',
    subtitle: 'Gọi trà sữa, ăn uống & hỏi đường',
    badgeColor: 'bg-[#0F9D7A] text-white',
    accentBg: 'from-[#0F9D7A]/12 to-[#38BDF8]/10',
    description: 'Áp dụng ngay vào các tình huống thực tế: gọi món, thanh toán, hỏi đường đi lại.'
  },
  {
    id: 3,
    title: 'Chặng 3: Phản xạ Hội thoại',
    subtitle: 'Mua sắm, mặc cả & hẹn giờ',
    badgeColor: 'bg-[#7C3AED] text-white',
    accentBg: 'from-[#7C3AED]/12 to-[#EC4899]/10',
    description: 'Ghép câu linh hoạt, trả giá khi mua đồ và hẹn gặp bạn bè tự nhiên.'
  }
];

export const VOCAB_BANK: Record<string, VocabItem> = {
  nihao: {
    id: 'nihao',
    hanzi: '你好',
    pinyin: 'nǐ hǎo',
    hanViet: 'Nhĩ hảo',
    meaning: 'Xin chào',
    tonePattern: [3, 3],
    radicals: [
      { char: '亻', name: 'Nhân đứng', meaning: 'Người' },
      { char: '女', name: 'Nữ', meaning: 'Phụ nữ' },
      { char: '子', name: 'Tử', meaning: 'Con cái' }
    ],
    memoryTip: 'Chữ 好 (hảo) ghép từ 女 (mẹ/phụ nữ) + 子 (con): có mẹ có con là điều tốt đẹp! Khi 2 thanh 3 đi liền, 你 đọc thành ní (ví dụ: ní hǎo).',
    exampleSentence: {
      hanzi: '你好，很高兴认识你！',
      pinyin: 'Nǐ hǎo, hěn gāoxìng rènshi nǐ!',
      meaning: 'Xin chào, rất vui được làm quen với bạn!'
    }
  },
  xiexie: {
    id: 'xiexie',
    hanzi: '谢谢',
    pinyin: 'xièxie',
    hanViet: 'Tạ tạ',
    meaning: 'Cảm ơn',
    tonePattern: [4, 0],
    radicals: [
      { char: '讠', name: 'Ngôn', meaning: 'Lời nói' },
      { char: '身', name: 'Thân', meaning: 'Cơ thể' }
    ],
    memoryTip: 'Có bộ Ngôn (讠 - lời nói) đứng đầu: cảm ơn là nói lời chân thành. Âm Hán-Việt là "Tạ tạ" (đa tạ).',
    exampleSentence: {
      hanzi: '谢谢你的帮助！',
      pinyin: 'Xièxie nǐ de bāngzhù!',
      meaning: 'Cảm ơn sự giúp đỡ của bạn!'
    }
  },
  bukeqi: {
    id: 'bukeqi',
    hanzi: '不客气',
    pinyin: 'bú kèqi',
    hanViet: 'Bất khách khí',
    meaning: 'Đừng khách sáo / Không có gì',
    tonePattern: [2, 4, 0],
    radicals: [
      { char: '不', name: 'Bất', meaning: 'Không' },
      { char: '宀', name: 'Miên', meaning: 'Mái nhà' }
    ],
    memoryTip: 'Hán-Việt là "Bất khách khí" (không cần khách sáo). Lưu ý: 不 (bù) đứng trước thanh 4 sẽ biến điệu đọc thành bú.',
    exampleSentence: {
      hanzi: '不客气，应该的。',
      pinyin: 'Bú kèqi, yīnggāi de.',
      meaning: 'Không có gì, việc nên làm mà.'
    }
  },
  zaijian: {
    id: 'zaijian',
    hanzi: '再见',
    pinyin: 'zàijiàn',
    hanViet: 'Tái kiến',
    meaning: 'Tạm biệt (Hẹn gặp lại)',
    tonePattern: [4, 4],
    radicals: [
      { char: '再', name: 'Tái', meaning: 'Lần nữa' },
      { char: '见', name: 'Kiến', meaning: 'Gặp, nhìn thấy' }
    ],
    memoryTip: 'Hán-Việt "Tái kiến" = gặp lại lần nữa. Thanh 4 đọc dứt khoát như thanh nặng nhưng cao hơn một chút.',
    exampleSentence: {
      hanzi: '明天再见！',
      pinyin: 'Míngtiān zàijiàn!',
      meaning: 'Ngày mai gặp lại nhé!'
    }
  },
  wo: {
    id: 'wo',
    hanzi: '我',
    pinyin: 'wǒ',
    hanViet: 'Ngã',
    meaning: 'Tôi, mình, tớ',
    tonePattern: [3],
    radicals: [
      { char: '扌', name: 'Thủ', meaning: 'Tay' },
      { char: '戈', name: 'Qua', meaning: 'Cây giáo' }
    ],
    memoryTip: 'Thanh 3 (wǒ) đọc trầm xuống rồi hơi nhích lên, giống giọng hỏi nhẹ trong tiếng Việt.',
    exampleSentence: {
      hanzi: '我是越南人。',
      pinyin: 'Wǒ shì Yuènán rén.',
      meaning: 'Tôi là người Việt Nam.'
    }
  },
  jiao: {
    id: 'jiao',
    hanzi: '叫',
    pinyin: 'jiào',
    hanViet: 'Khiếu',
    meaning: 'Tên là / Gọi là',
    tonePattern: [4],
    radicals: [
      { char: '口', name: 'Khẩu', meaning: 'Cái miệng' }
    ],
    memoryTip: 'Có bộ Khẩu (口 - miệng) bên trái: mở miệng ra gọi tên.',
    exampleSentence: {
      hanzi: '你叫什么名字？',
      pinyin: 'Nǐ jiào shénme míngzi?',
      meaning: 'Bạn tên là gì?'
    }
  },
  yuenan: {
    id: 'yuenan',
    hanzi: '越南',
    pinyin: 'Yuènán',
    hanViet: 'Việt Nam',
    meaning: 'Việt Nam',
    tonePattern: [4, 2],
    radicals: [
      { char: '走', name: 'Tẩu', meaning: 'Đi lại' },
      { char: '十', name: 'Thập', meaning: 'Số mười' }
    ],
    memoryTip: 'Âm Hán-Việt chính là "Việt Nam". Nói "Tôi là người Việt Nam": 我是越南人 (Wǒ shì Yuènán rén).',
    exampleSentence: {
      hanzi: '我来自越南。',
      pinyin: 'Wǒ láizì Yuènán.',
      meaning: 'Tôi đến từ Việt Nam.'
    }
  },
  duoshaoqian: {
    id: 'duoshaoqian',
    hanzi: '多少钱',
    pinyin: 'duōshao qián',
    hanViet: 'Đa thiểu tiền',
    meaning: 'Bao nhiêu tiền?',
    tonePattern: [1, 3, 2],
    radicals: [
      { char: '夕', name: 'Tịch', meaning: 'Chiều tối' },
      { char: '钅', name: 'Kim', meaning: 'Kim loại / Tiền' }
    ],
    memoryTip: '多少 (đa thiểu = nhiều ít) + 钱 (tiền, có bộ Kim 钅 vì tiền xu xưa làm bằng kim loại).',
    exampleSentence: {
      hanzi: '这个多少钱？',
      pinyin: 'Zhège duōshao qián?',
      meaning: 'Cái này bao nhiêu tiền?'
    }
  },
  kuai: {
    id: 'kuai',
    hanzi: '块',
    pinyin: 'kuài',
    hanViet: 'Khối',
    meaning: 'Tệ / Đồng (đơn vị tiền nói)',
    tonePattern: [4],
    radicals: [
      { char: '土', name: 'Thổ', meaning: 'Đất' }
    ],
    memoryTip: 'Trong văn nói hằng ngày, người Trung Quốc dùng 块 (kuài) thay cho 元 (yuán) khi nói giá tiền, ví dụ: 十块 (10 tệ).',
    exampleSentence: {
      hanzi: '一共二十块。',
      pinyin: 'Yígòng èrshí kuài.',
      meaning: 'Tổng cộng 20 tệ.'
    }
  },
  yi_er_san: {
    id: 'yi_er_san',
    hanzi: '一二三',
    pinyin: 'yī èr sān',
    hanViet: 'Nhất Nhị Tam',
    meaning: 'Một, Hai, Ba',
    tonePattern: [1, 4, 1],
    radicals: [
      { char: '一', name: 'Nhất', meaning: '1 nét ngang' }
    ],
    memoryTip: 'Số đếm 1, 2, 3 cực dễ nhớ vì số lượng nét ngang tương ứng với giá trị của số!',
    exampleSentence: {
      hanzi: '我要三个。',
      pinyin: 'Wǒ yào sān gè.',
      meaning: 'Tôi muốn 3 cái.'
    }
  },
  woyao: {
    id: 'woyao',
    hanzi: '我要',
    pinyin: 'wǒ yào',
    hanViet: 'Ngã yếu',
    meaning: 'Tôi muốn / Cho tôi gọi...',
    tonePattern: [3, 4],
    radicals: [
      { char: '女', name: 'Nữ', meaning: 'Phụ nữ' },
      { char: '西', name: 'Tây', meaning: 'Che phủ' }
    ],
    memoryTip: 'Mẫu câu quyền lực nhất khi đi ăn uống/mua đồ: 我要 + [Tên món].',
    exampleSentence: {
      hanzi: '我要一杯冰美式。',
      pinyin: 'Wǒ yào yì bēi bīng měishì.',
      meaning: 'Cho tôi một ly Americano đá.'
    }
  },
  naicha: {
    id: 'naicha',
    hanzi: '奶茶',
    pinyin: 'nǎichá',
    hanViet: 'Nãi trà',
    meaning: 'Trà sữa',
    tonePattern: [3, 2],
    radicals: [
      { char: '女', name: 'Nữ', meaning: 'Phụ nữ' },
      { char: '艹', name: 'Thảo', meaning: 'Cỏ cây' }
    ],
    memoryTip: '奶 (sữa - nãi) + 茶 (trà - có bộ Thảo 艹 là lá cây). Ghép lại thành Trà sữa!',
    exampleSentence: {
      hanzi: '这家的奶茶很好喝。',
      pinyin: 'Zhè jiā de nǎichá hěn hǎohē.',
      meaning: 'Trà sữa quán này uống rất ngon.'
    }
  },
  shaotang: {
    id: 'shaotang',
    hanzi: '少糖',
    pinyin: 'shǎo táng',
    hanViet: 'Thiểu đường',
    meaning: 'Ít đường',
    tonePattern: [3, 2],
    radicals: [
      { char: '小', name: 'Tiểu', meaning: 'Nhỏ, ít' },
      { char: '米', name: 'Mễ', meaning: 'Gạo' }
    ],
    memoryTip: '少 (thiểu = ít) + 糖 (đường - có bộ Mễ 米). Tương tự: 少冰 (shǎo bīng) = ít đá!',
    exampleSentence: {
      hanzi: '我要少糖，少冰。',
      pinyin: 'Wǒ yào shǎo táng, shǎo bīng.',
      meaning: 'Tôi muốn ít đường, ít đá.'
    }
  },
  haochi: {
    id: 'haochi',
    hanzi: '好吃',
    pinyin: 'hǎochī',
    hanViet: 'Hảo ngật',
    meaning: 'Ngon (đồ ăn)',
    tonePattern: [3, 1],
    radicals: [
      { char: '口', name: 'Khẩu', meaning: 'Cái miệng' }
    ],
    memoryTip: '好 (tốt) + 吃 (ăn - có bộ Khẩu 口). Đồ uống ngon thì thay 吃 bằng 喝 (hē - uống) -> 好喝 (hǎohē).',
    exampleSentence: {
      hanzi: '这个菜很好吃！',
      pinyin: 'Zhège cài hěn hǎochī!',
      meaning: 'Món này ngon lắm!'
    }
  },
  caidan: {
    id: 'caidan',
    hanzi: '菜单',
    pinyin: 'càidān',
    hanViet: 'Thái đơn',
    meaning: 'Thực đơn (Menu)',
    tonePattern: [4, 1],
    radicals: [
      { char: '艹', name: 'Thảo', meaning: 'Rau cỏ / Món ăn' }
    ],
    memoryTip: '菜 (món ăn/rau) + 单 (tờ danh sách). Hán-Việt là "Thái đơn" (thực đơn).',
    exampleSentence: {
      hanzi: '请给我看一下菜单。',
      pinyin: 'Qǐng gěi wǒ kàn yíxià càidān.',
      meaning: 'Vui lòng cho tôi xem qua thực đơn.'
    }
  },
  maidan: {
    id: 'maidan',
    hanzi: '买单',
    pinyin: 'mǎidān',
    hanViet: 'Mãi đơn',
    meaning: 'Tính tiền / Thanh toán',
    tonePattern: [3, 1],
    radicals: [
      { char: '乛', name: 'Ất', meaning: 'Nét móc' }
    ],
    memoryTip: 'Ăn xong giơ tay gọi phục vụ: 服务员，买单！(Fúwùyuán, mǎidān!) = Phục vụ ơi, tính tiền!',
    exampleSentence: {
      hanzi: '你好，我们买单。',
      pinyin: 'Nǐ hǎo, wǒmen mǎidān.',
      meaning: 'Chào bạn, chúng tôi tính tiền.'
    }
  },
  qu_nali: {
    id: 'qu_nali',
    hanzi: '去哪里',
    pinyin: 'qù nǎlǐ',
    hanViet: 'Khứ ná lý',
    meaning: 'Đi đâu?',
    tonePattern: [4, 3, 3],
    radicals: [
      { char: '土', name: 'Thổ', meaning: 'Đất' },
      { char: '口', name: 'Khẩu', meaning: 'Miệng' }
    ],
    memoryTip: '去 (đi) + 哪里 (ở đâu). Khi lên taxi hoặc hỏi bạn bè: 你去哪里？(Bạn đi đâu thế?)',
    exampleSentence: {
      hanzi: '请问，洗手间在哪里？',
      pinyin: 'Qǐngwèn, xǐshǒujiān zài nǎlǐ?',
      meaning: 'Xin hỏi, nhà vệ sinh ở đâu ạ?'
    }
  },
  zuobian: {
    id: 'zuobian',
    hanzi: '左边',
    pinyin: 'zuǒbiān',
    hanViet: 'Tả biên',
    meaning: 'Bên trái',
    tonePattern: [3, 1],
    radicals: [
      { char: '工', name: 'Công', meaning: 'Công việc' },
      { char: '辶', name: 'Sước', meaning: 'Bước đi' }
    ],
    memoryTip: '左 (tả = trái, bên dưới là chữ Công 工) + 边 (biên = bên). Đối lập là 右边 (yòubiān = bên phải, dưới có chữ Khẩu 口).',
    exampleSentence: {
      hanzi: '地铁站在左边。',
      pinyin: 'Dìtiězhàn zài zuǒbiān.',
      meaning: 'Ga tàu điện ngầm ở bên trái.'
    }
  },
  youbian: {
    id: 'youbian',
    hanzi: '右边',
    pinyin: 'yòubiān',
    hanViet: 'Hữu biên',
    meaning: 'Bên phải',
    tonePattern: [4, 1],
    radicals: [
      { char: '口', name: 'Khẩu', meaning: 'Miệng' },
      { char: '辶', name: 'Sước', meaning: 'Bước đi' }
    ],
    memoryTip: 'Mẹo nhớ Trái/Phải: 左 (trái) có 工, 右 (phải) có 口 ("tay phải cầm đũa đưa vào miệng").',
    exampleSentence: {
      hanzi: '往右边走五分钟。',
      pinyin: 'Wǎng yòubiān zǒu wǔ fēnzhōng.',
      meaning: 'Đi về phía bên phải 5 phút.'
    }
  },
  taiguile: {
    id: 'taiguile',
    hanzi: '太贵了',
    pinyin: 'tài guì le',
    hanViet: 'Thái quý liễu',
    meaning: 'Đắt quá rồi!',
    tonePattern: [4, 4, 0],
    radicals: [
      { char: '大', name: 'Đại', meaning: 'To lớn' },
      { char: '贝', name: 'Bối', meaning: 'Vỏ sò / Tiền bạc' }
    ],
    memoryTip: '太...了 (quá... rồi) + 贵 (quý = đắt, có bộ Bối 贝 là tiền tệ thời xưa).',
    exampleSentence: {
      hanzi: '这个太贵了，便宜一点吧。',
      pinyin: 'Zhège tài guì le, piányi yìdiǎn ba.',
      meaning: 'Cái này đắt quá rồi, rẻ chút đi mà.'
    }
  },
  pianyiyidian: {
    id: 'pianyiyidian',
    hanzi: '便宜一点',
    pinyin: 'piányi yìdiǎn',
    hanViet: 'Tiện nghi nhất điểm',
    meaning: 'Rẻ hơn một chút',
    tonePattern: [2, 0, 4, 3],
    radicals: [
      { char: '亻', name: 'Nhân đứng', meaning: 'Người' },
      { char: '灬', name: 'Hỏa', meaning: 'Lửa' }
    ],
    memoryTip: 'Chú ý: 便 ở đây đọc là pián (không phải biàn). Ghép 一点 (yìdiǎn = một chút) để mặc cả lịch sự.',
    exampleSentence: {
      hanzi: '可以便宜一点吗？',
      pinyin: 'Kěyǐ piányi yìdiǎn ma?',
      meaning: 'Có thể giảm giá một chút không?'
    }
  },
  keyima: {
    id: 'keyima',
    hanzi: '可以吗',
    pinyin: 'kěyǐ ma',
    hanViet: 'Khả dĩ ma',
    meaning: 'Có được không?',
    tonePattern: [3, 3, 0],
    radicals: [
      { char: '口', name: 'Khẩu', meaning: 'Miệng' },
      { char: '马', name: 'Mã', meaning: 'Con ngựa' }
    ],
    memoryTip: '可以 (được/có thể) + 吗 (trợ từ nghi vấn đặt cuối câu). Rất dùng nhiều khi xin phép hoặc thương lượng.',
    exampleSentence: {
      hanzi: '我用微信支付，可以吗？',
      pinyin: 'Wǒ yòng Wēixìn zhīfù, kěyǐ ma?',
      meaning: 'Tôi thanh toán bằng WeChat, có được không?'
    }
  },
  jintian: {
    id: 'jintian',
    hanzi: '今天',
    pinyin: 'jīntiān',
    hanViet: 'Kim thiên',
    meaning: 'Hôm nay',
    tonePattern: [1, 1],
    radicals: [
      { char: '人', name: 'Nhân', meaning: 'Người' },
      { char: '大', name: 'Đại', meaning: 'Lớn, bầu trời' }
    ],
    memoryTip: '今 (kim = hiện tại) + 天 (thiên = trời/ngày). Hôm qua là 昨天 (zuótiān), ngày mai là 明天 (míngtiān).',
    exampleSentence: {
      hanzi: '今天天气很好。',
      pinyin: 'Jīntiān tiānqì hěn hǎo.',
      meaning: 'Hôm nay thời tiết rất đẹp.'
    }
  },
  jidian: {
    id: 'jidian',
    hanzi: '几点',
    pinyin: 'jǐ diǎn',
    hanViet: 'Kỷ điểm',
    meaning: 'Mấy giờ?',
    tonePattern: [3, 3],
    radicals: [
      { char: '几', name: 'Kỷ', meaning: 'Mấy' },
      { char: '灬', name: 'Hỏa', meaning: '4 chấm hỏa' }
    ],
    memoryTip: '几 (mấy) + 点 (giờ). Ví dụ: 现在几点？(Xiànzài jǐ diǎn?) = Bây giờ là mấy giờ?',
    exampleSentence: {
      hanzi: '我们几点见面？',
      pinyin: 'Wǒmen jǐ diǎn jiànmiàn?',
      meaning: 'Chúng ta mấy giờ gặp nhau?'
    }
  },
  mingtianjian: {
    id: 'mingtianjian',
    hanzi: '明天见',
    pinyin: 'míngtiān jiàn',
    hanViet: 'Minh thiên kiến',
    meaning: 'Ngày mai gặp nhé!',
    tonePattern: [2, 1, 4],
    radicals: [
      { char: '日', name: 'Nhật', meaning: 'Mặt trời' },
      { char: '月', name: 'Nguyệt', meaning: 'Mặt trăng' }
    ],
    memoryTip: 'Chữ 明 (minh = sáng) ghép từ 日 (mặt trời) + 月 (mặt trăng): hết đêm sang ngày mới là ngày mai!',
    exampleSentence: {
      hanzi: '好的，明天见！',
      pinyin: 'Hǎo de, míngtiān jiàn!',
      meaning: 'Ok, ngày mai gặp nhé!'
    }
  }
};

export const LESSONS: Lesson[] = [
  {
    id: 'lesson-1',
    stageId: 1,
    order: 1,
    title: 'Chào hỏi & 4 Thanh điệu',
    subtitle: 'Nói câu chào tự nhiên như người bản xứ',
    durationMinutes: 4,
    xpReward: 30,
    icon: '👋',
    situationTitle: 'Gặp gỡ lần đầu',
    situationContext: 'Bạn vừa gặp một người bạn mới tại quán cà phê. Hãy nghe cách họ chào hỏi và cảm ơn nhau nhé.',
    dialogue: [
      { speaker: 'A', speakerName: 'Minh', hanzi: '你好！', pinyin: 'Nǐ hǎo!', meaning: 'Xin chào!' },
      { speaker: 'B', speakerName: 'Tiểu Lan', hanzi: '你好！谢谢你。', pinyin: 'Nǐ hǎo! Xièxie nǐ.', meaning: 'Xin chào! Cảm ơn bạn.' },
      { speaker: 'A', speakerName: 'Minh', hanzi: '不客气！再见。', pinyin: 'Bú kèqi! Zàijiàn.', meaning: 'Không có gì! Tạm biệt.' }
    ],
    vocabIds: ['nihao', 'xiexie', 'bukeqi', 'zaijian'],
    writeTargetHanzi: ['好', '你'],
    quizzes: [
      {
        id: 'q1-1',
        type: 'listen_choose',
        prompt: 'Nghe âm thanh và chọn nghĩa đúng:',
        audioText: '谢谢',
        options: ['Xin chào', 'Cảm ơn', 'Tạm biệt', 'Không có gì'],
        correctAnswer: 'Cảm ơn',
        explanation: '谢谢 (xièxie) nghĩa là Cảm ơn (âm Hán-Việt: Tạ tạ).'
      },
      {
        id: 'q1-2',
        type: 'meaning_choose',
        prompt: 'Khi ai đó nói "谢谢", bạn đáp lại lịch sự như thế nào?',
        options: ['再见 (zàijiàn)', '不客气 (bú kèqi)', '你好 (nǐ hǎo)', '我是 (wǒ shì)'],
        correctAnswer: '不客气 (bú kèqi)',
        explanation: '不客气 (bú kèqi) nghĩa là "Đừng khách sáo / Không có gì".'
      },
      {
        id: 'q1-3',
        type: 'sentence_build',
        prompt: 'Ghép thành câu: "Xin chào, tạm biệt!"',
        tiles: ['再见', '你好', '谢谢'],
        correctAnswer: '你好 再见',
        explanation: '你好 (Xin chào) + 再见 (Tạm biệt).'
      }
    ]
  },
  {
    id: 'lesson-2',
    stageId: 1,
    order: 2,
    title: 'Làm quen & Giới thiệu',
    subtitle: 'Giới thiệu tên và quốc tịch Việt Nam',
    durationMinutes: 4,
    xpReward: 35,
    icon: '🪪',
    situationTitle: 'Kết bạn mới',
    situationContext: 'Trong buổi giao lưu, bạn muốn giới thiệu mình tên là gì và đến từ Việt Nam.',
    dialogue: [
      { speaker: 'A', speakerName: 'Tiểu Vương', hanzi: '你好，你叫什么名字？', pinyin: 'Nǐ hǎo, nǐ jiào shénme míngzi?', meaning: 'Chào bạn, bạn tên là gì?' },
      { speaker: 'B', speakerName: 'An', hanzi: '我叫安，我是越南人。', pinyin: 'Wǒ jiào Ān, wǒ shì Yuènán rén.', meaning: 'Mình tên là An, mình là người Việt Nam.' }
    ],
    vocabIds: ['wo', 'jiao', 'yuenan'],
    writeTargetHanzi: ['我', '人'],
    quizzes: [
      {
        id: 'q2-1',
        type: 'listen_choose',
        prompt: 'Nghe và chọn từ đúng:',
        audioText: '越南',
        options: ['Tên là', 'Tôi', 'Việt Nam', 'Cảm ơn'],
        correctAnswer: 'Việt Nam',
        explanation: '越南 (Yuènán) có âm Hán-Việt là Việt Nam.'
      },
      {
        id: 'q2-2',
        type: 'sentence_build',
        prompt: 'Ghép câu: "Tôi tên là An"',
        tiles: ['安', '我', '叫', '你好'],
        correctAnswer: '我 叫 安',
        explanation: 'Cấu trúc giới thiệu tên cực đơn giản: 我叫 + [Tên của bạn].'
      },
      {
        id: 'q2-3',
        type: 'meaning_choose',
        prompt: 'Chữ "叫" (jiào) có bộ phận nào giúp bạn nhớ nghĩa "gọi tên"?',
        options: ['Bộ Khẩu 口 (cái miệng)', 'Bộ Thủy 氵 (nước)', 'Bộ Hỏa 火 (lửa)', 'Bộ Mộc 木 (cây)'],
        correctAnswer: 'Bộ Khẩu 口 (cái miệng)',
        explanation: 'Gọi tên thì phải dùng miệng (口)!'
      }
    ]
  },
  {
    id: 'lesson-3',
    stageId: 1,
    order: 3,
    title: 'Số đếm & Hỏi giá tiền',
    subtitle: 'Hỏi giá cực nhanh khi đi mua đồ',
    durationMinutes: 4,
    xpReward: 40,
    icon: '💰',
    situationTitle: 'Mua đồ ở cửa hàng tiện lợi',
    situationContext: 'Bạn cầm một món đồ lên quầy và muốn hỏi xem món này bao nhiêu tiền.',
    dialogue: [
      { speaker: 'A', speakerName: 'Bạn', hanzi: '你好，这个多少钱？', pinyin: 'Nǐ hǎo, zhège duōshao qián?', meaning: 'Chào bạn, cái này bao nhiêu tiền?' },
      { speaker: 'B', speakerName: 'Thu ngân', hanzi: '十块。', pinyin: 'Shí kuài.', meaning: 'Mười tệ.' }
    ],
    vocabIds: ['yi_er_san', 'duoshaoqian', 'kuai'],
    writeTargetHanzi: ['一', '三'],
    quizzes: [
      {
        id: 'q3-1',
        type: 'listen_choose',
        prompt: 'Nghe câu hỏi giá và chọn nghĩa đúng:',
        audioText: '多少钱',
        options: ['Bao nhiêu tiền?', 'Mấy giờ rồi?', 'Đi đâu?', 'Tên gì?'],
        correctAnswer: 'Bao nhiêu tiền?',
        explanation: '多少钱 (duōshao qián) là câu hỏi giá phổ biến nhất.'
      },
      {
        id: 'q3-2',
        type: 'meaning_choose',
        prompt: 'Đơn vị tiền tệ hay dùng trong văn nói hằng ngày ở Trung Quốc là:',
        options: ['块 (kuài)', '个 (gè)', '叫 (jiào)', '好 (hǎo)'],
        correctAnswer: '块 (kuài)',
        explanation: 'Người bản xứ thường nói 三块 (3 tệ), 十块 (10 tệ).'
      },
      {
        id: 'q3-3',
        type: 'sentence_build',
        prompt: 'Ghép câu: "Ba tệ"',
        tiles: ['块', '三', '一', '钱'],
        correctAnswer: '三 块',
        explanation: 'Số đếm + 块 (kuài).'
      }
    ]
  },
  {
    id: 'lesson-4',
    stageId: 2,
    order: 4,
    title: 'Gọi trà sữa & Đồ uống',
    subtitle: 'Order chuẩn vị: ít đường, ít đá',
    durationMinutes: 5,
    xpReward: 45,
    icon: '🧋',
    situationTitle: 'Tại quầy trà sữa',
    situationContext: 'Bạn ghé tiệm trà sữa nổi tiếng và muốn gọi một ly ít đường.',
    dialogue: [
      { speaker: 'A', speakerName: 'Nhân viên', hanzi: '你好，请问要什么？', pinyin: 'Nǐ hǎo, qǐngwèn yào shénme?', meaning: 'Chào bạn, bạn muốn gọi gì ạ?' },
      { speaker: 'B', speakerName: 'Bạn', hanzi: '我要一杯奶茶，少糖。', pinyin: 'Wǒ yào yì bēi nǎichá, shǎo táng.', meaning: 'Cho tôi một ly trà sữa, ít đường.' }
    ],
    vocabIds: ['woyao', 'naicha', 'shaotang'],
    writeTargetHanzi: ['茶', '少'],
    quizzes: [
      {
        id: 'q4-1',
        type: 'listen_choose',
        prompt: 'Nghe món đồ uống và chọn đáp án đúng:',
        audioText: '奶茶',
        options: ['Cà phê', 'Trà sữa', 'Nước lọc', 'Nước cam'],
        correctAnswer: 'Trà sữa',
        explanation: '奶 (sữa) + 茶 (trà) = 奶茶 (trà sữa).'
      },
      {
        id: 'q4-2',
        type: 'sentence_build',
        prompt: 'Ghép câu: "Tôi muốn trà sữa ít đường"',
        tiles: ['少糖', '奶茶', '我要', '多少钱'],
        correctAnswer: '我要 奶茶 少糖',
        explanation: '我要 (Tôi muốn) + 奶茶 (trà sữa) + 少糖 (ít đường).'
      },
      {
        id: 'q4-3',
        type: 'meaning_choose',
        prompt: 'Muốn dặn nhân viên "Ít đường", bạn nói:',
        options: ['少糖 (shǎo táng)', '好吃 (hǎochī)', '不客气 (bú kèqi)', '再见 (zàijiàn)'],
        correctAnswer: '少糖 (shǎo táng)',
        explanation: '少 (thiểu = ít) + 糖 (đường).'
      }
    ]
  },
  {
    id: 'lesson-5',
    stageId: 2,
    order: 5,
    title: 'Ăn uống tại quán',
    subtitle: 'Xem menu, khen ngon và gọi tính tiền',
    durationMinutes: 5,
    xpReward: 45,
    icon: '🍜',
    situationTitle: 'Bữa tối ở nhà hàng',
    situationContext: 'Bạn vào quán ăn, xin menu, thưởng thức món ngon và gọi phục vụ thanh toán.',
    dialogue: [
      { speaker: 'A', speakerName: 'Bạn', hanzi: '你好，请给我菜单。', pinyin: 'Nǐ hǎo, qǐng gěi wǒ càidān.', meaning: 'Chào bạn, vui lòng cho tôi thực đơn.' },
      { speaker: 'B', speakerName: 'Bạn', hanzi: '这个很好吃！服务员，买单！', pinyin: 'Zhège hěn hǎochī! Fúwùyuán, mǎidān!', meaning: 'Món này ngon lắm! Phục vụ ơi, tính tiền!' }
    ],
    vocabIds: ['caidan', 'haochi', 'maidan'],
    writeTargetHanzi: ['吃', '菜'],
    quizzes: [
      {
        id: 'q5-1',
        type: 'listen_choose',
        prompt: 'Nghe và chọn tình huống phù hợp:',
        audioText: '买单',
        options: ['Gọi thêm món', 'Tính tiền / Thanh toán', 'Xin chào', 'Hỏi đường'],
        correctAnswer: 'Tính tiền / Thanh toán',
        explanation: '买单 (mǎidān) dùng để gọi thanh toán khi ăn xong.'
      },
      {
        id: 'q5-2',
        type: 'meaning_choose',
        prompt: 'Khen một món ăn ngon, bạn nói:',
        options: ['好吃 (hǎochī)', '菜单 (càidān)', '左边 (zuǒbiān)', '再见 (zàijiàn)'],
        correctAnswer: '好吃 (hǎochī)',
        explanation: '好 (tốt) + 吃 (ăn) = 好吃 (ngon).'
      },
      {
        id: 'q5-3',
        type: 'sentence_build',
        prompt: 'Ghép câu: "Xin chào, tính tiền!"',
        tiles: ['买单', '你好', '菜单'],
        correctAnswer: '你好 买单',
        explanation: '你好 (Xin chào) + 买单 (Tính tiền).'
      }
    ]
  },
  {
    id: 'lesson-6',
    stageId: 2,
    order: 6,
    title: 'Đi lại & Hỏi đường',
    subtitle: 'Phân biệt bên trái, bên phải cực dễ',
    durationMinutes: 4,
    xpReward: 50,
    icon: '🧭',
    situationTitle: 'Tìm đường ra ga tàu điện',
    situationContext: 'Bạn đang đi bộ và cần hỏi người qua đường xem ga tàu nằm bên trái hay bên phải.',
    dialogue: [
      { speaker: 'A', speakerName: 'Bạn', hanzi: '请问，你去哪里？', pinyin: 'Qǐngwèn, nǐ qù nǎlǐ?', meaning: 'Xin hỏi, bạn đi đâu vậy?' },
      { speaker: 'B', speakerName: 'Người qua đường', hanzi: '地铁站在左边，不是右边。', pinyin: 'Dìtiězhàn zài zuǒbiān, bú shì yòubiān.', meaning: 'Ga tàu điện ở bên trái, không phải bên phải.' }
    ],
    vocabIds: ['qu_nali', 'zuobian', 'youbian'],
    writeTargetHanzi: ['左', '右'],
    quizzes: [
      {
        id: 'q6-1',
        type: 'listen_choose',
        prompt: 'Nghe hướng chỉ đường:',
        audioText: '左边',
        options: ['Bên trái', 'Bên phải', 'Đi thẳng', 'Ở trên'],
        correctAnswer: 'Bên trái',
        explanation: '左边 (zuǒbiān) = Bên trái (Tả biên).'
      },
      {
        id: 'q6-2',
        type: 'meaning_choose',
        prompt: 'Mẹo phân biệt 右边 (bên phải) là bên trong chữ 右 có bộ nào?',
        options: ['Bộ Khẩu 口 (tay phải đưa thức ăn vào miệng)', 'Bộ Công 工', 'Bộ Thảo 艹', 'Bộ Thủy 氵'],
        correctAnswer: 'Bộ Khẩu 口 (tay phải đưa thức ăn vào miệng)',
        explanation: 'Nhớ mẹo này bạn sẽ không bao giờ nhầm 左 (trái) và 右 (phải)!'
      },
      {
        id: 'q6-3',
        type: 'sentence_build',
        prompt: 'Ghép câu: "Bạn đi đâu?"',
        tiles: ['去哪里', '你', '左边'],
        correctAnswer: '你 去哪里',
        explanation: '你 (Bạn) + 去哪里 (đi đâu).'
      }
    ]
  },
  {
    id: 'lesson-7',
    stageId: 3,
    order: 7,
    title: 'Mua sắm & Mặc cả',
    subtitle: 'Trả giá khéo léo như dân bản địa',
    durationMinutes: 5,
    xpReward: 55,
    icon: '🛍️',
    situationTitle: 'Đi chợ đêm mua quà lưu niệm',
    situationContext: 'Người bán báo giá hơi cao, bạn muốn xin giảm giá nhẹ nhàng.',
    dialogue: [
      { speaker: 'A', speakerName: 'Bạn', hanzi: '这个太贵了！', pinyin: 'Zhège tài guì le!', meaning: 'Cái này đắt quá rồi!' },
      { speaker: 'A', speakerName: 'Bạn', hanzi: '便宜一点，可以吗？', pinyin: 'Piányi yìdiǎn, kěyǐ ma?', meaning: 'Rẻ hơn một chút, có được không?' }
    ],
    vocabIds: ['taiguile', 'pianyiyidian', 'keyima'],
    writeTargetHanzi: ['太', '贵'],
    quizzes: [
      {
        id: 'q7-1',
        type: 'listen_choose',
        prompt: 'Nghe và chọn nghĩa đúng:',
        audioText: '太贵了',
        options: ['Rẻ quá!', 'Đắt quá rồi!', 'Đẹp quá!', 'Ngon quá!'],
        correctAnswer: 'Đắt quá rồi!',
        explanation: '太贵了 (tài guì le) là câu cửa miệng khi thấy giá cao.'
      },
      {
        id: 'q7-2',
        type: 'sentence_build',
        prompt: 'Ghép câu mặc cả: "Rẻ một chút, có được không?"',
        tiles: ['可以吗', '便宜一点', '太贵了'],
        correctAnswer: '便宜一点 可以吗',
        explanation: '便宜一点 (Rẻ chút) + 可以吗 (được không?).'
      },
      {
        id: 'q7-3',
        type: 'meaning_choose',
        prompt: 'Để hỏi lịch sự "Có được không?", bạn dùng:',
        options: ['可以吗 (kěyǐ ma)', '多少钱 (duōshao qián)', '买单 (mǎidān)', '不客气 (bú kèqi)'],
        correctAnswer: '可以吗 (kěyǐ ma)',
        explanation: '可以吗 dùng rất phổ biến để xin phép hoặc thương lượng.'
      }
    ]
  },
  {
    id: 'lesson-8',
    stageId: 3,
    order: 8,
    title: 'Thời gian & Hẹn gặp',
    subtitle: 'Hỏi giờ và hẹn lịch gặp ngày mai',
    durationMinutes: 5,
    xpReward: 60,
    icon: '⏰',
    situationTitle: 'Hẹn cà phê với bạn',
    situationContext: 'Bạn và người bạn Trung Quốc chốt giờ gặp mặt cho ngày hôm nay và ngày mai.',
    dialogue: [
      { speaker: 'A', speakerName: 'Bạn', hanzi: '今天几点见面？', pinyin: 'Jīntiān jǐ diǎn jiànmiàn?', meaning: 'Hôm nay mấy giờ gặp nhau?' },
      { speaker: 'B', speakerName: 'Tiểu Lan', hanzi: '明天见！', pinyin: 'Míngtiān jiàn!', meaning: 'Ngày mai gặp nhé!' }
    ],
    vocabIds: ['jintian', 'jidian', 'mingtianjian'],
    writeTargetHanzi: ['今', '明'],
    quizzes: [
      {
        id: 'q8-1',
        type: 'listen_choose',
        prompt: 'Nghe và chọn đáp án đúng:',
        audioText: '明天见',
        options: ['Hôm nay gặp', 'Ngày mai gặp nhé', 'Mấy giờ rồi', 'Không có gì'],
        correctAnswer: 'Ngày mai gặp nhé',
        explanation: '明天 (ngày mai) + 见 (gặp) = 明天见!'
      },
      {
        id: 'q8-2',
        type: 'sentence_build',
        prompt: 'Ghép câu: "Hôm nay mấy giờ?"',
        tiles: ['几点', '今天', '明天见'],
        correctAnswer: '今天 几点',
        explanation: '今天 (Hôm nay) + 几点 (mấy giờ).'
      },
      {
        id: 'q8-3',
        type: 'meaning_choose',
        prompt: 'Chữ 明 (minh - sáng/ngày mai) được ghép từ 2 bộ nào?',
        options: ['Nhật 日 (mặt trời) + Nguyệt 月 (mặt trăng)', 'Nhân 亻 + Khẩu 口', 'Thảo 艹 + Mễ 米', 'Thổ 土 + Hỏa 火'],
        correctAnswer: 'Nhật 日 (mặt trời) + Nguyệt 月 (mặt trăng)',
        explanation: 'Mặt trời và mặt trăng cùng tỏa sáng -> 明 (Minh = sáng, ngày mai).'
      }
    ]
  }
];
