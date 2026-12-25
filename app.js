(() => {
  'use strict';
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const root = document.documentElement;
  const storage = {
    get(key, fallback) { try { return localStorage.getItem(key) ?? fallback; } catch { return fallback; } },
    set(key, value) { try { localStorage.setItem(key, value); } catch { /* private browsing may block storage */ } }
  };

  const translations = {
    fa: {
      skip:'رفتن به محتوای اصلی',name:'علی رمضانی',status:'آماده برای همکاری',navHome:'خانه',navPortfolio:'نمونه‌کارها',navServices:'خدمات',navCapabilities:'توانایی‌ها',navAbout:'درباره من',navContact:'ارتباط',settings:'تنظیمات',heroEyebrow:'CREATIVE TECHNOLOGY STUDIO',heroHello:'سلام، من علی رمضانی هستم',heroTitle:'از ایده تا محصول دیجیتال',heroDescription:'طراحی وب، برنامه‌نویسی و خلق محتوای دیجیتال؛ از یک ایده خام تا تجربه‌ای کاربردی و خوش‌ساخت.',heroWork:'دیدن نمونه‌کارها',heroContact:'شروع گفتگو',heroAvailable:'برای ایده‌های تازه در دسترسم',photoLabel:'BEHIND THE BUILD',stripWeb:'طراحی و توسعه وب',stripDesign:'طراحی گرافیک',stripAI:'خلق با هوش مصنوعی',stripMotion:'ویدئو و موشن',portfolioTitle:'پروژه‌های منتخب',portfolioDesc:'چند تجربه دیجیتال که از ایده به محصول قابل استفاده رسیده‌اند.',portfolioCta:'پروژه‌ای در ذهن داری؟',projectTypeEdu:'پروژه آموزشی',projectTypeTool:'ابزار خلاقانه',projectTypeResearch:'پروژه پژوهشی',projectNabz:'نبض سالم',projectNabzDesc:'تجربه‌ای آموزشی و تعاملی با تمرکز بر مهارت‌های زندگی، آگاهی و یادگیری هدفمند.',projectNagh:'نقشینو',projectNaghDesc:'ابزاری برای طراحی و ساخت پس‌زمینه‌های دیجیتال با امکان شخصی‌سازی و خروجی تصویر.',projectDaghigh:'دقیق‌یار',projectDaghighDesc:'همراه یادگیری و برنامه‌ریزی دانش‌آموز با تمرکز بر دقت، تحلیل و یادگیری از اشتباهات.',openProject:'مشاهده پروژه ↗',servicesTitle:'از کد تا قاب تصویر',servicesDesc:'خدمات دیجیتال برای ساخت، معرفی و توسعه ایده‌ها و محصولات.',serviceWeb:'طراحی و توسعه وب‌سایت',serviceWebDesc:'وب‌سایت‌های شخصی، معرفی و پروژه‌محور با تمرکز بر سرعت، تجربه کاربری و نمایش درست در موبایل.',serviceGraphic:'طراحی گرافیک و پوستر',serviceGraphicDesc:'طراحی پوستر، محتوای بصری و تصاویر معرفی متناسب با هویت یک محصول، رویداد یا پروژه.',serviceAI:'تولید تصویر با هوش مصنوعی',serviceAIDesc:'خلق تصویرهای مفهومی، تبلیغاتی و اختصاصی با کمک ابزارهای نوین هوش مصنوعی.',serviceVideo:'ساخت ویدئو و موشن‌گرافیک',serviceVideoDesc:'ویدئوهای کوتاه معرفی محصول و پروژه، متحرک‌سازی تصاویر و موشن‌های تبلیغاتی با روش‌های نوین و روند تولید بهینه.',serviceUI:'طراحی رابط کاربری',serviceUIDesc:'چیدمان و طراحی تجربه‌های دیجیتال روشن، منظم و قابل استفاده در اندازه‌های مختلف صفحه.',serviceTools:'ابزارهای دیجیتال',serviceToolsDesc:'ساخت ابزارها و تجربه‌های تعاملی برای ساده‌ترکردن کارها و تبدیل نیازها به راه‌حل.',videoTitle:'به تصاویرت حرکت بده.',videoDesc:'برای معرفی یک محصول یا پروژه همیشه به گروه فیلم‌برداری و هزینه‌های سنگین نیاز نیست. با ترکیب تصاویر، حرکت، تدوین و ابزارهای نوین می‌توان ویدئوهای کوتاه و خلاقانه‌ای ساخت؛ با تمرکز بر بهینه‌کردن هزینه تولید و شفاف‌بودن دستمزد اجرا.',videoPoint1:'ویدئوی معرفی محصول',videoPoint2:'متحرک‌سازی تصاویر',videoPoint3:'موشن‌گرافیک کوتاه',videoCta:'درباره ایده ویدئویی صحبت کنیم',capabilitiesTitle:'ابزارها در خدمت ایده‌اند',capabilitiesDesc:'حوزه‌هایی که در پروژه‌های دیجیتال از آن‌ها استفاده می‌کنم.',capWeb:'توسعه وب و کدنویسی',capDesign:'طراحی رابط و گرافیک',capAI:'تولید محتوای هوشمند',capMotion:'ویدئو و حرکت',aboutTitle:'علاقه به ساختن، نه فقط تماشا کردن.',aboutDesc:'من علی رمضانی هستم؛ در زمینه طراحی و توسعه وب، ساخت ابزارهای دیجیتال و تولید محتوای خلاقانه فعالیت می‌کنم. برای من هر پروژه فرصتی است تا یک مسئله را بهتر بفهمم، راه‌حل مناسبی طراحی کنم و آن را به یک خروجی واقعی تبدیل کنم.',aboutDesc2:'ALI.R هویت دیجیتال فعالیت‌های من است؛ جایی برای نمایش پروژه‌ها، تجربه‌های طراحی و مسیر تبدیل ایده‌ها به محصول.',aboutCta:'بیا درباره پروژه‌ات صحبت کنیم',contactTitle:'یک ایده داری؟<br>از همین‌جا شروع کنیم.',contactDesc:'برای گفت‌وگو درباره طراحی وب‌سایت، تولید محتوای دیجیتال یا همکاری در یک پروژه پیام بده.',contactCta:'ارتباط در تلگرام',footerCopy:'طراحی و توسعه با خلاقیت، فناوری و دقت.',settingsTitle:'تنظیمات تجربه',themeLabel:'پوسته سایت',themeDesc:'ظاهر روشن یا تیره را انتخاب کن.',light:'روشن',dark:'تیره',languageLabel:'زبان',languageDesc:'زبان همه بخش‌های سایت تغییر می‌کند.',soundLabel:'صدای محیطی',soundDesc:'پخش فقط پس از انتخاب تو شروع می‌شود.',soundOn:'روشن',soundOff:'خاموش',volumeLabel:'میزان صدا',settingsNote:'تنظیمات روی همین مرورگر ذخیره می‌شوند. موسیقی خودکار پخش نمی‌شود.',chatOpen:'راهنمای ALI.R',chatTitle:'راهنمای ALI.R',chatSubtitle:'پاسخ‌گوی محلی سایت',chatWelcome:'سلام! من راهنمای محلی ALI.R هستم. درباره خدمات، پروژه‌ها یا راه‌های ارتباطی سؤال کن.',chatSuggest1:'چه خدماتی ارائه می‌شود؟',chatSuggest2:'نمونه‌کارها کدام‌اند؟',chatPlaceholder:'پیامت را بنویس...',chatDisclaimer:'این راهنما فعلاً پاسخ‌های محلی و ازپیش‌تعریف‌شده دارد.',
      helloReply:'من راهنمای محلی سایت ALI.R هستم. می‌توانم درباره خدمات، نمونه‌کارها و روش ارتباط راهنمایی کنم.',servicesReply:'زمینه‌های فعالیت شامل طراحی و توسعه وب‌سایت، طراحی گرافیک و پوستر، تولید تصویر با هوش مصنوعی، ویدئو و موشن‌گرافیک، طراحی رابط کاربری و ساخت ابزارهای دیجیتال است.',projectsReply:'سه پروژه معرفی‌شده عبارت‌اند از نبض سالم، نقشینو و دقیق‌یار. لینک هرکدام در بخش نمونه‌کارها قرار دارد.',contactReply:'برای ارتباط می‌توانی از تلگرام، شاد، ایتا، بله یا GitHub استفاده کنی. لینک‌ها در بخش ارتباط قرار دارند.',videoReply:'برای ویدئوهای کوتاه معرفی محصول، متحرک‌سازی تصویر و موشن‌گرافیک می‌توانیم درباره هدف، زمان و سبک خروجی گفت‌وگو کنیم. هزینه ابزارهای جانبی و دستمزد اجرا باید شفاف بررسی شوند.',unknownReply:'برای پاسخ دقیق‌تر، از بخش خدمات، نمونه‌کارها یا ارتباط استفاده کن. این راهنمای فعلی هنوز به سرویس هوش مصنوعی آنلاین متصل نیست.'
    },
    en: {
      skip:'Skip to main content',name:'Ali Ramezani',status:'Open to collaboration',navHome:'Home',navPortfolio:'Portfolio',navServices:'Services',navCapabilities:'Capabilities',navAbout:'About',navContact:'Contact',settings:'Settings',heroEyebrow:'CREATIVE TECHNOLOGY STUDIO',heroHello:"Hi, I'm Ali Ramezani",heroTitle:'From idea to digital product',heroDescription:'Web design, programming and digital creation — turning early ideas into useful, carefully crafted experiences.',heroWork:'Explore projects',heroContact:'Start a conversation',heroAvailable:'Open to new ideas',photoLabel:'BEHIND THE BUILD',stripWeb:'Web development',stripDesign:'Graphic design',stripAI:'AI creation',stripMotion:'Video & motion',portfolioTitle:'Selected projects',portfolioDesc:'A few digital experiences developed from an idea into usable products.',portfolioCta:'Have a project in mind?',projectTypeEdu:'Education project',projectTypeTool:'Creative tool',projectTypeResearch:'Research project',projectNabz:'Nabz Salem',projectNabzDesc:'An educational and interactive experience focused on life skills, awareness and purposeful learning.',projectNagh:'Naghshino',projectNaghDesc:'A tool for designing and creating digital wallpapers with customization and image export.',projectDaghigh:'Daghighyar',projectDaghighDesc:'A learning and planning companion for students, focused on accuracy, analysis and learning from mistakes.',openProject:'View project ↗',servicesTitle:'From code to visual craft',servicesDesc:'Digital services for creating, presenting and developing ideas and products.',serviceWeb:'Website design & development',serviceWebDesc:'Personal, showcase and project websites with a focus on speed, usability and responsive mobile layouts.',serviceGraphic:'Graphic & poster design',serviceGraphicDesc:'Posters, visual content and promotional graphics tailored to a product, event or project identity.',serviceAI:'AI-assisted image creation',serviceAIDesc:'Conceptual, promotional and custom visuals created with modern AI tools.',serviceVideo:'Video & motion graphics',serviceVideoDesc:'Short product and project videos, animated still images and promotional motion graphics using modern, cost-conscious workflows.',serviceUI:'Interface design',serviceUIDesc:'Clear, organized digital experiences designed for different screen sizes and real-world use.',serviceTools:'Digital tools',serviceToolsDesc:'Useful tools and interactive experiences that turn needs into practical solutions.',videoTitle:'Give your images movement.',videoDesc:'Introducing a product or project does not always require a film crew or a heavy production budget. By combining images, motion, editing and modern tools, short creative videos can be produced with an emphasis on efficient production costs and transparent creative fees.',videoPoint1:'Product introduction videos',videoPoint2:'Animated still images',videoPoint3:'Short motion graphics',videoCta:'Discuss a video idea',capabilitiesTitle:'Tools in service of ideas',capabilitiesDesc:'The areas I bring into digital projects.',capWeb:'Web development & coding',capDesign:'Interface & visual design',capAI:'AI-assisted content',capMotion:'Video & motion',aboutTitle:'I like building, not just watching.',aboutDesc:'I’m Ali Ramezani. I work across web design and development, digital tools and creative content. Each project is an opportunity to understand a problem, shape a useful solution and turn it into a real outcome.',aboutDesc2:'ALI.R is the digital identity of my work — a place to share projects, design experiments and the process of turning ideas into products.',aboutCta:'Let’s talk about your project',contactTitle:'Have an idea?<br>Let’s start here.',contactDesc:'Get in touch to discuss a website, digital content or a possible collaboration.',contactCta:'Connect on Telegram',footerCopy:'Designed and developed with creativity, technology and care.',settingsTitle:'Experience settings',themeLabel:'Appearance',themeDesc:'Choose light or dark mode.',light:'Light',dark:'Dark',languageLabel:'Language',languageDesc:'All site sections will switch language.',soundLabel:'Ambient sound',soundDesc:'Playback starts only when you choose.',soundOn:'On',soundOff:'Off',volumeLabel:'Volume',settingsNote:'Preferences are saved in this browser. Audio never starts automatically.',chatOpen:'ALI.R guide',chatTitle:'ALI.R guide',chatSubtitle:'Local site assistant',chatWelcome:'Hi! I’m the local ALI.R guide. Ask about services, projects or ways to connect.',chatSuggest1:'What services are available?',chatSuggest2:'Which projects are featured?',chatPlaceholder:'Write a message...',chatDisclaimer:'This guide currently uses local, predefined responses.',helloReply:'I’m the local ALI.R site guide. I can help with services, projects and contact options.',servicesReply:'Services include website design and development, graphic and poster design, AI-assisted images, video and motion graphics, interface design and digital tools.',projectsReply:'The featured projects are Nabz Salem, Naghshino and Daghighyar. Their links are in the Portfolio section.',contactReply:'You can connect through Telegram, Shad, Eitaa, Bale or GitHub. All links are in the Contact section.',videoReply:'For short product videos, animated imagery and motion graphics, we can discuss the goal, timing and visual style. External tool costs and creative fees should be reviewed transparently.',unknownReply:'For more detail, explore Services, Portfolio or Contact. This guide is not connected to an online AI service yet.'
    }
  };

  let language = storage.get('alir-language', 'fa');
  let theme = storage.get('alir-theme', 'dark');
  if (!translations[language]) language = 'fa';
  if (!['light','dark'].includes(theme)) theme = 'dark';
  const settingsDialog = $('#settingsDialog');
  const sidebar = $('#sidebar');
  const scrim = $('#sidebarScrim');
  const toast = (message) => {
    const el = $('#toast'); if (!el) return;
    el.textContent = message; el.classList.add('show');
    window.clearTimeout(toast.timer); toast.timer = window.setTimeout(() => el.classList.remove('show'), 2200);
  };
  function updateTheme(next) {
    theme = next === 'light' ? 'light' : 'dark';
    root.dataset.theme = theme; storage.set('alir-theme', theme);
    $$('[data-theme-choice]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.themeChoice === theme)));
  }
  function updateLanguage(next) {
    language = next === 'en' ? 'en' : 'fa';
    root.lang = language === 'fa' ? 'fa-IR' : 'en'; root.dir = language === 'fa' ? 'rtl' : 'ltr';
    document.body.classList.toggle('is-english', language === 'en'); storage.set('alir-language', language);
    $$('[data-i18n]').forEach(el => { const val = translations[language][el.dataset.i18n]; if (val !== undefined) el.innerHTML = val; });
    $('#chatInput').placeholder = translations[language].chatPlaceholder;
    $('#quickLang').textContent = language === 'fa' ? 'EN' : 'فا';
    $$('[data-lang-choice]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.langChoice === language)));
    // Update document metadata for the active language while preserving one canonical URL.
    document.title = language === 'fa' ? 'علی رمضانی | ALI.R — طراحی وب، برنامه‌نویسی و تولید محتوای دیجیتال' : 'Ali Ramezani | ALI.R — Web Development, Design & AI Creation';
    const description = $('meta[name="description"]');
    if (description) description.content = language === 'fa' ? 'علی رمضانی | ALI.R؛ طراحی و توسعه وب‌سایت، برنامه‌نویسی، طراحی گرافیک، تولید تصویر و ویدئو با هوش مصنوعی و موشن‌گرافیک.' : 'Ali Ramezani | ALI.R — Web development, programming, graphic design, AI-assisted image and video creation, and motion graphics.';
  }
  updateTheme(theme); updateLanguage(language);

  function openSidebar() { sidebar.classList.add('open'); scrim.classList.add('visible'); $('#menuToggle').setAttribute('aria-expanded','true'); document.body.style.overflow = 'hidden'; }
  function closeSidebar() { sidebar.classList.remove('open'); scrim.classList.remove('visible'); $('#menuToggle').setAttribute('aria-expanded','false'); document.body.style.overflow = ''; }
  $('#menuToggle').addEventListener('click', openSidebar);
  $('#closeSidebar').addEventListener('click', closeSidebar);
  scrim.addEventListener('click', closeSidebar);
  $$('.nav-link').forEach(link => link.addEventListener('click', () => { closeSidebar(); $$('.nav-link').forEach(a => a.classList.toggle('active', a === link)); }));
  $('#settingsOpen').addEventListener('click', () => { closeSidebar(); settingsDialog.showModal(); });
  $('#mobileSettings').addEventListener('click', () => settingsDialog.showModal());
  $('#quickTheme').addEventListener('click', () => updateTheme(theme === 'dark' ? 'light' : 'dark'));
  $('#quickLang').addEventListener('click', () => updateLanguage(language === 'fa' ? 'en' : 'fa'));
  $$('[data-theme-choice]').forEach(button => button.addEventListener('click', () => updateTheme(button.dataset.themeChoice)));
  $$('[data-lang-choice]').forEach(button => button.addEventListener('click', () => updateLanguage(button.dataset.langChoice)));
  settingsDialog.addEventListener('click', event => { if (event.target === settingsDialog) settingsDialog.close(); });

  // A quiet generated ambient pad. It starts only after the visitor presses the sound control.
  let audioContext = null, audioNodes = null, audioEnabled = false;
  const volumeSlider = $('#volumeSlider'), volumeValue = $('#volumeValue');
  let volume = Number(storage.get('alir-volume', '18'));
  if (!Number.isFinite(volume)) volume = 18;
  volume = Math.max(0, Math.min(100, volume)); volumeSlider.value = String(volume); volumeValue.value = `${volume}%`;
  function buildAmbient() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) { toast(language === 'fa' ? 'پخش صدا در این مرورگر پشتیبانی نمی‌شود.' : 'Audio is not supported in this browser.'); return false; }
    if (!audioContext) {
      audioContext = new AudioCtx();
      const master = audioContext.createGain(); master.gain.value = 0; master.connect(audioContext.destination);
      const filter = audioContext.createBiquadFilter(); filter.type = 'lowpass'; filter.frequency.value = 420; filter.connect(master);
      const oscillatorA = audioContext.createOscillator(); oscillatorA.type = 'sine'; oscillatorA.frequency.value = 110; oscillatorA.connect(filter); oscillatorA.start();
      const oscillatorB = audioContext.createOscillator(); oscillatorB.type = 'sine'; oscillatorB.frequency.value = 164.81; oscillatorB.detune.value = 4; oscillatorB.connect(filter); oscillatorB.start();
      audioNodes = { master, oscillatorA, oscillatorB };
    }
    audioContext.resume(); return true;
  }
  function syncAudio() {
    $('#soundToggle').setAttribute('aria-pressed', String(audioEnabled));
    $('#soundToggle').textContent = audioEnabled ? translations[language].soundOn : translations[language].soundOff;
    if (audioNodes && audioContext) audioNodes.master.gain.setTargetAtTime(audioEnabled ? volume / 100 * 0.025 : 0, audioContext.currentTime, .35);
    storage.set('alir-sound', audioEnabled ? '1' : '0');
  }
  $('#soundToggle').addEventListener('click', () => {
    if (!audioEnabled) { if (!buildAmbient()) return; audioEnabled = true; }
    else audioEnabled = false;
    syncAudio();
  });
  volumeSlider.addEventListener('input', () => {
    volume = Number(volumeSlider.value); volumeValue.value = `${volume}%`; storage.set('alir-volume', String(volume)); syncAudio();
  });
  if (storage.get('alir-sound','0') === '1') { audioEnabled = false; syncAudio(); }

  const chatPanel = $('#chatPanel');
  function setChatOpen(open) { chatPanel.classList.toggle('open', open); chatPanel.setAttribute('aria-hidden', String(!open)); $('#chatLauncher').setAttribute('aria-expanded', String(open)); if (open) $('#chatInput').focus(); }
  $('#chatLauncher').addEventListener('click', () => setChatOpen(!chatPanel.classList.contains('open')));
  $('#chatClose').addEventListener('click', () => setChatOpen(false));
  function addChatMessage(text, kind) { const node = document.createElement('div'); node.className = `chat-message ${kind}`; node.textContent = text; $('#chatMessages').append(node); node.scrollIntoView({block:'nearest'}); }
  function getLocalReply(input) {
    const q = input.toLocaleLowerCase(); const t = translations[language];
    if (/خدمت|سرویس|service|what do you do|چه کار/.test(q)) return t.servicesReply;
    if (/پروژه|نمونه|portfolio|project|کارها/.test(q)) return t.projectsReply;
    if (/ارتباط|تماس|تلگرام|contact|connect|راه ارتباط/.test(q)) return t.contactReply;
    if (/ویدئو|ویدیو|موشن|video|motion|تبلیغ/.test(q)) return t.videoReply;
    if (/سلام|hello|hi\b/.test(q)) return t.helloReply;
    return t.unknownReply;
  }
  function submitChat(text) { const cleaned = text.trim(); if (!cleaned) return; addChatMessage(cleaned,'user'); $('#chatInput').value = ''; window.setTimeout(() => addChatMessage(getLocalReply(cleaned),'assistant'), 220); }
  $('#chatForm').addEventListener('submit', event => { event.preventDefault(); submitChat($('#chatInput').value); });
  $$('.chat-suggestions button').forEach(button => button.addEventListener('click', () => submitChat(button.dataset.question === 'services' ? translations[language].chatSuggest1 : translations[language].chatSuggest2)));

  const observer = ('IntersectionObserver' in window) ? new IntersectionObserver(entries => {
    entries.forEach(entry => { if (entry.isIntersecting) { const target = entry.target; target.classList.add('in-view'); observer.unobserve(target); } });
  }, {rootMargin:'0px 0px -35px 0px',threshold:.08}) : null;
  // Only low-cost opacity/transform transitions are used; content remains visible without JS.
  if (observer) $$('.project-card,.service-card,.strip-item,.capability-list>div').forEach(el => observer.observe(el));
  const sections = $$('main section[id]');
  if ('IntersectionObserver' in window) {
    const activeObserver = new IntersectionObserver(entries => {
      const visible = entries.filter(e => e.isIntersecting).sort((a,b) => b.intersectionRatio-a.intersectionRatio)[0];
      if (!visible) return;
      $$('.nav-link').forEach(link => link.classList.toggle('active', link.hash === `#${visible.target.id}`));
    }, {rootMargin:'-30% 0px -55% 0px',threshold:[0,.15,.4]});
    sections.forEach(section => activeObserver.observe(section));
  }
  $('#currentYear').textContent = String(new Date().getFullYear());
  document.addEventListener('keydown', event => { if (event.key === 'Escape') { closeSidebar(); setChatOpen(false); } });
})();
