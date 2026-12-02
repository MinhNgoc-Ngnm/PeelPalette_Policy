import { CONTENT, type Content, type Lang } from './content'

const en: Partial<Content> = {
  tagline: 'The rules for using PeelPalette',
  title: 'Terms of Use',
  summaryTitle: 'In short',
  summary: [
    'PeelPalette is for personal use. You own the photos you use and the stickers you make.',
    'Only use photos you have the right to use, and respect the people in them.',
    'Background removal is automatic and may not always be perfect.',
    'The app has no ads and no in-app purchases.',
  ],
  sections: [
    {
      id: 'accept',
      title: 'Accepting these terms',
      paragraphs: [
        'These Terms of Use ("Terms") govern your use of the PeelPalette app and its Messages sticker extension ("the app", "we"). By downloading or using the app you agree to them and to our Privacy Policy. If you do not agree, do not use the app.',
        'If you are under the age needed to form a binding contract where you live, a parent or guardian must accept these Terms for you.',
      ],
    },
    {
      id: 'license',
      title: 'License to use the app',
      paragraphs: [
        'We give you a limited, personal, non-exclusive, non-transferable, revocable license to install and use the app on Apple devices that you own or control, under the Usage Rules of the Apple Media Services Terms. You may not copy, modify, reverse engineer, sell, rent or sublicense the app, except where the law allows it.',
      ],
    },
    {
      id: 'content',
      title: 'Your photos and stickers',
      paragraphs: [
        'You own your photos and the stickers you make. They are created and stored on your device and we never receive them, so we claim no rights over them. You are responsible for what you create and share, and for having the rights and any consent you need from people shown in your photos.',
      ],
    },
    {
      id: 'use',
      title: 'Acceptable use',
      paragraphs: ['You agree not to use the app to:'],
      items: [
        ['Break the law', 'Violate any law or the rights of others, including copyright and image rights.'],
        [
          'Harm people',
          'Make or share stickers that harass, bully, threaten, defame or demean someone, or that sexualise minors.',
        ],
        ['Deceive', 'Create stickers meant to impersonate someone or to mislead people.'],
        ['Harm the app', 'Interfere with, attack or bypass the security of the app.'],
      ],
    },
    {
      id: 'accuracy',
      title: 'Automatic background removal',
      paragraphs: [
        'The app finds subjects with Apple\'s Vision framework. Results depend on the photo and may miss parts of the subject or keep part of the background. You can crop and try again, but we do not promise a perfect cut-out.',
      ],
    },
    {
      id: 'ip',
      title: 'Intellectual property',
      paragraphs: [
        'The app, its design, sample stickers, props, meme layouts, icons, code and text belong to us or our licensors and are protected by law. You may use the sample stickers and props inside the stickers you make for personal use. These Terms give you no other ownership of them.',
      ],
    },
    {
      id: 'disclaimer',
      title: 'Disclaimer',
      paragraphs: [
        'The app is provided "as is" and "as available", without promises that it will be error-free or uninterrupted. To the extent the law allows, we disclaim all warranties, express or implied, including fitness for a particular purpose.',
      ],
    },
    {
      id: 'liability',
      title: 'Limit of liability',
      paragraphs: [
        'To the extent the law allows, we are not liable for indirect, incidental or consequential loss, or for loss of data, profit or opportunity, arising from your use of the app. Keep your own copies of stickers that matter to you. Nothing in these Terms limits liability that cannot be limited by law, and your legal rights as a consumer remain.',
      ],
    },
    {
      id: 'termination',
      title: 'Ending use',
      paragraphs: [
        'You may stop using the app at any time by deleting it. We may suspend or end your access if you seriously break these Terms. Sections that by nature should continue (such as ownership, disclaimer and liability) continue after that.',
      ],
    },
    {
      id: 'apple',
      title: 'Apple',
      paragraphs: [
        'These Terms are between you and us, not Apple. Apple has no duty to provide support or maintenance for the app. If the app fails to meet a warranty, you may tell Apple to refund the purchase price, and Apple has no other warranty duty. We, not Apple, handle claims about the app, including product liability, legal compliance and intellectual property claims. Apple and its subsidiaries are third-party beneficiaries of these Terms and may enforce them against you. You confirm that you are not in a country under a US embargo or on a US list of restricted parties.',
      ],
    },
    {
      id: 'law',
      title: 'Governing law',
      paragraphs: [
        'These Terms are governed by the laws of Vietnam, without regard to conflict-of-law rules. Courts in Vietnam have jurisdiction, but this does not remove mandatory consumer rights you have under the laws of the place where you live.',
      ],
    },
    {
      id: 'changes',
      title: 'Changes to these terms',
      paragraphs: [
        'We may update these Terms, for example when we add features. The date at the top shows the latest version. If you keep using the app after a change, you accept the new Terms. We will highlight significant changes in the app or on this page.',
      ],
    },
    {
      id: 'contact',
      title: 'Contact us',
      paragraphs: ['If you have questions about these Terms, email or call us:'],
    },
  ],
}

