export type Lang = 'en' | 'vi'

/** Thông tin chung của trang: tên app, liên hệ hỗ trợ và ngày cập nhật. */
export const CONFIG = {
  appName: 'PeelPalette',
  contactEmail: 'cindypittman597304@gmail.com',
  contactPhone: '+84385514788',
  issuesUrl: 'https://github.com/MinhNgoc-Ngnm/PeelPalette_Policy/issues',
  lastUpdated: '2026-12-02',
}

export interface Section {
  id: string
  title: string
  /** Đoạn văn. */
  paragraphs?: string[]
  /** Danh sách gạch đầu dòng: [in đậm, mô tả]. */
  items?: [string, string][]
}

export interface Content {
  tagline: string
  title: string
  updatedLabel: string
  summaryTitle: string
  summary: string[]
  tocTitle: string
  sections: Section[]
  contactLabel: string
  issuesLabel: string
  langLabel: string
  topLabel: string
  navPrivacy: string
  navTerms: string
  skip: string
  footer: string
}

const en: Content = {
  tagline: 'Peel stickers from your photos',
  title: 'Privacy Policy',
  updatedLabel: 'Last updated',
  summaryTitle: 'In short',
  summary: [
    'No account or sign-in. We do not collect your name, email or any other personal data.',
    'PeelPalette only sees the photos you pick, and never uploads them anywhere.',
    'Background removal, text and outlines are all made on your iPhone, with no internet connection.',
    'No ads, no analytics, no tracking and no in-app purchases.',
  ],
  tocTitle: 'Contents',
  contactLabel: 'Contact',
  issuesLabel: 'Send feedback on GitHub',
  langLabel: 'Language',
  topLabel: 'Back to top',
  navPrivacy: 'Privacy',
  navTerms: 'Terms',
  skip: 'Skip to content',
  footer: 'All rights reserved.',
  sections: [
    {
      id: 'intro',
      title: 'Introduction',
      paragraphs: [
        'PeelPalette ("the app", "we") is an iPhone app that turns the subject of a photo into a sticker, with a sticker extension for Messages. This policy explains what the app handles, why, and the choices you have. It matches the Privacy section in the app\'s Settings.',
        'By using the app you agree to this policy. If you do not agree, please do not use the app.',
      ],
    },
    {
      id: 'data',
      title: 'Information the app handles',
      items: [
        [
          'Photos you choose',
          'PeelPalette only receives the photos you pick in the iOS photo picker and cannot read the rest of your library, so it never asks for photo library access.',
        ],
        [
          'Camera',
          'The camera turns on only when you choose Take Photo. The picture is used to make a sticker and is not saved to your photo library.',
        ],
        [
          'Stickers and styles',
          'Your stickers, cut-out photos and the styles you save are kept in the app\'s private storage on your iPhone.',
        ],
        [
          'Settings',
          'Your choices, such as the app language and whether you have seen the introduction, are kept on your device.',
        ],
      ],
    },
    {
      id: 'on-device',
      title: 'Processed on your iPhone',
      paragraphs: [
        'Background removal uses Apple\'s Vision framework running on the device. Outlines, shadows, text, meme layouts and PNG files are made on the device too. The app has no servers and does not connect to the internet.',
      ],
    },
    {
      id: 'not-collected',
      title: 'What we do not collect',
      paragraphs: [
        'We do not collect, store, share or sell personal data. The app has no account, no advertising, no third-party analytics or tracking tools, and it does not track you across other apps or websites.',
      ],
    },
    {
      id: 'pack',
      title: 'The PeelPalette sticker pack',
      paragraphs: [
        'Only stickers you add to the pack are copied as PNG files to an area shared with the app\'s Stickers extension, so the Emoji keyboard and Messages can show them. Removing a sticker from the pack, or deleting it, removes that copy.',
      ],
    },
    {
      id: 'sharing',
      title: 'When you share',
      paragraphs: [
        'Stickers leave the app only when you share a PNG or send a sticker in Messages. The app or person that receives it handles the file under their own policy, so please think before you share a sticker made from a photo of someone else.',
      ],
    },
    {
      id: 'storage',
      title: 'Storage and retention',
      paragraphs: [
        'Your data stays on your iPhone until you delete it or delete the app. We keep no copy. If you back up your iPhone to iCloud or a computer, this data may be included in that backup, which Apple or your computer manages.',
      ],
    },
    {
      id: 'choices',
      title: 'Your choices and rights',
      items: [
        ['Camera access', 'You can allow or withdraw camera access at any time in iOS Settings > PeelPalette.'],
        [
          'Delete stickers',
          'Touch and hold a sticker in the Library, then choose Delete. Deleting the app removes all stickers, styles and the sticker pack from this iPhone.',
        ],
        [
          'Your rights',
          'Because we hold no personal data about you, there is usually nothing for us to access, correct or erase. If your local law (such as GDPR or CCPA) gives you rights, contact us and we will help.',
        ],
      ],
    },
    {
      id: 'children',
      title: 'Children',
      paragraphs: [
        'The app does not collect personal information from anyone, including children. Parents can review the app\'s camera access in iOS Settings at any time.',
      ],
    },
    {
      id: 'security',
      title: 'Security',
      paragraphs: [
        'Your data stays on your device and is protected by iOS security features such as the app sandbox and device encryption.',
      ],
    },
    {
      id: 'changes',
      title: 'Changes to this policy',
      paragraphs: [
        'We may update this policy, for example when we add a feature. The date at the top shows the latest version. Significant changes will be noted in the app or on this page.',
      ],
    },
    {
      id: 'contact',
      title: 'Contact us',
      paragraphs: ['If you have questions about this policy or the app, email or call us:'],
    },
  ],
}

