// SVABHĀVA — toàn bộ chữ của site.
// Sửa chữ ở đây rồi chạy `node build.mjs`. Đừng sửa thẳng file HTML: build sẽ ghi đè.
//
// Mỗi câu là một cặp { vi, en }. Tiếng Việt là chính, tiếng Anh đặt nhỏ bên dưới.
// Chữ trong file này lấy từ bản J gửi sáng 22.12, giữ nguyên văn.
// Chỗ nào J chưa cho thông tin thì để trống bằng gap() — không tự viết vào.

export const S = {
  // ── Bìa ─────────────────────────────────────────────────────
  bia: {
    nhan: 'CAFE STUDIO',
    trai: { chu: 'hiện diện', en: 'quiet presence' },
    phai: { chu: 'tự thân', en: 'self expression' },
    doan: {
      vi: [
        'Không hướng dẫn bạn phải sống thế nào, thở ra sao hay vẽ cho đẹp.',
        'Đây là một góc nhỏ chậm rãi để bạn tự lắng nghe mình,',
        'giữ sự chú tâm ngay trong đời sống hằng ngày,',
        'và để mọi biểu đạt tự thân được diễn ra tự nhiên.',
      ],
      en: 'Not here to guide how you should live, breathe, or draw to a standard. A quiet space to listen to yourself, stay present in everyday life, and let self-expression unfold naturally.',
    },
  },

  // ── Thanh trên ───────────────────────────────────────────────
  nav: [
    { href: '#cua-vao', vi: 'Tiền Sảnh', en: 'Threshold' },
    { href: '#tong-the', vi: 'Tổng thể', en: 'Whole picture' },
    { href: '#quay-thien', vi: 'Phòng Thiền', en: 'Stillness' },
    { href: '#ban-bieu-dat', vi: 'Bàn Biểu Đạt', en: 'The Table' },
    { href: '#goc-bep', vi: 'Góc Bếp', en: 'Tea & Earth' },
    { href: '#ngoi-rieng', vi: '1:1', en: 'Private' },
  ],

  // ── 01. Cửa vào ──────────────────────────────────────────────
  cuaVao: {
    so: '01',
    nhan: { vi: 'Tiền Sảnh', en: 'The Threshold' },
    cau: {
      vi: 'Vào đây để ngồi xuống một lát và gọi tên điều đang làm bạn khó bắt đầu.',
      en: 'Come in to sit for a moment and name what makes beginning hard.',
    },
    bienHieu: {
      vi: 'Không cần mang theo gì, cũng không cần hiểu trước.',
      en: 'Nothing to bring, nothing to understand first.',
    },
    eyebrow: {
      vi: 'Cafe Studio Online · Thiền trong thực tại & biểu đạt tự thân',
      en: 'Cafe Studio Online · everyday presence & self-expression',
    },
    h1: {
      vi: 'Bạn không cần biết thêm thật nhiều để quay về với chính mình.',
      en: 'You don’t need to know more to return to yourself.',
    },
    mo: [
      {
        vi: 'Chào bạn. Nếu hôm nay bạn vừa đi qua một ngày nhiều tiếng ồn, nhiều suy nghĩ hoặc hơi mệt trong người, hãy cứ ngồi xuống đây trước đã. Đây là một góc nhỏ mang nhịp thở chậm, nơi chúng ta quay về những điều rất căn bản.',
        en: 'Welcome. If today has felt loud, heavy, or simply tiring, take a moment to sit down here first. This is a slow space for returning to simple, grounded things.',
      },
    ],
    cta1: { vi: 'Bắt đầu từ một phút dừng lại', en: 'Start with a quiet pause', href: '#quay-thien' },
    cta2: { vi: 'Xem bức tranh tổng thể', en: 'See the whole picture', href: '#tong-the' },
    gutMac: {
      tieuDe: {
        vi: 'Vì sao nhiều người vẫn khó bắt đầu — hoặc sớm rời bỏ?',
        en: 'Why so many of us struggle to begin — or quietly drift away',
      },
      muc: [
        {
          so: '01',
          ten: { vi: 'Nghĩ rằng phải “học” đủ kiến thức trước khi bắt đầu', en: 'Thinking you must study enough first' },
          than: {
            vi: 'Người ta thường chờ mình hiểu hết lý thuyết, đúng phương pháp, đúng tư thế rồi mới dám thử. Khi việc quay về biến thành một môn học, sự tự nhiên mất đi từ trước khi kịp bắt đầu.',
            en: 'Waiting until you know enough theory, method, or “right posture” makes a natural return feel like a test before you even begin.',
          },
        },
        {
          so: '02',
          ten: { vi: 'Xa cách với người hướng dẫn', en: 'Distance from the guide' },
          than: {
            vi: 'Khi người dẫn nói quá hay, làm mẫu quá chuẩn và đứng như một hình mẫu để noi theo, ta dễ thấy mình nhỏ bé hoặc “làm sai”. Thay vì quay về bên trong, ta lại mải nhìn ra ngoài.',
            en: 'When a guide feels like a polished ideal to live up to, attention drifts outward instead of coming home within.',
          },
        },
        {
          so: '03',
          ten: { vi: 'Thiền tách rời khỏi thực tại hằng ngày', en: 'Meditation set apart from daily life' },
          than: {
            vi: 'Nếu sự tĩnh lặng chỉ giữ được trong phòng yên tĩnh và lúc rảnh rỗi, thì khi bước vào cuộc sống thật với áp lực, công việc và những ngày thiếu ngủ, mọi thứ lại đứt gãy.',
            en: 'If stillness only survives in quiet rooms and spare hours, it breaks the moment ordinary life gets busy or heavy.',
          },
        },
        {
          so: '04',
          ten: { vi: 'Lo mình không đủ thời gian hay năng lực', en: 'Worrying there is not enough time or ability' },
          than: {
            vi: 'Cảm giác bận rộn, ngày năng lượng thấp, hay nghĩ “mình không biết vẽ, không ngồi yên nổi, không đủ khả năng” khiến ta tự khép cửa với chính mình.',
            en: 'Busy days, low-energy moments, and quiet doubts like “I can’t draw” or “I can’t sit still” keep us putting ourselves off.',
          },
        },
      ],
      chuyen: {
        tieuDe: { vi: 'Ở đây, chúng ta làm ngược lại', en: 'Here, we turn that upside down' },
        than: {
          vi: 'Mình không đứng trước bạn để dạy phải thở thế nào, vẽ ra sao, hay sống đúng chuẩn. Mình chỉ giữ một không gian đủ an toàn để bạn tự nghe mình, tự thử những điều đơn giản nhất, và chạm vào thiền ngay trong đời sống thật của bạn.',
          en: 'I’m not here to teach you how to breathe, draw, or live the “right” way. I simply hold a quiet, safe space for you to listen to yourself, try simple things, and practice presence right inside everyday life.',
        },
      },
    },
  },

  // ── 02. Bức tranh tổng thể ───────────────────────────────────
  tongThe: {
    so: '02',
    nhan: { vi: 'Bức tranh tổng thể', en: 'The Whole Picture' },
    cau: {
      vi: 'Nhìn cả căn nhà một lượt, trước khi bước vào từng phòng.',
      en: 'See the whole house at once, before stepping into any room.',
    },
    bienHieu: {
      vi: 'Không cần đọc hết một lượt.',
      en: 'No need to read it all at once.',
    },
    h2: { vi: 'Cách chúng ta làm việc', en: 'How we work' },
    mo: {
      vi: 'Đây không phải là một lớp học kỹ thuật hay một nơi chữa lành mang tính thần bí. Đây là một thực hành chăm sóc và biểu đạt tự thân độc lập, nơi mình dùng sự tỉnh thức, khoa học thường thức về cơ thể, thiên nhiên và nghệ thuật tối giản để đồng hành cùng bạn quay về nhịp sống căn bản nhất.',
      en: 'An independent personal wellbeing practice — bringing together everyday mindfulness, grounded self-awareness, nature, and simple creative expression to help you return to your own rhythm.',
    },
    trich: {
      vi: 'Chúng ta không dạy một người phải chuyển động, phải cảm nhận hay phải biểu đạt như thế nào. Chúng ta tạo ra một không gian để họ lắng nghe, khám phá và tìm thấy chuyển động của riêng mình.',
      en: 'We do not teach people how to move, feel or express themselves. We create space for them to listen, discover and move in their own way.',
    },
    truCot: {
      tieuDe: { vi: 'Bốn trụ cột thực hành', en: 'What lives here — four pillars' },
      mo: {
        vi: 'Các hoạt động có thể đứng riêng hoặc đan xen tự nhiên tùy theo điều bạn đang cần ở thời điểm đó.',
        en: 'These can stand alone or weave together, depending on what you need at the time.',
      },
      muc: [
        {
          so: '01',
          ten: { vi: 'Thiền & hiện diện hằng ngày', en: 'Daily Meditation & Presence' },
          phu: { vi: 'Trục chính', en: 'The main axis' },
          than: {
            vi: 'Dẫn thiền ngắn và thực hành giữ sự chú tâm ngay trong sinh hoạt thường ngày: ăn, đi, thở, nghỉ, đối diện căng thẳng.',
            en: 'Short guided meditation and keeping attention inside ordinary life: eating, walking, breathing, resting, meeting tension.',
          },
          khong: {
            vi: 'Không ép tâm trí trống rỗng hay ngồi lâu theo khuôn mẫu.',
            en: 'No forcing a blank mind, no sitting for hours to match a template.',
          },
        },
        {
          so: '02',
          ten: { vi: 'Nói ra & chuyển động tự thân', en: 'Speak Out & Self-Movement' },
          than: {
            vi: 'Nói ra điều đang giữ bên trong; cất giọng, ngân nga hoặc chuyển động tự thân theo nhịp thật của cơ thể.',
            en: 'Voicing what is held inside; humming, sounding, or moving to the body’s own rhythm.',
          },
          khong: {
            vi: 'Không dạy kỹ thuật nói, không biên đạo hay tập theo động tác mẫu.',
            en: 'No speaking technique, no choreography, no model movements to copy.',
          },
        },
        {
          so: '03',
          ten: { vi: 'Biểu đạt sáng tạo', en: 'Creative Expression' },
          phu: { vi: 'Vẽ & viết', en: 'Art & writing' },
          than: {
            vi: 'Vẽ bịt mắt, vẽ vô định, viết thô không sửa câu chữ để cảm xúc có lối ra rõ ràng.',
            en: 'Blindfolded drawing, unstructured drawing, raw writing left unedited — so feeling has a clear way out.',
          },
          khong: {
            vi: 'Không chấm đẹp xấu, không đòi hỏi năng khiếu hay thành phẩm.',
            en: 'No grading for beauty, no requirement of talent or a finished piece.',
          },
        },
        {
          so: '04',
          ten: { vi: 'Dưỡng chất & thiên nhiên', en: 'Nourishment & Nature' },
          than: {
            vi: 'Kết nối lại với thực phẩm lành mạnh, bữa ăn giản dị và thiên nhiên quanh mình.',
            en: 'Reconnecting with wholesome food, simple meals, and the nature close by.',
          },
          khong: {
            vi: 'Không áp đặt chế độ ăn kiêng cứng nhắc hay giáo điều.',
            en: 'No rigid diets, no doctrine.',
          },
        },
      ],
    },
    doiTuong: {
      tieuDe: { vi: 'Đối tượng đồng hành', en: 'Who it’s for' },
      muc: [
        {
          ten: { vi: 'Phụ nữ', en: 'Women' },
          than: {
            vi: 'Không gian chậm để lắng nghe lại cơ thể, cảm xúc và nhu cầu thật của mình.',
            en: 'A slower space to listen again to your body, your feelings, and what you actually need.',
          },
        },
        {
          ten: { vi: 'Người lớn', en: 'Adults' },
          than: {
            vi: 'Khoảng dừng giữa áp lực công việc và đời sống để tìm lại sự rõ ràng, cân bằng.',
            en: 'A pause between work pressure and daily life, to find clarity and balance again.',
          },
        },
        {
          ten: { vi: 'Trẻ em', en: 'Children' },
          than: {
            vi: 'Hoạt động sáng tạo, kể chuyện và nhận diện cảm xúc nhẹ nhàng theo độ tuổi, có sự trao đổi và đồng hành cùng phụ huynh.',
            en: 'Creative activity, storytelling and gentle feeling-awareness suited to the child’s age, with parents involved and informed.',
          },
        },
      ],
    },
    ranhGioi: {
      tieuDe: { vi: 'Cách chúng ta giữ sự chỉn chu & ranh giới', en: 'Boundaries & grounding' },
      muc: [
        {
          ten: { vi: 'Không làm thay bạn', en: 'I don’t do it for you' },
          than: {
            vi: 'Mình không đứng ở vai trò “người sửa chữa” hay “người chỉ đường tối thượng”. Mình giữ khung thời gian, nhịp dẫn và sự hiện diện đủ vững để bạn tự lắng nghe và tự bước.',
            en: 'I don’t stand as a fixer or an ultimate guide. I hold the time, the pace and a steady presence, so you can listen and move on your own.',
          },
        },
        {
          ten: { vi: 'Rõ ràng về phạm vi', en: 'Clear about scope' },
          than: {
            vi: 'Các buổi đồng hành ở giai đoạn này là hoạt động wellbeing, thiền ứng dụng và biểu đạt sáng tạo, không thay thế trị liệu tâm lý lâm sàng hay chẩn đoán y khoa.',
            en: 'Sessions at this stage are wellbeing practice, applied meditation and creative expression. They do not replace clinical psychological therapy or medical diagnosis.',
          },
        },
        {
          ten: { vi: 'Đi từng bước có trách nhiệm', en: 'Moving one step at a time' },
          than: {
            vi: 'Hiện tại mình chỉ nhận làm việc 1:1 với số lượng vừa đủ để giữ chất lượng và sự tĩnh tại cho từng buổi gặp.',
            en: 'For now I take on 1:1 work in small enough numbers to keep the quality and quiet of each session.',
          },
        },
      ],
    },
    loTrinh: {
      tieuDe: { vi: 'Lộ trình phát triển', en: 'Where this is growing' },
      muc: [
        {
          so: '01',
          ten: { vi: 'Hiện tại', en: 'Now' },
          than: {
            vi: 'Cafe Studio Online & các buổi đồng hành 1:1 tinh gọn, song ngữ Việt – Anh.',
            en: 'Cafe Studio Online and lean 1:1 sessions, in Vietnamese and English.',
          },
        },
        {
          so: '02',
          ten: { vi: 'Chặng tiếp theo', en: 'Next year' },
          than: {
            vi: 'Một không gian Cafe & Studio offline mộc mạc, nơi có thức ăn và nước uống nuôi dưỡng, và một góc studio nhỏ để thực hành những điều căn bản này.',
            en: 'A plain cafe-and-studio space offline, with nourishing food and drink, and a small studio corner to practise these basics.',
          },
        },
        {
          so: '03',
          ten: { vi: 'Về sau', en: 'Later' },
          than: {
            vi: 'Mở rộng các buổi thực hành nhóm nhỏ khi nền tảng kiến thức, chứng chỉ và vận hành đã chín.',
            en: 'Small group practice, once the foundation, certificates and operations are ready.',
          },
        },
      ],
    },
  },

  // ── 03. Phòng Thiền & Thực Tại ───────────────────────────────
  quayThien: {
    so: '03',
    nhan: { vi: 'Phòng Thiền & Thực Tại', en: 'The Stillness Room' },
    cau: {
      vi: 'Nghe một bài dẫn ngắn, hoặc chỉ ngồi với một ngụm nước ấm.',
      en: 'Listen to a short guided pause, or just sit with a warm sip.',
    },
    bienHieu: {
      vi: 'Không cần ngồi thẳng, cũng không cần làm cho tâm trí trống rỗng.',
      en: 'No straight posture, no emptying the mind.',
    },
    h2: { vi: 'Thiền ở đây là chạm vào đời sống thật.', en: 'Meditation here touches ordinary life.' },
    mo: {
      vi: 'Thiền ở đây không phải là cố ép tâm trí trống rỗng hay ngồi thật lâu cho giống ai. Đó là tập nhận biết những gì đang diễn ra ngay lúc này, và mang sự chú tâm đó đi cùng vào từng việc nhỏ mỗi ngày.',
      en: 'Meditation here isn’t about forcing a blank mind or sitting for hours. It’s about noticing what is here right now, and carrying that gentle awareness into small everyday moments.',
    },
    chon: { vi: 'Ba đoạn dẫn ngắn', en: 'Three short guidances' },
    chonGhiChu: {
      vi: 'Dấu ... là chỗ dừng lại vài giây, đủ để cảm nhận điều vừa đọc.',
      en: 'The ... marks a few seconds of quiet, long enough to feel what you just read.',
    },
    moToanVan: { vi: 'Đọc toàn văn', en: 'Read the full text' },
    danhCho: { vi: 'Dành cho', en: 'For' },
    bai: [
      {
        so: '01',
        ten: { vi: 'Một Ngụm Nước Ấm Giữa Ngày', en: 'A Warm Sip Midday' },
        thoiLuong: { vi: 'Khoảng 3 phút', en: 'About 3 minutes' },
        danhCho: {
          vi: 'Lúc chuyển giao giữa hai việc, lúc đầu óc đang chạy nhanh hoặc vừa mở máy tính, điện thoại.',
          en: 'Between two tasks, when the mind is racing, or just after opening a screen.',
        },
        vi: [
          'Hãy giữ một ly nước ấm trong tay, hoặc đơn giản là đặt hai tay lên bàn. Bạn không cần ngồi thẳng tắp hay nhắm mắt nếu thấy chưa thoải mái... chỉ cần hạ vai xuống một chút.',
          'Cảm nhận hơi ấm chạm vào lòng bàn tay. Hơi ấm đó đang lan ra mức nào... có chỗ nào đang hơi lạnh hoặc đang gồng lên không?',
          'Đưa ly nước lên gần miệng. Ngửi nhẹ xem có mùi gì không... rồi nhấp một ngụm nhỏ. Không cần uống vội. Cảm nhận nước đi qua môi, qua cổ họng, xuống ngực...',
          'Chỉ vậy thôi. Một ngụm nước, một khoảng dừng ngắn. Khi đặt ly xuống, bạn có thể bước tiếp với một nhịp chậm hơn một chút.',
        ],
        en: [
          'Hold a warm cup in your hands, or simply rest both palms on the table. You don’t need a rigid posture or closed eyes if that doesn’t feel right... just let your shoulders drop a little.',
          'Notice the warmth touching your palms. How far does that warmth reach... is anything feeling cool or tight right now?',
          'Bring the cup close to your lips. Notice if there’s any scent... then take a small sip. No rush. Feel the warmth along your lips, down your throat, into your chest...',
          'Just that. One sip, a brief pause. When you set the cup down, you can move into the next moment a touch more gently.',
        ],
      },
      {
        so: '02',
        ten: { vi: 'Đi Vài Bước Trong Thực Tại', en: 'A Few Steps in Ordinary Space' },
        thoiLuong: { vi: 'Khoảng 4 phút', en: 'About 4 minutes' },
        danhCho: {
          vi: 'Lúc đi từ phòng này sang phòng khác, đi ra ban công, hoặc bước vài chục bước ngoài sân, ngoài đường.',
          en: 'Walking from one room to another, out to a balcony, or a few dozen steps outside.',
        },
        vi: [
          'Bạn không cần đi tìm một khu vườn yên tĩnh. Ngay cả khi đang đi trong nhà, hành lang, hay một con đường có tiếng xe cộ... bạn vẫn có thể ở lại với từng bước chân.',
          'Bắt đầu bước chậm hơn bình thường một nhịp. Cảm nhận gót chân chạm mặt sàn hay mặt đất... rồi trọng lượng chuyển dần về mũi chân.',
          'Nếu có tiếng ồn xung quanh — tiếng quạt, tiếng nói chuyện, tiếng còi xe — hãy thử nghe chúng như những âm thanh đi ngang qua, không cần gắn nhãn hay khó chịu.',
          'Gió hoặc không khí đang chạm vào da mặt, cánh tay bạn ra sao... mát, ấm, hay hơi khô?',
          'Đi thêm vài bước nữa, theo nhịp thật của cơ thể hôm nay. Không cần đi tới đâu cả... chỉ cần đi cùng chính mình trong vài phút này.',
        ],
        en: [
          'You don’t need a quiet garden to begin. Even walking down a hallway, across a room, or along a busy street... you can stay with your steps as they are.',
          'Begin walking just a touch slower than usual. Notice the heel meeting the floor or ground... then weight shifting toward the toes.',
          'If there are sounds around you — a fan, voices, passing traffic — let them be sounds moving by, without fighting them or needing them to stop.',
          'Notice how the air feels against your face or arms... cool, warm, or still.',
          'Take a few more steps at the pace your body actually has today. Nowhere to arrive at... just being with yourself for these few minutes.',
        ],
      },
      {
        so: '03',
        ten: { vi: 'Ở Lại Với Cơ Thể Lúc Mệt Hoặc Căng', en: 'Staying With a Tired or Tense Body' },
        thoiLuong: { vi: 'Khoảng 4–5 phút', en: 'About 4–5 minutes' },
        danhCho: {
          vi: 'Những ngày cơ thể nặng nề, đau mỏi, thiếu ngủ, hoặc tâm trí đang căng như dây đàn.',
          en: 'Days when the body feels heavy or achy, after too little sleep, or when the mind is strung tight.',
        },
        vi: [
          'Khi cơ thể đang mệt hoặc căng, ta thường có thói quen cố gắng gồng lên cho xong việc, hoặc trách mình sao hôm nay thiếu sức thế. Hôm nay, thử không vội đẩy nó đi.',
          'Hãy để ý xem cơ thể đang nặng hoặc căng ở đâu nhất lúc này... có thể là vùng trán, hàm, vai gáy, lưng, hay bụng.',
          'Thở ra một hơi dài hơn bình thường một chút — không cần hít thật sâu, chỉ cần nhả bớt lực ở chỗ đang siết lại.',
          'Nếu chỗ đó vẫn còn đau hay mỏi, cũng không sao. Bạn không cần làm cho nó biến mất ngay lập tức; chỉ cần thừa nhận rằng: “À, chỗ này đang mệt thật.”',
          'Ở lại với sự thật của cơ thể thêm vài nhịp thở nữa... nhẹ nhàng, không phán xét, đúng như nó đang là.',
        ],
        en: [
          'When the body feels tired or tight, we often push through to get things done, or quietly fault ourselves for running low. Today, try not to rush it away.',
          'Notice where your body feels heaviest or most held right now... maybe the brow, jaw, shoulders, back, or belly.',
          'Let out a slightly longer exhale — no need for a big breath in, just soften a little where you’ve been bracing.',
          'If there’s still ache or tension there, that’s okay too. You don’t have to make it disappear right away; simply acknowledge: “This part is tired right now.”',
          'Stay with what your body actually feels for a few more breaths... gently, without judgment, just as it is.',
        ],
      },
    ],
    player: {
      ten: { vi: 'Bản ghi âm bài này', en: 'The recording for this one' },
      cho: { vi: 'Chưa có file ghi âm', en: 'No recording yet' },
      ghiChu: {
        vi: 'Mỗi bài có một khung nghe riêng, đã dựng sẵn nhưng chưa có file thật nên nút phát đang khoá. J thu âm xong thì thay vào.',
        en: 'Each guidance has its own player, built and waiting. With no real file yet the play button stays locked; it opens once the recording exists.',
      },
    },
  },

  // ── 04. Bàn Biểu Đạt Tự Thân ────────────────────────────────
  banBieuDat: {
    so: '04',
    nhan: { vi: 'Bàn Biểu Đạt Tự Thân', en: 'The Unfinished Table' },
    cau: {
      vi: 'Nói ra, vẽ bừa, viết thô, hay nhún một nhịp theo cơ thể.',
      en: 'Speak out, draw freely, write rough, or move to one beat.',
    },
    bienHieu: {
      vi: 'Không cần đẹp, cũng không cần xong.',
      en: 'Nothing to make beautiful, nothing to finish.',
    },
    h2: { vi: 'Trên bàn này không có ai chấm đẹp hay xấu.', en: 'At this table, nothing is graded.' },
    mo: {
      vi: 'Trên chiếc bàn này, không có ai chấm đẹp hay xấu, không có mẫu để làm theo, cũng không cần phải hoàn chỉnh. Bạn làm để giải tỏa, để nghe tiếng mình, hoặc đơn giản là để cho bên trong có lối ra.',
      en: 'At this table, there’s no grading for beauty or skill, no model to copy, and no need to finish anything. You’re here to release, hear yourself, or give what’s inside a gentle way out.',
    },
    muc: [
      {
        so: '01',
        ten: { vi: 'Vẽ Vô Định & Vẽ Bịt Mắt', en: 'Unstructured & Blindfold Drawing' },
        than: {
          vi: 'Lấy một tờ giấy và cây bút bất kỳ — bạn có thể nhắm mắt, bịt mắt, hoặc cứ để nét đi lang thang mà không cần vẽ ra một vật gì cụ thể. Đừng cố làm cho đẹp hay có nghĩa; chỉ cần để tay chạm giấy và nhận ra cảm giác đang đi qua.',
          en: 'Pick up any paper and pen — close or cover your eyes, or let the line wander with no object in mind. Don’t try to make it pretty or meaningful; just feel the mark meeting paper and notice what passes through.',
        },
      },
      {
        so: '02',
        ten: { vi: 'Speak Out & Viết Thô', en: 'Speaking Out & Raw Writing' },
        than: {
          vi: 'Nói ra thành tiếng những điều bạn vẫn giữ im lặng — dù chỉ là vài câu lửng lơ — hoặc viết liền mạch không xóa, không sửa chính tả, không cần sắp xếp cho hay. Ở đây không ai chấm điểm hay vội đưa lời khuyên; chỉ là cho những gì bên trong có một lối ra thật nhẹ.',
          en: 'Speak aloud what you’ve kept quiet — even in half-formed sentences — or write continuously without deleting, editing, or polishing. No grading or rushed advice here; just a gentle way out for what’s inside.',
        },
      },
      {
        so: '03',
        ten: { vi: 'Chuyển Động Tự Thân', en: 'Self-Initiated Movement' },
        than: {
          vi: 'Đứng dậy hoặc ngồi yên, thử xoay nhẹ cổ tay, vươn vai, lắc tay hay nhún một nhịp nhỏ theo đúng điều cơ thể bạn đang muốn làm lúc này. Không có động tác mẫu, không có bài tập hay kỹ thuật nào để làm theo — chuyển động là của bạn, theo nhịp thật của hôm nay.',
          en: 'Stand or stay seated, and gently roll a wrist, stretch a shoulder, shake out a hand, or sway a little in whatever way your body wants right now. No model poses, routines, or technique to copy — the movement belongs to you, at today’s real pace.',
        },
      },
    ],
    ban: {
      tieuDe: { vi: 'Một tờ giấy trắng, ở đây, ngay bây giờ', en: 'A blank sheet, here, right now' },
      mo: {
        vi: 'Kéo chuột hoặc đặt ngón tay xuống và đi chậm. Không có nét nào là sai. Bàn này không lưu gì lên máy chủ, rời trang là mất, nên bạn cứ thử.',
        en: 'Drag the mouse or rest a finger and move slowly. No line is wrong. Nothing here is saved on a server — leave the page and it’s gone, so you’re free to try.',
      },
      xoa: { vi: 'Xoá bàn', en: 'Clear the table' },
    },
  },

  // ── 05. Góc Bếp, Trà & Thiên Nhiên ──────────────────────────
  gocBep: {
    so: '05',
    nhan: { vi: 'Góc Bếp, Trà & Thiên Nhiên', en: 'The Tea & Earth Corner' },
    cau: {
      vi: 'Một mẩu giấy nhỏ về bữa ăn, chiếc lá, và vệt nắng trên bàn.',
      en: 'A small note about a meal, a leaf, a stripe of light on the table.',
    },
    bienHieu: {
      vi: 'Không cần nấu gì hôm nay, chỉ để mắt nghỉ một chút.',
      en: 'No cooking today, just let your eyes rest.',
    },
    h2: { vi: 'Nuôi dưỡng là cách ta đối xử với mình.', en: 'Nourishment is how we treat ourselves.' },
    mo: {
      vi: 'Nuôi dưỡng không chỉ là ăn một món lành mạnh hay ngắm một chiếc lá đẹp. Đó là cách mình đối xử dịu dàng với cơ thể, giác quan và nhịp sống tự nhiên quanh mình, từng chút một, không cầu kỳ.',
      en: 'Nourishment isn’t only about healthy food or a pretty leaf. It’s how we treat our body, senses, and natural rhythm gently — a little at a time, without fuss.',
    },
    muc: [
      {
        so: '01',
        ten: { vi: 'Ăn Uống Giản Dị', en: 'Simple Nourishment' },
        than: {
          vi: 'Một bữa ăn ấm, vài nguyên liệu gần gũi không cầu kỳ đôi khi lại là cách chăm sóc dịu dàng nhất cho một ngày mệt. Không cần biến chuyện ăn uống thành những quy tắc kiêng khem căng thẳng — chỉ cần ăn chậm lại một chút, để cảm nhận vị thật của món ăn đang nuôi cơ thể mình.',
          en: 'A warm bowl and a few simple, familiar ingredients can be the gentlest kind of care on a tired day. Nourishment doesn’t need to become rigid rules — just eat a little slower and notice the real taste of what sustains you.',
        },
      },
      {
        so: '02',
        ten: { vi: 'Chạm Vào Thiên Nhiên Quanh Ta', en: 'Everyday Earth' },
        than: {
          vi: 'Không cần phải đi thật xa hay tìm đến một khu rừng yên tĩnh mới gọi là kết nối với thiên nhiên. Đôi khi chỉ là ngồi gần một chậu lá xanh, nhìn nắng chiều hắt lên bức tường cũ, hay lắng nghe một cơn gió lùa qua cửa sổ đang mở.',
          en: 'You don’t need to travel far or find a remote forest to reconnect with nature. Sometimes it’s simply sitting near a potted leaf, watching afternoon light rest on an old wall, or feeling a breeze move through an open window.',
        },
      },
      {
        so: '03',
        ten: { vi: 'Hạt Mầm Cho Năm Sau', en: 'Seeds for Next Year' },
        than: {
          vi: 'Những góc vị mộc mạc, tách trà ấm và nhịp thở chậm rãi ở đây cũng là những viên gạch đầu tiên mình đang giữ lại cho quán cafe có studio nhỏ vào năm sau. Chưa vội lớn, chưa vội hoàn hảo — chỉ mong đến lúc đó, nơi ấy vẫn giữ nguyên sự gần gũi và khoảng lặng như ngày đầu.',
          en: 'These simple flavors, warm cups, and unhurried pauses are also the early seeds for the small cafe and studio space growing toward next year. No rush to be big or polished — only hoping it keeps the same warmth and quiet room it started with.',
        },
      },
    ],
  },

  // ── 06. Góc Ngồi Riêng 1:1 ──────────────────────────────────
  ngoiRieng: {
    so: '06',
    nhan: { vi: 'Góc Ngồi Riêng 1:1', en: 'The Private Room' },
    cau: {
      vi: 'Một buổi ngồi riêng, theo nhịp của bạn.',
      en: 'One session of your own, at your pace.',
    },
    bienHieu: {
      vi: 'Không cần chuẩn bị gì trước, không có bước chốt đơn.',
      en: 'Nothing to prepare, no checkout step.',
    },
    h2: { vi: 'Ngồi cùng nhau, theo nhịp chậm.', en: 'Sitting together, at a slow pace.' },
    moi: {
      vi: 'Hiện tại, mình làm việc 1:1 theo nhịp chậm và vừa sức. Không có quy trình cứng nhắc hay lời hứa hẹn rằng một buổi gặp sẽ thay đổi tất cả. Chúng ta chỉ bắt đầu từ chỗ bạn đang đứng, bằng một cuộc trò chuyện thật nhẹ.',
      en: 'Right now, I hold 1:1 sessions at a slow, sustainable pace. There’s no rigid formula or promise that one session will fix everything. We simply start where you are, with a gentle conversation.',
    },
    cachLam: {
      tieuDe: { vi: 'Cách một buổi ngồi riêng diễn ra', en: 'How a session unfolds' },
      muc: [
        {
          ten: { vi: 'Dành cho phụ nữ, người lớn và trẻ em', en: 'For women, adults and children' },
          than: {
            vi: 'Với trẻ nhỏ, hoạt động được thiết kế theo độ tuổi, sự thoải mái của bé và sự đồng hành, đồng ý của phụ huynh.',
            en: 'With children, activity is tailored to age, the child’s comfort, and parent involvement and consent.',
          },
        },
        {
          ten: { vi: 'Linh hoạt theo ngày hôm đó', en: 'Shaped by the day' },
          than: {
            vi: 'Kết hợp trò chuyện, nói ra, thực hành thiền trong thực tại và các hoạt động biểu đạt tự thân, tùy theo điều bạn cần hôm ấy.',
            en: 'Blending conversation, speaking out, everyday presence, and self-expression — based on what feels right that day.',
          },
        },
        {
          ten: { vi: 'Chưa có đặt lịch tự động', en: 'No automated booking yet' },
          than: {
            vi: 'Bạn chỉ cần nhắn trước để hai bên xem có hợp nhịp không. Không có giá cứng, không có bước chốt đơn.',
            en: 'Just message first to see if the rhythm fits. No fixed price, no checkout step.',
          },
        },
      ],
    },
    loiKet: {
      vi: 'Nếu có điều gì ở đây khiến bạn thấy nhẹ lòng hoặc muốn bắt đầu trò chuyện, cứ nhắn cho mình nhé.',
      en: 'If anything here feels restful or sparks a quiet wish to talk, feel free to reach out.',
    },
    form: {
      tieuDe: { vi: 'Một lời nhắn ngắn', en: 'A short message' },
      o: [
        { nhan: { vi: 'Tên hoặc cách bạn muốn được gọi', en: 'Your name, or what you’d like to be called' } },
        { nhan: { vi: 'Điều bạn đang muốn chạm tới lúc này', en: 'What you’d like to touch on right now' } },
        { nhan: { vi: 'Khung giờ bạn thường rảnh', en: 'The hours you’re usually free' } },
      ],
      gui: { vi: 'Gửi lời nhắn', en: 'Send' },
      ghiChu: {
        vi: 'Nút gửi còn khoá vì form chưa nối vào dịch vụ gửi form nào. J chốt email nhận rồi mình nối sau.',
        en: 'The send button stays locked until the form is connected to a form service. It opens once the receiving email is settled.',
      },
    },
    kenh: {
      tieuDe: { vi: 'Hoặc nhắn thẳng', en: 'Or write directly' },
      muc: [
        { ten: 'Email', goiY: { vi: 'cần điền email', en: 'email to fill in' } },
        { ten: 'Zalo', goiY: { vi: 'cần điền số Zalo', en: 'Zalo number to fill in' } },
        { ten: 'WhatsApp', goiY: { vi: 'cần điền số WhatsApp', en: 'WhatsApp number to fill in' } },
      ],
    },
  },

  // ── Chân trang ──────────────────────────────────────────────
  footer: {
    mo: {
      vi: 'Một thực hành wellbeing cá nhân, khoác lên hình thức một quán nhỏ để dễ bước vào. Thiền trong thực tại và biểu đạt tự thân, song ngữ Việt – Anh.',
      en: 'A personal wellbeing practice, wearing the shape of a small cafe so it is easier to step into. Everyday presence and self-expression, in Vietnamese and English.',
    },
    phamVi: {
      vi: 'Các buổi đồng hành là hoạt động wellbeing, thiền ứng dụng và biểu đạt sáng tạo, không thay thế trị liệu tâm lý lâm sàng hay chẩn đoán y khoa.',
      en: 'Sessions are wellbeing practice, applied meditation and creative expression. They do not replace clinical psychological therapy or medical diagnosis.',
    },
    ghiChu: { vi: 'Bản đang dựng · ô viền nét đứt là chỗ cần điền', en: 'Work in progress · dashed boxes are placeholders' },
  },
};
