// SVABHĀVA — toàn bộ chữ của site.
// Sửa chữ ở đây rồi chạy `node build.mjs`. Đừng sửa thẳng file HTML: build sẽ ghi đè.
//
// Mỗi câu là một cặp { vi, en }. Tiếng Việt là chính, tiếng Anh đặt nhỏ bên dưới.
// Chữ trong file này lấy từ bản J gửi sáng 22.12, giữ nguyên văn.
// Chỗ nào J chưa cho thông tin thì để trống bằng gap() — không tự viết vào.

export const S = {
  // ── Thanh trên ───────────────────────────────────────────────
  nav: [
    { href: '#cua-vao', vi: 'Cửa vào', en: 'The Door' },
    { href: '#tong-the', vi: 'Tổng thể', en: 'The Practice' },
    { href: '#quay-thien', vi: 'Quầy Thiền', en: 'Meditation' },
    { href: '#ban-bieu-dat', vi: 'Bàn Biểu đạt', en: 'The Table' },
    { href: '#goc-bep', vi: 'Góc Bếp', en: 'Kitchen' },
    { href: '#ngoi-rieng', vi: '1:1', en: '1:1' },
  ],

  // ── 01. Cửa vào ──────────────────────────────────────────────
  cuaVao: {
    so: '01',
    nhan: { vi: 'Cửa vào', en: 'The Door' },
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
    nhan: { vi: 'Bức tranh tổng thể', en: 'The Practice' },
    h2: { vi: 'Bức tranh tổng thể & cách chúng ta làm việc', en: 'The whole picture, and how we work' },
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

  // ── 03. Quầy Thiền ───────────────────────────────────────────
  quayThien: {
    so: '03',
    nhan: { vi: 'Quầy Thiền', en: 'Daily Meditation' },
    h2: { vi: 'Thiền ở đây là chạm vào đời sống thật.', en: 'Meditation here touches ordinary life.' },
    mo: {
      vi: 'Thiền ở đây không phải là cố ép tâm trí trống rỗng hay ngồi thật lâu cho giống ai. Đó là tập nhận biết những gì đang diễn ra ngay lúc này, và mang sự chú tâm đó đi cùng vào từng việc nhỏ mỗi ngày.',
      en: 'Meditation here isn’t about forcing a blank mind or sitting for hours. It’s about noticing what is here right now, and carrying that gentle awareness into small everyday moments.',
    },
    chon: { vi: 'Chọn một góc hợp với bạn hôm nay', en: 'Choose the corner that fits today' },
    goc: [
      {
        so: '01',
        ten: { vi: 'Một hơi thở giữa ngày', en: 'A breath in the middle of the day' },
        phu: { vi: '3–5 phút', en: '3–5 minutes' },
        than: {
          vi: 'Dành cho những lúc đầu óc đang chạy nhanh giữa hai đầu việc. Không sửa nhịp thở, chỉ nhận ra mình đang thở gấp hay đang nín lại.',
          en: 'For when the mind is racing between two tasks. No need to fix your breath — just notice if it’s shallow or held.',
        },
      },
      {
        so: '02',
        ten: { vi: 'Thiền trong thực tại hằng ngày', en: 'Everyday presence' },
        than: {
          vi: 'Mang sự chú tâm vào những việc vốn quen thuộc đến mức ta làm trong vô thức: khi uống một ngụm nước ấm, khi bước đi vài chục bước, khi rửa tay, hay khi ngước nhìn bầu trời một lát.',
          en: 'Bringing attention to ordinary moments we usually rush through: sipping warm water, taking a short walk, washing up, or looking out at the sky.',
        },
      },
      {
        so: '03',
        ten: { vi: 'Ở lại với cơ thể khi đang mệt hoặc căng', en: 'Staying with the body when it is tired or tight' },
        than: {
          vi: 'Khi cơ thể có những cơn mỏi, nặng đầu hay sự gồng cứng, thay vì gạt đi hay bực bội, ta thử quan sát nhẹ nhàng xem cơ thể đang muốn nhắn điều gì.',
          en: 'When your body feels heavy, tense, or tired, instead of pushing through or getting frustrated, notice what it might be asking for.',
        },
      },
    ],
    player: {
      tieuDe: { vi: 'Nghe thử một đoạn dẫn ngắn', en: 'Listen to a short guidance' },
      cho: { vi: 'Chưa có file ghi âm', en: 'No recording yet' },
      ghiChu: {
        vi: 'Khung nghe đã dựng sẵn, nhưng chưa có file thật nên nút phát đang khoá. J thu âm xong thì thay vào.',
        en: 'The player is built, but with no real file the play button stays locked. It opens once the recording exists.',
      },
    },
  },

  // ── 04. Bàn Biểu đạt ────────────────────────────────────────
  banBieuDat: {
    so: '04',
    nhan: { vi: 'Bàn Biểu đạt', en: 'Speak Out & Unstructured Studio' },
    h2: { vi: 'Trên bàn này không có ai chấm đẹp hay xấu.', en: 'At this table, nothing is graded.' },
    mo: {
      vi: 'Trên chiếc bàn này, không có ai chấm đẹp hay xấu, không có mẫu để làm theo, cũng không cần phải hoàn chỉnh. Bạn làm để giải tỏa, để nghe tiếng mình, hoặc đơn giản là để cho bên trong có lối ra.',
      en: 'At this table, there’s no grading for beauty or skill, no model to copy, and no need to finish anything. You’re here to release, hear yourself, or give what’s inside a gentle way out.',
    },
    muc: [
      {
        so: '01',
        ten: { vi: 'Nói ra & kể lại', en: 'Speak Out' },
        than: {
          vi: 'Một chỗ để nói về những điều bạn vẫn giữ im lặng, nói dở dang, hoặc nói ra chỉ để nhẹ lòng, không cần lời khuyên vội vàng.',
          en: 'A space to voice what you’ve kept unspoken, even in unfinished thoughts — without rushed advice.',
        },
      },
      {
        so: '02',
        ten: { vi: 'Vẽ bịt mắt & vẽ vô định', en: 'Blindfold & Unstructured Drawing' },
        than: {
          vi: 'Có thể nhắm mắt, bịt mắt, hoặc cứ để nét bút đi tự do không cần thành hình thù gì cả. Không cần vẽ đẹp, chỉ cần chạm vào nét vẽ và cảm giác lúc đó.',
          en: 'Draw with eyes closed or covered, or let lines wander without a goal. No need for a “pretty” picture — just the act of marking and noticing.',
        },
      },
      {
        so: '03',
        ten: { vi: 'Viết thô, hát khẽ, chuyển động tự thân', en: 'Raw writing, soft singing, self-movement' },
        than: {
          vi: 'Viết liền mạch không sửa câu chữ; ngân nga hoặc cất giọng theo cách bạn thấy nhẹ; đứng lên xoay vai, vươn người hay rung lắc theo đúng nhịp cơ thể tự muốn.',
          en: 'Unfiltered writing without editing; humming or voicing softly; moving, stretching, or shifting in whatever way your body naturally wants.',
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

  // ── 05. Góc Bếp & Thiên nhiên ───────────────────────────────
  gocBep: {
    so: '05',
    nhan: { vi: 'Góc Bếp & Thiên nhiên', en: 'Nourishment & Nature Notes' },
    h2: { vi: 'Nuôi dưỡng là cách ta đối xử với mình.', en: 'Nourishment is how we treat ourselves.' },
    mo: {
      vi: 'Nuôi dưỡng không chỉ là ăn một món lành mạnh hay ngắm một chiếc lá đẹp. Đó là cách mình đối xử dịu dàng với cơ thể, giác quan và nhịp sống tự nhiên quanh mình, từng chút một, không cầu kỳ.',
      en: 'Nourishment isn’t only about healthy food or a pretty leaf. It’s how we treat our body, senses, and natural rhythm gently — a little at a time, without fuss.',
    },
    muc: [
      {
        so: '01',
        ten: { vi: 'Ăn uống giản dị & có mặt', en: 'Simple food, fully present' },
        than: {
          vi: 'Những ghi chú nhỏ về nguyên liệu gần gũi, bữa ăn ấm, vị giác, màu sắc món ăn, để ăn uống quay lại là sự chăm sóc, không phải áp lực kiêng khem.',
          en: 'Small notes on everyday ingredients, warm meals, taste and texture — so eating feels like care rather than rigid rules.',
        },
      },
      {
        so: '02',
        ten: { vi: 'Gần gũi thiên nhiên quanh ta', en: 'Nature close by' },
        than: {
          vi: 'Chạm vào mặt lá, nắng sớm, gió chiều hay một khoảng đất nhỏ. Không cần đi xa mới thấy thiên nhiên, chỉ cần chậm lại để nhận ra nó đang ở ngay gần.',
          en: 'Noticing leaves, morning light, afternoon breeze, or small green corners — no need to go far when you slow down enough to see what’s nearby.',
        },
      },
      {
        so: '03',
        ten: { vi: 'Ghi chú nhỏ cho hành trình tới', en: 'A quiet note ahead' },
        than: {
          vi: 'Những góc vị và nhịp sống mộc mạc này cũng là hạt mầm cho quán cafe có studio nhỏ mà mình đang ấp ủ cho năm sau.',
          en: 'These simple flavors and rhythms are also the seeds for the small cafe-and-studio space I’m growing toward next year.',
        },
      },
    ],
    ghiChu: {
      vi: 'Góc này sẽ dày lên dần bằng ghi chép thật: món đã nấu, loại lá đã hái, buổi sáng đã ngồi. Hiện chưa có bài nào.',
      en: 'This corner will fill slowly with real notes: meals cooked, leaves picked, mornings sat through. There are no entries yet.',
    },
  },

  // ── 06. Góc Ngồi Riêng 1:1 ──────────────────────────────────
  ngoiRieng: {
    so: '06',
    nhan: { vi: 'Góc Ngồi Riêng 1:1', en: '1:1 Sessions & Contact' },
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