const vi: Content = {
  tagline: 'Bóc sticker từ ảnh của bạn',
  title: 'Chính sách quyền riêng tư',
  updatedLabel: 'Cập nhật lần cuối',
  summaryTitle: 'Tóm tắt',
  summary: [
    'Không cần tài khoản hay đăng nhập. Chúng tôi không thu thập tên, email hay bất kỳ dữ liệu cá nhân nào.',
    'PeelPalette chỉ thấy những ảnh bạn chọn và không tải ảnh lên đâu cả.',
    'Tách nền, chữ và viền đều được tạo ngay trên iPhone, không cần Internet.',
    'Không quảng cáo, không phân tích, không theo dõi và không có giao dịch mua trong ứng dụng.',
  ],
  tocTitle: 'Mục lục',
  contactLabel: 'Liên hệ',
  issuesLabel: 'Gửi góp ý trên GitHub',
  langLabel: 'Ngôn ngữ',
  topLabel: 'Lên đầu trang',
  navPrivacy: 'Quyền riêng tư',
  navTerms: 'Điều khoản',
  skip: 'Chuyển đến nội dung',
  footer: 'Bảo lưu mọi quyền.',
  sections: [
    {
      id: 'intro',
      title: 'Giới thiệu',
      paragraphs: [
        'PeelPalette ("ứng dụng", "chúng tôi") là ứng dụng iPhone biến chủ thể trong ảnh thành sticker, kèm tiện ích nhãn dán cho Tin nhắn. Chính sách này giải thích ứng dụng xử lý những gì, vì sao, và bạn có những lựa chọn nào. Nội dung khớp với mục Quyền riêng tư trong Cài đặt của ứng dụng.',
        'Khi dùng ứng dụng, bạn đồng ý với chính sách này. Nếu không đồng ý, vui lòng không dùng ứng dụng.',
      ],
    },
    {
      id: 'data',
      title: 'Thông tin ứng dụng xử lý',
      items: [
        [
          'Ảnh bạn chọn',
          'PeelPalette chỉ nhận những ảnh bạn chọn trong trình chọn ảnh của iOS và không đọc được phần còn lại của thư viện, nên không xin quyền truy cập thư viện ảnh.',
        ],
        [
          'Camera',
          'Camera chỉ bật khi bạn chọn Chụp ảnh. Ảnh chụp chỉ dùng để tạo sticker và không được lưu vào thư viện ảnh.',
        ],
        [
          'Sticker và style',
          'Sticker, ảnh đã tách nền và style bạn lưu nằm trong bộ nhớ riêng của ứng dụng trên iPhone.',
        ],
        [
          'Cài đặt',
          'Lựa chọn của bạn, như ngôn ngữ ứng dụng hay đã xem phần giới thiệu chưa, được lưu trên máy.',
        ],
      ],
    },
    {
      id: 'on-device',
      title: 'Xử lý ngay trên iPhone',
      paragraphs: [
        'Tách nền dùng framework Vision của Apple chạy trên máy. Viền, bóng, chữ, mẫu meme và tệp PNG cũng được tạo trên máy. Ứng dụng không có máy chủ và không kết nối Internet.',
      ],
    },
    {
      id: 'not-collected',
      title: 'Những gì chúng tôi không thu thập',
      paragraphs: [
        'Chúng tôi không thu thập, lưu trữ, chia sẻ hay bán dữ liệu cá nhân. Ứng dụng không có tài khoản, không quảng cáo, không dùng công cụ phân tích hay theo dõi của bên thứ ba, và không theo dõi bạn qua ứng dụng hay trang web khác.',
      ],
    },
    {
      id: 'pack',
      title: 'Bộ nhãn dán PeelPalette',
      paragraphs: [
        'Chỉ sticker bạn thêm vào bộ mới được sao chép thành tệp PNG sang vùng dùng chung với tiện ích Nhãn dán của ứng dụng, để bàn phím Emoji và Tin nhắn hiển thị. Gỡ sticker khỏi bộ hoặc xoá sticker sẽ xoá bản sao này.',
      ],
    },
    {
      id: 'sharing',
      title: 'Khi bạn chia sẻ',
      paragraphs: [
        'Sticker chỉ rời khỏi ứng dụng khi bạn chia sẻ PNG hoặc gửi nhãn dán trong Tin nhắn. Ứng dụng hay người nhận sẽ xử lý tệp theo chính sách của họ, vì vậy hãy cân nhắc trước khi chia sẻ sticker làm từ ảnh của người khác.',
      ],
    },
    {
      id: 'storage',
      title: 'Lưu trữ và thời gian giữ',
      paragraphs: [
        'Dữ liệu nằm trên iPhone cho đến khi bạn xoá hoặc xoá ứng dụng. Chúng tôi không giữ bản sao nào. Nếu bạn sao lưu iPhone lên iCloud hoặc máy tính, dữ liệu này có thể nằm trong bản sao lưu đó, do Apple hoặc máy tính của bạn quản lý.',
      ],
    },
    {
      id: 'choices',
      title: 'Lựa chọn và quyền của bạn',
      items: [
        ['Quyền camera', 'Bạn có thể cho phép hoặc thu hồi quyền camera bất cứ lúc nào tại Cài đặt iOS > PeelPalette.'],
        [
          'Xoá sticker',
          'Chạm và giữ một sticker trong Bộ sưu tập rồi chọn Xoá. Xoá ứng dụng sẽ xoá mọi sticker, style và bộ nhãn dán trên iPhone này.',
        ],
        [
          'Quyền của bạn',
          'Vì chúng tôi không giữ dữ liệu cá nhân của bạn nên thường không có gì để truy cập, sửa hay xoá. Nếu luật nơi bạn ở (như GDPR hoặc CCPA) cho bạn quyền, hãy liên hệ và chúng tôi sẽ hỗ trợ.',
        ],
      ],
    },
    {
      id: 'children',
      title: 'Trẻ em',
      paragraphs: [
        'Ứng dụng không thu thập thông tin cá nhân của bất kỳ ai, kể cả trẻ em. Phụ huynh có thể xem quyền camera của ứng dụng trong Cài đặt iOS bất cứ lúc nào.',
      ],
    },
    {
      id: 'security',
      title: 'Bảo mật',
      paragraphs: [
        'Dữ liệu nằm trên máy và được bảo vệ bởi các tính năng bảo mật của iOS như sandbox ứng dụng và mã hoá thiết bị.',
      ],
    },
    {
      id: 'changes',
      title: 'Thay đổi chính sách',
      paragraphs: [
        'Chúng tôi có thể cập nhật chính sách này, ví dụ khi thêm tính năng. Ngày ở đầu trang cho biết phiên bản mới nhất. Thay đổi quan trọng sẽ được thông báo trong ứng dụng hoặc trên trang này.',
      ],
    },
    {
      id: 'contact',
      title: 'Liên hệ',
      paragraphs: ['Nếu có câu hỏi về chính sách này hoặc về ứng dụng, hãy gửi email hoặc gọi:'],
    },
  ],
}

export const CONTENT: Record<Lang, Content> = { en, vi }
