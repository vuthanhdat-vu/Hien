import type { LoveShowcaseData, MemoryItem, ShowcaseRealm } from '../types/showcase';

const photos = import.meta.glob<string>('../assets/images/*.jpg', {
  eager: true,
  query: '?url',
  import: 'default',
});

const BIRTHDAY_DATE = '2026-12-02';
const img = (name: string) => photos[`../assets/images/${name}`];

export const REALM_MEMORIES: Record<ShowcaseRealm, MemoryItem[]> = {
  heart: [
    {
      id: 'mem-heart-1',
      title: 'Ảnh mở đầu',
      date: BIRTHDAY_DATE,
      message: 'Chúc chị sinh nhật vui vẻ, tuổi mới luôn mạnh khỏe, xinh đẹp, hạnh phúc và gặp nhiều may mắn trong cuộc sống nhé!',
      imageUrl: img('1796182770974_2221687585538079098_2221687585538079098_4641da6ad4982249e8ef2919faaa0d58.jpg'),
    },
    {
      id: 'mem-heart-2',
      title: 'Một tấm em thích',
      date: BIRTHDAY_DATE,
      message: 'Chúc chị tuổi mới mọi điều suôn sẻ, công việc thuận lợi, gia đình bình an và luôn vui vẻ mỗi ngày.',
      imageUrl: img('1796182772347_2221687585538079098_2221687585538079098_20cc4d5c840c0d7f5c42bc88e2a68bb2.jpg'),
    },
    {
      id: 'mem-heart-3',
      title: 'Chúc chị khỏe',
      date: BIRTHDAY_DATE,
      message: 'Happy Birthday chị! Chúc chị luôn trẻ trung, xinh đẹp, thành công và sớm đạt được những điều mình mong muốn.',
      imageUrl: img('1796182773852_2221687585538079098_2221687585538079098_3659758f17490e43f4ecd5b37e2bd5f4.jpg'),
    },
    {
      id: 'mem-heart-4',
      title: 'Một tấm chân dung',
      date: BIRTHDAY_DATE,
      message: 'Chúc chị có một ngày sinh nhật thật vui vẻ, tuổi mới nhiều niềm vui, ít muộn phiền và thật nhiều điều tốt đẹp.',
      imageUrl: img('1796182775420_2221687585538079098_2221687585538079098_7342b29ed94868a16bf80aa1dbfe25e2.jpg'),
    },
    {
      id: 'mem-heart-5',
      title: 'Sinh nhật vui vẻ',
      date: BIRTHDAY_DATE,
      message: 'Chúc chị ngày càng xinh đẹp, giỏi giang, công việc phát triển, cuộc sống lúc nào cũng tràn ngập tiếng cười.',
      imageUrl: img('1796182776845_2221687585538079098_2221687585538079098_4a4d782baab36bfe6115445100cec1ad.jpg'),
    },
  ],
  sky: [
    {
      id: 'mem-sky-1',
      title: 'Ở cảnh bầu trời',
      date: BIRTHDAY_DATE,
      message: 'Tuổi mới chúc chị luôn mạnh khỏe, bình an, gặp nhiều người tốt và có thật nhiều trải nghiệm đáng nhớ.',
      imageUrl: img('1796182778014_2221687585538079098_2221687585538079098_80d60a68b3104e99edccb9ad77a5b3cc.jpg'),
    },
    {
      id: 'mem-sky-2',
      title: 'Một tấm ảnh đẹp',
      date: BIRTHDAY_DATE,
      message: 'Chúc chị sinh nhật vui vẻ! Mong rằng mọi dự định của chị đều thuận lợi và những điều tốt đẹp nhất sẽ luôn đến.',
      imageUrl: img('1796182779307_2221687585538079098_2221687585538079098_aca4c496694dab8ccd76471899314a23.jpg'),
    },
    {
      id: 'mem-sky-3',
      title: 'Ảnh kỷ niệm',
      date: BIRTHDAY_DATE,
      message: 'Chúc chị tuổi mới nhiều sức khỏe, nhiều niềm vui, tiền bạc dư dả và lúc nào cũng giữ được tinh thần lạc quan.',
      imageUrl: img('1796182780603_2221687585538079098_2221687585538079098_15139adb54f34387d709400438588723.jpg'),
    },
    {
      id: 'mem-sky-4',
      title: 'Gửi chị Mai Hiên',
      date: BIRTHDAY_DATE,
      message: 'Sinh nhật vui vẻ nhé chị! Chúc chị luôn hạnh phúc, thành công và được yêu thương thật nhiều.',
      imageUrl: img('1796182784881_2221687585538079098_2221687585538079098_f753cecf0b1ce74d837be6edab99aaaf.jpg'),
    },
    {
      id: 'mem-sky-5',
      title: 'Một lời chúc',
      date: BIRTHDAY_DATE,
      message: 'Chúc chị bước sang tuổi mới với thật nhiều năng lượng tích cực, mọi chuyện đều thuận lợi và ngày càng có nhiều thành tựu mới.',
      imageUrl: img('1796182786221_2221687585538079098_2221687585538079098_524750cea9797de5898d2ca05dbdebb0.jpg'),
    },
  ],
  underwater: [
    {
      id: 'mem-water-1',
      title: 'Ảnh đi chơi',
      date: BIRTHDAY_DATE,
      message: 'Chúc chị tuổi mới nhan sắc thăng hạng, tiền bạc tăng trưởng, cân nặng đứng yên và tuổi tác chỉ là con số!',
      imageUrl: img('1796182787958_2221687585538079098_2221687585538079098_266631c21fffe47a0a01acc6ddc5fd17.jpg'),
    },
    {
      id: 'mem-water-2',
      title: 'Ảnh ngoài trời',
      date: BIRTHDAY_DATE,
      message: 'Chúc chị sinh nhật vui vẻ, tiền vào như nước, tiền ra nhỏ giọt, mua gì cũng không cần nhìn giá!',
      imageUrl: img('1796182789069_2221687585538079098_2221687585538079098_1e2af04601ddc8ef026c1a99479fc727.jpg'),
    },
    {
      id: 'mem-water-3',
      title: 'Một tấm nữa',
      date: BIRTHDAY_DATE,
      message: 'Tuổi mới chúc chị ngày càng trẻ đẹp, lương tăng đều, sếp yêu quý, đồng nghiệp nể phục và deadline tự biến mất!',
      imageUrl: img('1796182790638_2221687585538079098_2221687585538079098_3d2d3ec0ceb3345a6cee8231e65d32b8.jpg'),
    },
    {
      id: 'mem-water-4',
      title: 'Ảnh ở quán',
      date: BIRTHDAY_DATE,
      message: 'Chúc chị thêm tuổi mới nhưng không thêm nếp nhăn, thêm tiền trong ví nhưng không thêm cân trên người!',
      imageUrl: img('1796182792046_2221687585538079098_2221687585538079098_f1503a8276998c88cbfed6907b96ee84.jpg'),
    },
    {
      id: 'mem-water-5',
      title: 'Chúc chị vui',
      date: BIRTHDAY_DATE,
      message: 'Chúc chị tuổi mới ăn không béo, ngủ không muộn, làm không mệt, tiền không thiếu và tình yêu không ế!',
      imageUrl: img('1796182793519_2221687585538079098_2221687585538079098_55b957bd3634ed69b02beb7ced2ba559.jpg'),
    },
  ],
  'cat-island': [
    {
      id: 'mem-cat-1',
      title: 'Ảnh ở Đảo Mèo',
      date: BIRTHDAY_DATE,
      message: 'Sinh nhật vui vẻ! Chúc chị sớm đạt đến cảnh giới: sáng thức dậy không cần báo thức, đi làm không cần deadline và cuối tháng không cần chờ lương!',
      imageUrl: img('1796182794873_2221687585538079098_2221687585538079098_87dbb01657c69de2caf3a75587b5ed33.jpg'),
    },
    {
      id: 'mem-cat-2',
      title: 'Một góc chụp khác',
      date: BIRTHDAY_DATE,
      message: 'Chúc chị tuổi mới xinh đẹp hơn hoa, giàu có hơn đại gia, may mắn hơn người trúng số và đặc biệt là luôn nhớ đến em khi có tiền!',
      imageUrl: img('1796182833148_2221687585538079098_2221687585538079098_f73fa785ff3299d3b691ce81d25c68a1.jpg'),
    },
    {
      id: 'mem-cat-3',
      title: 'Ảnh chân dung',
      date: BIRTHDAY_DATE,
      message: 'Chúc chị càng ngày càng trẻ, càng ngày càng giàu, đi đâu cũng được quý, làm gì cũng thành công. Nói chung là cuộc đời không có nút thắt, chỉ toàn nút thăng tiến!',
      imageUrl: img('1796182833157_2221687585538079098_2221687585538079098_9b10761d016771d2c814ef5bbb60f5dc.jpg'),
    },
    {
      id: 'mem-cat-4',
      title: 'Thêm một tấm đi chơi',
      date: BIRTHDAY_DATE,
      message: 'Chúc chị sinh nhật vui vẻ, sớm mua nhà, mua xe, tài khoản ngân hàng nhiều số 0 và quan trọng là đừng quên lì xì cho em!',
      imageUrl: img('1796182833165_2221687585538079098_2221687585538079098_3b2421ae3f5abd5cf9fda2b5423de13b.jpg'),
    },
    {
      id: 'mem-cat-5',
      title: 'Tấm cuối',
      date: BIRTHDAY_DATE,
      message: 'Chúc mừng sinh nhật chị! Chúc chị tuổi mới bớt nóng tính, bớt tiêu tiền, bớt thức khuya và tăng mạnh số dư tài khoản. Còn xinh đẹp thì cứ giữ nguyên phong độ nhé!',
      imageUrl: img('1796182833175_2221687585538079098_2221687585538079098_23b9d2094a198f4121a1fcbd0ddd3321.jpg'),
    },
  ],
};

