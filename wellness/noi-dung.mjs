/* Nội dung của site. Mọi chữ nằm ở đây, HTML chỉ là khung.
   Tên thương hiệu lấy từ brand.json, không viết tay trong file này. */

export function pages(B) {
  const N = B.practitioner;

  const gap = (t) => `<span class="gap">${t}</span>`;
  const fill = (nhan, noiDung) => `<div class="can-dien"><span class="nhan">${nhan}</span>${noiDung}</div>`;

  /* ---------------- HOME ---------------- */
  const home = `
<section class="hero">
  <div class="hero__text"><div class="hero__inner">
    <p class="nhan">Holistic Wellbeing &middot; Mind &middot; Body &middot; Spirit &middot; Nature</p>
    <h1>A Gentle Return to <em>Yourself</em></h1>
    <p class="hero__lead">A holistic approach to living through mindfulness, movement, nutrition and spiritual awareness.</p>
    <div class="hero__actions">
      <a class="btn" href="#philosophy">Discover the journey <span class="arrow">&darr;</span></a>
      <a class="mui" href="contact.html">Get in touch</a>
    </div>
  </div></div>
  <div class="hero__img">
    <img src="anh/hero.jpg" alt="Morning light and leaf shadows across the stone floor of an open pavilion in Ubud" width="2000" height="1125" fetchpriority="high">
  </div>
</section>

<section class="sec" id="philosophy">
  <div class="wrap split">
    <div class="split__media hien">
      <figure class="anh anh--45">
        <img src="anh/triet-ly.jpg" alt="Late afternoon sun and the shadow of palm leaves on a lime plaster wall" width="1200" height="1500">
        <figcaption>Late light on lime plaster, Ubud.</figcaption>
      </figure>
    </div>
    <div class="split__body hien">
      <p class="nhan">01 &mdash; The Philosophy</p>
      <h2>Come back to what matters.</h2>
      <p>Wellbeing is not about becoming someone else. It is about learning to care for who you already are.</p>
      <p>Most of us live a little far from ourselves: from the body that carries us, the mind that narrates us, the food that builds us, and the natural world that steadies us. The work here is quiet and practical. It is the slow practice of paying attention, and then letting that attention change how you live.</p>
      <blockquote class="quote"><p>${B.philosophyLine}</p></blockquote>
    </div>
  </div>
</section>

<section class="sec sec--linen2" id="pillars">
  <div class="wrap">
    <div class="sec__head hien">
      <p class="nhan">02 &mdash; The Five Pillars</p>
      <h2>The art of living well.</h2>
      <p class="chi-dan">Five doors into the same room. You do not need all of them at once. You begin with the one that is already open.</p>
    </div>
    <div class="pillars">
      <article class="pillar hien">
        <img src="anh/than-the.jpg" alt="A woman seen from behind, stretching gently in an empty timber studio" width="1200" height="1500">
        <p class="pillar__num">01</p>
        <h3>Body &amp; Movement</h3>
        <p>The body is not a project to be corrected. It is a place to live. We work with breath, posture, mobility and rest, at the pace your body asks for.</p>
      </article>
      <article class="pillar hien">
        <img src="anh/tam-tri.jpg" alt="A shallow stone bowl of still water on a worn wooden table beside a window" width="1200" height="1500">
        <p class="pillar__num">02</p>
        <h3>Mind &amp; Awareness</h3>
        <p>Attention is a skill. Through simple practices of sitting, noticing and reflecting, the mind learns to settle without being forced.</p>
      </article>
      <article class="pillar hien">
        <img src="anh/tinh-than.jpg" alt="An empty room with bare concrete floor and one long beam of morning light" width="1200" height="1500">
        <p class="pillar__num">03</p>
        <h3>Spirit &amp; Inner Growth</h3>
        <p>Not religion, and not performance. A quiet space to ask what matters to you, and to let the answer change something small and real.</p>
      </article>
      <article class="pillar hien">
        <img src="anh/dinh-duong.jpg" alt="Two hands washing dark leafy greens in a deep stone sink" width="1200" height="1500">
        <p class="pillar__num">04</p>
        <h3>Nutrition &amp; Nourishment</h3>
        <p>Food as daily care rather than a set of rules. We look at what you eat, when and how, and make it simpler, warmer and more yours.</p>
      </article>
      <article class="pillar hien">
        <img src="anh/sang-tao.jpg" alt="Hands shaping wet clay on a slow potter's wheel in an open studio" width="1200" height="1500">
        <p class="pillar__num">05</p>
        <h3>Creative Expression</h3>
        <p>Making things returns us to ourselves. Clay, paper, colour, sound, words. No skill required, only a little willingness.</p>
      </article>
    </div>
    <p style="margin-top:clamp(2rem,4vw,3rem)"><a class="link" href="approach.html">Read about the approach</a></p>
  </div>
</section>

<section class="sec" id="about">
  <div class="wrap split split--rev">
    <div class="split__media hien">
      <figure class="anh anh--34">
        <img src="anh/ve-nguoi.jpg" alt="A woman in a pale linen dress walking away along a path between rice terraces at first light" width="1200" height="1600">
        <figcaption>A path above Ubud, early morning.</figcaption>
      </figure>
    </div>
    <div class="split__body hien">
      <p class="nhan">03 &mdash; The Practitioner</p>
      <h2>A practice rooted in compassion.</h2>
      <p>${B.name} is the practice of ${N}, a holistic wellbeing practitioner. The approach is personal and unhurried, built around one person at a time: awareness, nourishment, movement and the wisdom of ordinary days.</p>
      <p class="chi-dan">A first conversation is simply a conversation. There is nothing to prepare.</p>
      <p><a class="link" href="about.html">More about the practice</a></p>
    </div>
  </div>
</section>

<section class="sec sec--linen2" id="care">
  <div class="wrap split">
    <div class="split__body hien">
      <p class="nhan">04 &mdash; Who We Care For</p>
      <h2>Wellbeing for every stage of life.</h2>
      <ul class="audiences">
        <li>Women</li><li>Adults</li><li>Families</li><li>Children</li><li>Older adults</li>
      </ul>
      <p class="chi-dan">${B.communityLine}</p>
      <p>Sessions for children and for older adults are adapted to age and mobility, and safety guidance is shared before participation.</p>
      <p><a class="link" href="services.html">See how sessions work</a></p>
    </div>
    <div class="split__media hien">
      <figure class="anh anh--169">
        <img src="anh/moi-lua-tuoi.jpg" alt="Three pairs of hands, an older person's, an adult's and a child's, resting together on linen" width="2000" height="1125">
        <figcaption>Three generations, one table.</figcaption>
      </figure>
    </div>
  </div>
</section>

<section class="sec" id="services">
  <div class="wrap">
    <div class="sec__head hien">
      <p class="nhan">05 &mdash; Practice</p>
      <h2>Ways to practice together.</h2>
      <p class="chi-dan">The shapes below are drafts. Keep the ones you actually offer and we will remove the rest.</p>
    </div>
    <div class="cards">
      <article class="card hien">
        <p class="card__meta">Draft</p>
        <h3>One to one</h3>
        <p>Time alone, at your pace, in a quiet room. A place to look at how you are living and what you would like to change.</p>
      </article>
      <article class="card hien">
        <p class="card__meta">Draft</p>
        <h3>Small group workshops</h3>
        <p>A few people, one theme, an afternoon. Movement, breath and reflection, with tea and no performance.</p>
      </article>
      <article class="card hien">
        <p class="card__meta">Draft</p>
        <h3>Seasonal retreat days</h3>
        <p>A full day away from the week: practice, food, silence and green.</p>
      </article>
    </div>
    <p style="margin-top:clamp(2rem,4vw,3rem)"><a class="link" href="services.html">All services and formats</a></p>
  </div>
</section>

<section class="sec sec--linen2" id="journal">
  <div class="wrap">
    <div class="sec__head hien">
      <p class="nhan">06 &mdash; Journal</p>
      <h2>Thoughts for a more conscious life.</h2>
      <p>Reflections on mindful living, nutrition, spirituality, movement and the everyday art of caring for ourselves.</p>
    </div>
    <div class="posts">
      <article class="post hien">
        <img src="anh/than-the.jpg" alt="A quiet studio with light across a wooden floor" width="1200" height="900">
        <h3><a href="journal.html#than">The body is not a project</a></h3>
        <p>Somewhere along the way we learned to treat the body as a problem with a deadline. It is not. It is the place where the day happens.</p>
      </article>
      <article class="post hien">
        <img src="anh/triet-ly.jpg" alt="Morning light on a plaster wall" width="1200" height="900">
        <h3><a href="journal.html#sang">What a quiet morning actually does</a></h3>
        <p>Ten unhurried minutes before the phone. Not a routine to perfect, just a small door left open for yourself.</p>
      </article>
      <article class="post hien">
        <img src="anh/dinh-duong.jpg" alt="Hands washing greens at a stone sink" width="1200" height="900">
        <h3><a href="journal.html#an">Eating as attention</a></h3>
        <p>The same meal eaten while reading is a different meal. Attention is part of what feeds us.</p>
      </article>
    </div>
    <p style="margin-top:clamp(2rem,4vw,3rem)"><a class="link" href="journal.html">Read the journal</a></p>
  </div>
</section>

<section class="sec sec--dark" id="contact">
  <div class="wrap split">
    <div class="split__body hien">
      <p class="nhan">07 &mdash; Contact</p>
      <h2>Begin where you are.</h2>
      <p>There is no perfect moment to begin caring for yourself. If something here has stayed with you, write to me. A first conversation is simply a conversation.</p>
      <div class="lien-he">
        <dl>
          <div><dt>Email</dt><dd>${gap('cần điền')}</dd></div>
          <div><dt>WhatsApp</dt><dd>${gap('cần điền')}</dd></div>
          <div><dt>Where</dt><dd>${B.city} ${gap('cần xác nhận')}</dd></div>
        </dl>
      </div>
      <p><a class="btn btn--sang" href="contact.html">Write to ${N}</a></p>
    </div>
    <div class="split__media hien">
      <figure class="anh anh--169">
        <img src="anh/lien-he.jpg" alt="A stone path between tropical plants at dusk, lit by a low lantern" width="2000" height="1125">
        <figcaption>The way in.</figcaption>
      </figure>
    </div>
  </div>
</section>`;

  /* ---------------- ABOUT ---------------- */
  const about = `
<section class="sec sec--tight">
  <div class="wrap">
    <p class="nhan hien">About</p>
    <h1 class="hien" style="max-width:20ch;margin-top:1rem">A practice rooted in compassion.</h1>
    <p class="hero__lead hien" style="margin-top:1.6rem">${N} works with people who want to live more carefully in their own lives: in the body, in the mind, at the table, and in the natural world.</p>
  </div>
</section>

<section class="sec sec--tight">
  <div class="wrap split">
    <div class="split__media hien">
      <div class="can-dien can-dien--khung"><div><span class="nhan">Cần J điền</span><p>Ảnh chân dung thật của J, dọc 4:5.<br>Mình không tạo ảnh người thật, nên ô này để trống cho tới khi có ảnh.</p><p>Gợi ý: một người chụp quen, ánh sáng tự nhiên, không cười diễn, mặc đồ linen hoặc màu đất.</p></div></div>
    </div>
    <div class="split__body hien">
      <p class="nhan nhan--nhap">Bản nháp lời &middot; J đọc và sửa lại cho đúng giọng mình</p>
      <h2>How I work</h2>
      <p>I work with the everyday rather than the exceptional. Most of what changes a life is not dramatic: how you sleep, what you eat, how you breathe when something is difficult, whether you have somewhere to put your attention when the day gets loud.</p>
      <p>My role is to help you notice these things, and then to make small adjustments that hold. Not a plan imposed from outside, but a practice that fits the life you actually have, in the body you actually live in.</p>
      <p>I am interested in people as they are, at whatever age and in whatever condition they arrive. Nothing here requires you to become someone else first.</p>
    </div>
  </div>
</section>

<section class="sec sec--linen2">
  <div class="wrap">
    <div class="sec__head hien">
      <p class="nhan">What this is not</p>
      <h2>Clear boundaries, kept kindly.</h2>
    </div>
    <div class="cards">
      <article class="card hien">
        <h3>Not medical or psychological treatment</h3>
        <p>Nothing on this site or in a session diagnoses, treats or cures a condition, and nothing replaces the care of your doctor or therapist.</p>
      </article>
      <article class="card hien">
        <h3>Not a promise of transformation</h3>
        <p>There are no guaranteed outcomes here, no instant healing and no removal of difficulty. There is steady practice, at your pace.</p>
      </article>
      <article class="card hien">
        <h3>Not emergency care</h3>
        <p>If you are in crisis, please contact your local emergency services or a crisis line before anything else.</p>
      </article>
    </div>
    <p style="margin-top:2rem"><a class="link" href="legal/disclaimer.html">Read the full wellbeing disclaimer</a></p>
  </div>
</section>

<section class="sec">
  <div class="wrap narrow">
    <div class="sec__head hien">
      <p class="nhan">Cần J điền</p>
      <h2>Four things only you can write.</h2>
      <p class="chi-dan">Mình để trống đúng bốn chỗ dưới đây, vì tự viết vào là tự bịa về J. J trả lời ngắn cũng được, mình biên tập lại.</p>
    </div>
    <div style="display:grid;gap:1.2rem">
      ${fill('Cần J viết', '<p><strong>1. Hành trình đến với nghề.</strong> 3 tới 5 câu: điều gì dẫn J tới công việc này, và J bắt đầu từ đâu.</p>')}
      ${fill('Cần J điền', '<p><strong>2. Bằng cấp và chứng chỉ.</strong> Tên khoá học, tổ chức cấp, năm. Ghi đúng như trên giấy, không thêm bớt.</p>')}
      ${fill('Cần J điền', '<p><strong>3. Nơi hành nghề.</strong> Địa chỉ hoặc tên không gian, và J có nhận buổi online không.</p>')}
      ${fill('Cần J điền', '<p><strong>4. Một câu J muốn người đọc nhớ.</strong> Một câu thôi, mình đặt thành trích dẫn lớn ở giữa trang.</p>')}
    </div>
    <p style="margin-top:2rem"><a class="link" href="approach.html">Next: the five pillars</a></p>
  </div>
</section>`;

  /* ---------------- APPROACH ---------------- */
  const pillarRow = (n, id, title, img, alt, p1, p2, points, rev) => `
<section class="sec ${rev ? 'sec--linen2' : ''}" id="${id}">
  <div class="wrap split ${rev ? 'split--rev' : ''}">
    <div class="split__media hien">
      <figure class="anh anh--45">
        <img src="anh/${img}" alt="${alt}" width="1200" height="1500">
      </figure>
    </div>
    <div class="split__body hien">
      <p class="nhan">${n} &mdash; ${title}</p>
      <h2>${p1}</h2>
      <p>${p2}</p>
      <ul class="points">${points.map((x) => `<li>${x}</li>`).join('')}</ul>
    </div>
  </div>
</section>`;

  const approach = `
<section class="sec sec--tight">
  <div class="wrap">
    <p class="nhan hien">Approach</p>
    <h1 class="hien" style="max-width:22ch;margin-top:1rem">The art of living well.</h1>
    <p class="hero__lead hien" style="margin-top:1.6rem">Five pillars, one practice. They are not a ladder to climb. They are five ways of paying attention, and most people move between them, sometimes in a single afternoon.</p>
  </div>
</section>
${pillarRow('01', 'than-the', 'Body &amp; Movement', 'than-the.jpg', 'A woman seen from behind, stretching gently in an empty timber studio',
  'The body as a place to live',
  'Movement here is not training. It is the practice of staying in contact with a body that is asked to sit, carry, drive and hold for most of the day. We work slowly with breath, alignment, mobility and rest. The aim is not a shape or a number, but a body you can inhabit without bracing.',
  ['Breath and posture', 'Gentle mobility and strength', 'Rest and recovery', 'Walking, standing, sitting well'], false)}
${pillarRow('02', 'tam-tri', 'Mind &amp; Awareness', 'tam-tri.jpg', 'A shallow stone bowl of still water on a worn wooden table',
  'Attention is a skill',
  'Attention improves with repetition and deteriorates with neglect, like any other skill. The practices here are simple and old: sitting, following the breath, noticing what arises without arguing with it, and writing things down honestly. Nothing exotic is required, and nothing has to be believed.',
  ['Seated and walking practice', 'Working with difficult thoughts', 'Journaling and reflection', 'Everyday attention'], true)}
${pillarRow('03', 'tinh-than', 'Spirit &amp; Inner Growth', 'tinh-than.jpg', 'An empty room with a bare floor and one long beam of morning light',
  'Room for the larger questions',
  'There is a part of life that does not fit into a plan: what you are for, what you owe the people around you, what you would like to have stood for. This pillar makes room for those questions without doctrine. No belief is required and none is handed to you. Only time, quiet, and good company for the asking.',
  ['Values and intention', 'Grief and transitions', 'Gratitude and simplicity', 'Time in nature'], false)}
${pillarRow('04', 'dinh-duong', 'Nutrition &amp; Nourishment', 'dinh-duong.jpg', 'Two hands washing dark leafy greens in a deep stone sink',
  'Food as daily care',
  'Food is daily, which makes it both the hardest and the most rewarding place to practice. We start from what you already eat, not from a diet. Meals get simpler, warmer and more regular. Cooking becomes a form of care instead of a performance.',
  ['Simple, seasonal cooking', 'Eating with attention', 'Rhythm and regularity', 'Food and energy, without rules'], true)}
${pillarRow('05', 'sang-tao', 'Creative Expression', 'sang-tao.jpg', 'Hands shaping wet clay on a slow potter&rsquo;s wheel',
  'Making something with your hands',
  'Making is one of the oldest ways back to yourself. It asks for attention, tolerates imperfection, and leaves you with something that exists. No experience is needed. Clay, paper, colour, sound, words. The point is not the object but the hour spent making it.',
  ['Working with clay and paper', 'Drawing and colour', 'Sound and voice', 'Writing as reflection'], false)}

<section class="sec sec--dark">
  <div class="wrap narrow">
    <div class="hien">
      <p class="nhan">In practice</p>
      <h2 style="margin:.8rem 0 1.2rem">A session can draw on one pillar or several.</h2>
      <p>It depends on what you are bringing. Nothing is fixed in advance, and nothing has to be decided before we meet.</p>
      <p style="margin-top:1.6rem"><a class="btn btn--sang" href="services.html">See the formats</a></p>
    </div>
  </div>
</section>`;

  /* ---------------- SERVICES ---------------- */
  const serviceCard = (title, who, note) => `
<article class="card hien">
  <p class="card__meta">Draft &middot; cần J xác nhận</p>
  <h3>${title}</h3>
  <p>${note}</p>
  <dl class="service-fields">
    <div><dt>For</dt><dd>${who}</dd></div>
    <div><dt>Length</dt><dd>${gap('cần điền')}</dd></div>
    <div><dt>Where</dt><dd>${gap('cần điền')}</dd></div>
    <div><dt>Price</dt><dd>${gap('cần điền')}</dd></div>
  </dl>
</article>`;

  const services = `
<section class="sec sec--tight">
  <div class="wrap">
    <p class="nhan hien">Services</p>
    <h1 class="hien" style="max-width:20ch;margin-top:1rem">Practice and workshops.</h1>
    <p class="hero__lead hien" style="margin-top:1.6rem">Sessions are offered one to one, in small groups and as day retreats, in person and online. Everything below is a shape rather than a promise: the formats, lengths and prices are yours to confirm.</p>
  </div>
</section>

<section class="sec sec--tight">
  <div class="wrap">
    <div class="cards">
      ${serviceCard('One to one session', 'Adults, at any stage', 'Time alone, at your pace. A place to look at how you are living and what you would like to change, with practices you can keep afterwards.')}
      ${serviceCard('Small group workshop', 'Three to eight people', 'One theme, one afternoon. Movement, breath and reflection, with tea and no performance.')}
      ${serviceCard('Seasonal retreat day', 'Small groups', 'A full day away from the week: practice, food, silence and green.')}
      ${serviceCard('Children and families', 'Children with a parent or carer', 'Short, playful sessions built around the body and the senses. Safety guidance is shared before participation.')}
      ${serviceCard('Older adults', 'Adults in later life', 'Gentle movement, breath and conversation, adapted to mobility. Chairs and walls are part of the practice.')}
      ${serviceCard('Workplace and team', 'Teams and small organisations', 'A quiet hour inside a loud week: attention, breath and simple practices people can use at their desks.')}
    </div>
  </div>
</section>

<section class="sec sec--linen2">
  <div class="wrap narrow">
    <div class="sec__head hien">
      <p class="nhan">Scope of practice</p>
      <h2>Offered within training and competence.</h2>
      <p>All practices are offered within the practitioner's training and scope of practice. Sessions are adapted to age, mobility and health, and they are not a substitute for medical or psychological care.</p>
      <p><a class="link" href="legal/disclaimer.html">Wellbeing disclaimer</a></p>
    </div>
    ${fill('Cần J chốt', `<p>Những gì dưới đây quyết định trang này có đúng hay không, nên mình để trống hết:</p><ul>
      <li>Hình thức nào J thật sự nhận làm (bỏ hẳn những cái không làm).</li>
      <li>Số người tối đa mỗi buổi, thời lượng mỗi buổi.</li>
      <li>Giá, và cách tính nếu có gói nhiều buổi.</li>
      <li>Địa điểm, và có nhận online hay không.</li>
      <li>Chính sách huỷ và hoàn tiền.</li>
    </ul>`)}
  </div>
</section>`;

  /* ---------------- JOURNAL ---------------- */
  const essay = (id, title, paras) => `
<article class="essay" id="${id}">
  <h2>${title}</h2>
  ${paras.map((p) => `<p>${p}</p>`).join('\n  ')}
</article>`;

  const journal = `
<section class="sec sec--tight">
  <div class="wrap">
    <p class="nhan hien">Journal</p>
    <h1 class="hien" style="max-width:24ch;margin-top:1rem">Thoughts for a more conscious life.</h1>
    <p class="hero__lead hien" style="margin-top:1.6rem">Reflections on mindful living, nutrition, spirituality, movement and the everyday art of caring for ourselves.</p>
  </div>
</section>

<section class="sec sec--tight">
  <div class="wrap narrow">
    ${fill('Bản nháp', '<p>Ba bài dưới đây mình viết theo giọng thương hiệu để J thấy bố cục và nhịp đọc. J thay bằng bài của mình, hoặc sửa lại cho thành giọng J. Đừng đăng nguyên văn nếu J chưa đọc.</p>')}
  </div>
</section>

<section class="sec sec--tight">
  <div class="wrap narrow essays">
    ${essay('than', 'The body is not a project', [
      'Somewhere along the way, most of us learned to treat the body as a problem with a deadline. Something to be corrected, tightened, measured, brought into line before we are allowed to feel at ease in it.',
      'I understand where that comes from. It is hard to live in a culture that rewards pushing through, and very easy to bring that same pressure into the one place that asks for the opposite.',
      'The body is not a project. It is the place where the day happens. It carries you to the kitchen, holds your child, sits with your tiredness at the end of a long afternoon. It has been doing this without applause for your whole life.',
      'So the invitation is not to work harder at it. It is to listen a little more often. Where are you holding? Where have you stopped breathing? What would rest look like today, not in theory, but in the next hour?',
      'Small attention, repeated, changes more than a strict plan that lasts three weeks. The body responds to being noticed the way soil responds to rain: slowly, and then all at once.',
      'If you are beginning, begin with something you already do. Walk to the end of the street and notice your feet. Stand in the doorway and take three long breaths before going in. That is enough to start. It has always been enough.'
    ])}
    ${essay('sang', 'What a quiet morning actually does', [
      'There is a particular kind of morning that changes the shape of a day, and it has nothing to do with waking at five or owning a linen robe.',
      'It begins with ten minutes that belong to no one. Before the phone, before the news, before the first message that asks something of you. A cup of something warm. A window. The sound of the street waking up, or the garden, or the rain.',
      'We tend to think of such mornings as a luxury, something to return to when life is less busy. In practice it is the other way around. The quiet morning is what makes the busy day bearable, not because it fixes anything, but because it reminds you who is having the day.',
      'Try this without turning it into a project. Sit somewhere with light. Let your shoulders drop. Notice one thing that is pleasant and small: the warmth of the cup, the air on your arms, a bird being unreasonable outside. When the mind runs ahead into the day, come back. Not once, many times. That returning is the practice.',
      'Nothing dramatic will happen. You will not become a different person by Thursday. But the day will have a slightly different centre, and things that usually arrive as emergencies may arrive as what they are: things to do, one after another.',
      'Ten minutes. No app. No streak. If you miss a week, begin again.'
    ])}
    ${essay('an', 'Eating as attention', [
      'Most of us eat while doing something else. Standing at the counter, walking to the car, reading, answering a message that could have waited. The food goes in and the day goes on, and by evening it is hard to remember what we had.',
      'None of this is a moral failing. It is simply what happens when attention is spread thin.',
      'There is an old and very unglamorous idea that what nourishes us is not only what is on the plate, but the way we meet it. A meal eaten slowly, sitting down, is a different meal from the same food eaten in a hurry. Not nutritionally, exactly. Something else.',
      'You can test this without changing your diet at all. Take one meal this week and give it five more minutes than usual. Sit. Look at the food before starting. Notice the first three bites as if you had not eaten this before. Put the fork down once, halfway.',
      'What tends to happen is not a revelation, just a small correction. You notice you were hungrier, or less hungry, than you thought. You notice the food is better than you assumed. You stop a little before full.',
      'Food is one of the few parts of a day that asks for the body and offers something back at the same time. It is worth a little attention. Not perfect attention. A little.'
    ])}
  </div>
</section>`;

  /* ---------------- CONTACT ---------------- */
  const contact = `
<section class="sec sec--tight">
  <div class="wrap">
    <p class="nhan hien">Contact</p>
    <h1 class="hien" style="max-width:18ch;margin-top:1rem">Begin where you are.</h1>
    <p class="hero__lead hien" style="margin-top:1.6rem">There is no perfect moment to begin caring for yourself. If something here has stayed with you, write to me. A first conversation is simply a conversation.</p>
  </div>
</section>

<section class="sec sec--dark">
  <div class="wrap split">
    <div class="split__body hien">
      <div class="lien-he">
        <dl>
          <div><dt>Email</dt><dd>${gap('cần điền')}</dd></div>
          <div><dt>WhatsApp</dt><dd>${gap('cần điền')}</dd></div>
          <div><dt>Instagram</dt><dd>${gap('cần điền')}</dd></div>
          <div><dt>Where</dt><dd>${B.city} ${gap('cần xác nhận')}</dd></div>
          <div><dt>Languages</dt><dd>${gap('cần điền')}</dd></div>
        </dl>
      </div>
      <div class="can-dien">
        <span class="nhan">Cần J điền</span>
        <p>Bốn chỗ trống ở trên là bốn thứ mình không được tự đặt: email, số WhatsApp, tài khoản Instagram, và nơi hành nghề. Ghi đúng cái J dùng, đừng tạo email mới nếu J chưa muốn.</p>
      </div>
    </div>
    <div class="split__body hien">
      <form class="form" novalidate>
        <label>Your name <input type="text" name="ten" autocomplete="name" placeholder="Name"></label>
        <label>Email <input type="email" name="email" autocomplete="email" placeholder="you@example.com"></label>
        <label>What brings you here <textarea name="loi-nhan" placeholder="A few lines is enough."></textarea></label>
        <button class="btn btn--sang" type="submit" disabled>Send</button>
      </form>
      <div class="can-dien" style="margin-top:1.4rem">
        <span class="nhan">Cần làm sau</span>
        <p>Form này chưa gửi được ở đâu cả, nên nút Send đang bị khoá. Khi J chốt email nhận, mình nối form vào đó (một dịch vụ gửi form miễn phí là đủ) rồi mở nút.</p>
      </div>
    </div>
  </div>
</section>

<section class="sec sec--linen2">
  <div class="wrap narrow">
    <div class="hien">
      <h2>If you are in crisis</h2>
      <p style="margin-top:1rem">This site is not a crisis service. If you are in danger or in acute distress, please contact your local emergency number or a crisis line in your country first, before writing here.</p>
      <p style="margin-top:1rem"><a class="link" href="legal/disclaimer.html">Wellbeing disclaimer</a></p>
    </div>
  </div>
</section>`;

  /* ---------------- LEGAL ---------------- */
  const disclaimer = `
<section class="sec sec--tight">
  <div class="wrap narrow">
    <p class="nhan hien">Legal</p>
    <h1 class="hien" style="margin-top:1rem">Wellbeing disclaimer</h1>
    <p class="chi-dan hien" style="margin-top:1.4rem">Last updated: ${gap('ngày')}</p>
  </div>
</section>

<section class="sec sec--tight">
  <div class="wrap narrow">
    <h2>English</h2>
    <p style="margin-top:1rem">The information and practices shared on this website are intended for general wellbeing, educational and lifestyle purposes. They are not intended to diagnose, treat or cure medical or psychological conditions, nor do they replace professional healthcare advice.</p>
    <p>Activities are offered within the practitioner's qualifications and scope of practice. Individual needs, age and physical abilities should be considered before participation.</p>
  </div>
</section>

<section class="sec sec--tight">
  <div class="wrap narrow">
    <h2>Tiếng Việt</h2>
    <p style="margin-top:1rem">Các thông tin và hoạt động trên website nhằm mục đích giáo dục, nâng cao nhận thức và hỗ trợ lối sống lành mạnh. Nội dung không thay thế việc chẩn đoán, điều trị hoặc tư vấn từ chuyên gia y tế và sức khỏe tâm thần. Các hoạt động cần được thực hiện trong phạm vi năng lực chuyên môn, có cân nhắc đến độ tuổi, thể trạng và nhu cầu của từng người.</p>
    <p>Với các chương trình cho trẻ em và người cao tuổi, cần bổ sung hướng dẫn an toàn và điều kiện tham gia phù hợp.</p>
  </div>
</section>

<section class="sec sec--linen2">
  <div class="wrap narrow">
    ${fill('Cần J điền', `<ul>
      <li>Tên đầy đủ của người hành nghề, và tên thương hiệu dùng trên giấy tờ.</li>
      <li>Email nhận câu hỏi về nội dung này.</li>
      <li>Ngày cập nhật, sau khi J đọc lại.</li>
      <li>Nếu J có đăng ký hành nghề hoặc hiệp hội nghề nghiệp: tên và số đăng ký.</li>
    </ul>`)}
  </div>
</section>`;

  const privacy = `
<section class="sec sec--tight">
  <div class="wrap narrow">
    <p class="nhan hien">Legal</p>
    <h1 class="hien" style="margin-top:1rem">Privacy policy</h1>
    <p class="chi-dan hien" style="margin-top:1.4rem">Last updated: ${gap('ngày')}</p>
  </div>
</section>

<section class="sec sec--tight">
  <div class="wrap narrow">
    ${fill('Bản nháp &middot; cần J đọc lại', '<p>Đây là bản nháp mình viết cho đúng thực tế của site (một trang tĩnh, một form liên hệ, không có tài khoản người dùng, không có thanh toán). J đọc lại, sửa chỗ nào không đúng, và nếu cần thì nhờ người có chuyên môn xem qua trước khi đăng.</p>')}
  </div>
</section>

<section class="sec sec--tight">
  <div class="wrap narrow">
    <h2>What this site collects</h2>
    <p style="margin-top:1rem">If you write through the contact form, we receive the name, email address and message you choose to send. Nothing else is collected through the form. This site does not create accounts, take payments or store information in your browser beyond what is needed to display the page.</p>
    <h2 style="margin-top:2.4rem">Why it is collected</h2>
    <p style="margin-top:1rem">Only to reply to you and, if you decide to continue, to arrange a session. Your message is not added to a mailing list and is not sold or shared for marketing.</p>
    <h2 style="margin-top:2.4rem">How long it is kept</h2>
    <p style="margin-top:1rem">Messages are kept for as long as needed to answer you and to keep a record of any sessions we agree to. You can ask for your message to be deleted at any time.</p>
    <h2 style="margin-top:2.4rem">Who else is involved</h2>
    <p style="margin-top:1rem">The site is hosted on GitHub Pages. The contact form, once connected, will be handled by a form service named here before the site is published. ${gap('tên dịch vụ')}</p>
    <h2 style="margin-top:2.4rem">Your choices</h2>
    <p style="margin-top:1rem">You can ask what has been kept about you, ask for a copy, or ask for it to be deleted. Write to ${gap('email')} and it will be handled.</p>
    <h2 style="margin-top:2.4rem">Cookies and analytics</h2>
    <p style="margin-top:1rem">This site sets no cookies of its own and runs no analytics. If analytics is added later, this page will say so first.</p>
  </div>
</section>

<section class="sec sec--linen2">
  <div class="wrap narrow">
    ${fill('Cần J điền', `<ul>
      <li>Tên pháp nhân hoặc cá nhân chịu trách nhiệm dữ liệu (thường là tên J).</li>
      <li>Email nhận yêu cầu về dữ liệu.</li>
      <li>Dịch vụ gửi form, nếu có dùng.</li>
      <li>Ngày cập nhật.</li>
    </ul>`)}
  </div>
</section>`;

  return [
    { file: 'index.html', nav: 'home', title: 'Holistic wellbeing in Bali spirit', desc: 'A gentle return to yourself. Holistic wellbeing through mindfulness, movement, nutrition, spiritual awareness and creative practice.', body: home },
    { file: 'about.html', nav: 'about', title: 'About the practice', desc: 'A practice rooted in compassion: how the work is done, what it is and what it is not.', body: about },
    { file: 'approach.html', nav: 'approach', title: 'The five pillars', desc: 'Body and movement, mind and awareness, spirit and inner growth, nutrition and nourishment, creative expression.', body: approach },
    { file: 'services.html', nav: 'services', title: 'Practice and workshops', desc: 'One to one sessions, small group workshops, retreat days, sessions for children, families and older adults.', body: services },
    { file: 'journal.html', nav: 'journal', title: 'Journal', desc: 'Reflections on mindful living, nutrition, spirituality, movement and the everyday art of caring for ourselves.', body: journal },
    { file: 'contact.html', nav: 'contact', title: 'Contact', desc: 'Write a first message. A first conversation is simply a conversation.', body: contact },
    { file: 'legal/disclaimer.html', nav: '', title: 'Wellbeing disclaimer', desc: 'The information and practices shared on this website are for general wellbeing and education, and do not replace professional healthcare advice.', body: disclaimer },
    { file: 'legal/privacy.html', nav: '', title: 'Privacy policy', desc: 'What this site collects, why, how long it is kept and how to ask for it to be removed.', body: privacy }
  ];
}