const vi: Partial<Content> = {
  tagline: 'Quy tắc khi sử dụng PeelPalette',
  title: 'Điều khoản sử dụng',
  summaryTitle: 'Tóm tắt',
  summary: [
    'PeelPalette dùng cho mục đích cá nhân. Ảnh bạn dùng và sticker bạn tạo thuộc về bạn.',
    'Chỉ dùng ảnh bạn có quyền sử dụng và tôn trọng người xuất hiện trong ảnh.',
    'Tách nền là tự động nên không phải lúc nào cũng hoàn hảo.',
    'Ứng dụng không có quảng cáo và không có giao dịch mua trong ứng dụng.',
  ],
  sections: [
    {
      id: 'accept',
      title: 'Chấp nhận điều khoản',
      paragraphs: [
        'Điều khoản sử dụng này ("Điều khoản") điều chỉnh việc bạn dùng ứng dụng PeelPalette và tiện ích nhãn dán trong Tin nhắn ("ứng dụng", "chúng tôi"). Khi tải hoặc dùng ứng dụng, bạn đồng ý với Điều khoản này và Chính sách quyền riêng tư. Nếu không đồng ý, vui lòng không dùng ứng dụng.',
        'Nếu bạn chưa đủ tuổi giao kết hợp đồng theo luật nơi bạn sống, cha mẹ hoặc người giám hộ cần chấp nhận Điều khoản này thay bạn.',
      ],
    },
    {
      id: 'license',
      title: 'Giấy phép sử dụng',
      paragraphs: [
        'Chúng tôi cấp cho bạn giấy phép có giới hạn, cá nhân, không độc quyền, không chuyển nhượng và có thể thu hồi để cài đặt và dùng ứng dụng trên thiết bị Apple do bạn sở hữu hoặc kiểm soát, theo Quy tắc sử dụng trong Điều khoản Dịch vụ Phương tiện của Apple. Bạn không được sao chép, sửa đổi, dịch ngược, bán, cho thuê hay cấp phép lại ứng dụng, trừ khi luật cho phép.',
      ],
    },
    {
      id: 'content',
      title: 'Ảnh và sticker của bạn',
      paragraphs: [
        'Ảnh và sticker bạn tạo thuộc về bạn. Chúng được tạo và lưu trên máy của bạn, chúng tôi không nhận được nên không đòi quyền nào đối với chúng. Bạn chịu trách nhiệm về những gì mình tạo và chia sẻ, và về việc có quyền cũng như sự đồng ý cần thiết của người xuất hiện trong ảnh.',
      ],
    },
    {
      id: 'use',
      title: 'Sử dụng hợp lệ',
      paragraphs: ['Bạn đồng ý không dùng ứng dụng để:'],
      items: [
        ['Vi phạm pháp luật', 'Vi phạm pháp luật hoặc quyền của người khác, kể cả bản quyền và quyền hình ảnh.'],
        [
          'Gây tổn hại cho người khác',
          'Tạo hoặc chia sẻ sticker quấy rối, bắt nạt, đe doạ, bôi nhọ, hạ thấp người khác, hoặc tình dục hoá trẻ vị thành niên.',
        ],
        ['Đánh lừa', 'Tạo sticker nhằm mạo danh ai đó hoặc gây hiểu lầm.'],
        ['Gây hại cho ứng dụng', 'Can thiệp, tấn công hoặc vượt qua cơ chế bảo mật của ứng dụng.'],
      ],
    },
    {
      id: 'accuracy',
      title: 'Tách nền tự động',
      paragraphs: [
        'Ứng dụng tìm chủ thể bằng framework Vision của Apple. Kết quả phụ thuộc vào ảnh và có thể thiếu một phần chủ thể hoặc giữ lại một phần nền. Bạn có thể cắt ảnh và thử lại, nhưng chúng tôi không cam kết kết quả luôn hoàn hảo.',
      ],
    },
    {
      id: 'ip',
      title: 'Sở hữu trí tuệ',
      paragraphs: [
        'Ứng dụng, thiết kế, sticker mẫu, đạo cụ, mẫu meme, biểu tượng, mã nguồn và văn bản thuộc về chúng tôi hoặc bên cấp phép và được pháp luật bảo vệ. Bạn được dùng sticker mẫu và đạo cụ trong sticker mình tạo cho mục đích cá nhân. Điều khoản này không trao cho bạn quyền sở hữu nào khác đối với chúng.',
      ],
    },
    {
      id: 'disclaimer',
      title: 'Miễn trừ',
      paragraphs: [
        'Ứng dụng được cung cấp "nguyên trạng" và "theo khả năng sẵn có", không cam kết không có lỗi hay không gián đoạn. Trong phạm vi luật cho phép, chúng tôi từ chối mọi bảo đảm, rõ ràng hay ngầm định, kể cả sự phù hợp cho một mục đích cụ thể.',
      ],
    },
    {
      id: 'liability',
      title: 'Giới hạn trách nhiệm',
      paragraphs: [
        'Trong phạm vi luật cho phép, chúng tôi không chịu trách nhiệm về thiệt hại gián tiếp, ngẫu nhiên hay hệ quả, hoặc mất dữ liệu, lợi nhuận, cơ hội, phát sinh từ việc bạn dùng ứng dụng. Hãy tự giữ bản sao của những sticker quan trọng với bạn. Không điều nào trong Điều khoản này giới hạn trách nhiệm mà luật không cho phép giới hạn, và quyền người tiêu dùng của bạn vẫn được giữ nguyên.',
      ],
    },
    {
      id: 'termination',
      title: 'Chấm dứt sử dụng',
      paragraphs: [
        'Bạn có thể ngừng dùng ứng dụng bất cứ lúc nào bằng cách xoá nó. Chúng tôi có thể tạm ngừng hoặc chấm dứt quyền truy cập của bạn nếu bạn vi phạm nghiêm trọng Điều khoản này. Các mục có bản chất cần tiếp tục (như sở hữu, miễn trừ và trách nhiệm) vẫn có hiệu lực sau đó.',
      ],
    },
    {
      id: 'apple',
      title: 'Apple',
      paragraphs: [
        'Điều khoản này là giữa bạn và chúng tôi, không phải Apple. Apple không có nghĩa vụ hỗ trợ hay bảo trì ứng dụng. Nếu ứng dụng không đáp ứng một bảo đảm, bạn có thể yêu cầu Apple hoàn lại giá mua, và Apple không có nghĩa vụ bảo hành nào khác. Chúng tôi, không phải Apple, xử lý các khiếu nại về ứng dụng, gồm trách nhiệm sản phẩm, tuân thủ pháp luật và sở hữu trí tuệ. Apple và các công ty con là bên thụ hưởng thứ ba của Điều khoản này và có thể thực thi chúng đối với bạn. Bạn xác nhận mình không ở quốc gia bị Hoa Kỳ cấm vận hay nằm trong danh sách bên bị hạn chế của Hoa Kỳ.',
      ],
    },
    {
      id: 'law',
      title: 'Luật áp dụng',
      paragraphs: [
        'Điều khoản này chịu sự điều chỉnh của pháp luật Việt Nam, không áp dụng quy tắc xung đột pháp luật. Toà án tại Việt Nam có thẩm quyền, nhưng điều này không loại bỏ các quyền bắt buộc của người tiêu dùng theo luật nơi bạn sinh sống.',
      ],
    },
    {
      id: 'changes',
      title: 'Thay đổi điều khoản',
      paragraphs: [
        'Chúng tôi có thể cập nhật Điều khoản này, ví dụ khi thêm tính năng. Ngày ở đầu trang cho biết phiên bản mới nhất. Nếu bạn tiếp tục dùng ứng dụng sau thay đổi, bạn chấp nhận Điều khoản mới. Thay đổi quan trọng sẽ được nêu rõ trong ứng dụng hoặc trên trang này.',
      ],
    },
    {
      id: 'contact',
      title: 'Liên hệ',
      paragraphs: ['Nếu có câu hỏi về Điều khoản này, hãy gửi email hoặc gọi:'],
    },
  ],
}

export const TERMS: Record<Lang, Content> = {
  en: { ...CONTENT.en, ...en },
  vi: { ...CONTENT.vi, ...vi },
}