export const DEFAULT_SHOWCASE_DATA: LoveShowcaseData = {
  partnerA: 'Em',
  partnerB: 'Mai Hiên',
  headline: '🎂 Happy Birthday Chị Mai Hiên 🎂',
  startDate: BIRTHDAY_DATE,
  letterHeader: 'Happy Birthday',
  letterTitle: 'Gửi chị Mai Hiên yêu quý nhất,',
  letterBody: `Hôm nay là ngày đặc biệt nhất — ngày sinh nhật của chị yêu! Em muốn dành trang này để nói với chị rằng: Cảm ơn chị vì luôn là người tuyệt vời nhất!

Chị là người luôn mạnh mẽ, dịu dàng và đầy yêu thương. Chị luôn biết cách khiến mọi người xung quanh cảm thấy được quan tâm và trân trọng. Với em, chị không chỉ là chị gái — chị là người bạn thân, là chỗ dựa, là nguồn cảm hứng vô tận.

Mỗi khung ảnh đang xoay quanh đây là một lời chúc em gửi đến chị — chúc chị luôn xinh đẹp, luôn hạnh phúc, luôn tỏa sáng rực rỡ như ánh hoàng hôn tím hồng. Chúc chị tuổi mới thêm nhiều niềm vui, thêm nhiều thành công, và mãi mãi rạng ngời!

Em yêu chị nhiều lắm! Happy Birthday chị Mai Hiên! 🎉🎂💕`,
  letterSignature: 'Yêu chị mãi mãi, em của chị. 💖',
  letterFontSize: 15,
  memories: REALM_MEMORIES.heart,
  realmMemories: structuredClone(REALM_MEMORIES),
  milestones: [
    {
      id: 'ms-1',
      date: BIRTHDAY_DATE,
      title: '🎂 Ngày Sinh Nhật Chị Mai Hiên',
      description: 'Ngày đặc biệt nhất trong năm — ngày chị yêu tràn ngập tiếng cười và lời chúc tốt đẹp!',
    },
    {
      id: 'ms-2',
      date: BIRTHDAY_DATE,
      title: '🎁 Thổi Nến & Ước Nguyện',
      description: 'Chị hãy nhắm mắt, ước một điều thật đẹp rồi thổi tắt nến nhé! Chúc mọi điều ước của chị đều thành hiện thực.',
    },
    {
      id: 'ms-3',
      date: BIRTHDAY_DATE,
      title: '📸 Kỷ Niệm Đẹp Nhất',
      description: 'Lưu giữ những khoảnh khắc tuyệt vời nhất trong ngày sinh nhật chị — những nụ cười, những cái ôm, và tình yêu thương.',
    },
    {
      id: 'ms-4',
      date: BIRTHDAY_DATE,
      title: '💫 Tuổi Mới, Hành Trình Mới',
      description: 'Chúc chị bước sang tuổi mới với thật nhiều may mắn, sức khỏe và hạnh phúc. Chị xứng đáng với những điều tốt đẹp nhất!',
    },
  ],
  music: {
    source: 'sunset-box',
    customTrackName: null,
    customTrackSize: null,
    volume: 0.65,
    loop: true,
    heartChimeEnabled: true,
  },
};

export function calculateDaysTogether(startDateIso: string): {
  totalDays: number;
  years: number;
  months: number;
  days: number;
} {
  const parsed = new Date(`${startDateIso}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) {
    return { totalDays: 0, years: 0, months: 0, days: 0 };
  }
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const start = new Date(parsed.getFullYear(), parsed.getMonth(), parsed.getDate());
  const diffMs = today.getTime() - start.getTime();
  const totalDays = Math.max(0, Math.floor(diffMs / (1000 * 60 * 60 * 24)));

  let years = today.getFullYear() - start.getFullYear();
  let months = today.getMonth() - start.getMonth();
  let days = today.getDate() - start.getDate();

  if (days < 0) {
    const prevMonthLastDay = new Date(today.getFullYear(), today.getMonth(), 0).getDate();
    days += prevMonthLastDay;
    months -= 1;
  }
  if (months < 0) {
    months += 12;
    years -= 1;
  }
  if (years < 0) {
    return { totalDays: 0, years: 0, months: 0, days: 0 };
  }

  return { totalDays, years, months, days };
}

export function formatVietnameseDate(isoDate: string): string {
  if (!isoDate) return '';
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  const [y, m, d] = parts;
  return `${d}/${m}/${y}`;
}

export function formatFileSize(bytes: number | null): string {
  if (!bytes || bytes <= 0) return '';
  if (bytes < 1024 * 1024) {
    return `${Math.round(bytes / 1024)} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
