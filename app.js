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
      musicLabel:'موسیقی',musicPlay:'پخش موسیقی',musicPause:'توقف موسیقی',copied:'شناسه کپی شد.',otherChannels:'سایر راه‌های ارتباطی',viewChannels:'مشاهده همه راه‌ها ↗',contactTeaser:'یک مسیر ساده برای شروع همکاری',contactTeaserDesc:'پیام خودت را در پیام‌رسان دلخواه بفرست.',contactDialogTitle:'راه‌های ارتباطی',contactDialogDesc:'یک پیام‌رسان را انتخاب کن یا شناسه را کپی کن.',publicId:'شناسه ارتباطی',copyId:'کپی شناسه',homePortfolio:'نمونه‌کارها',homePortfolioDesc:'پروژه‌ها و کارهای منتخب',homeServices:'خدمات',homeServicesDesc:'وب، گرافیک، ویدئو و هوش مصنوعی',homeCapabilities:'توانایی‌ها',homeCapabilitiesDesc:'حوزه‌ها و ابزارهای کاری',homeAbout:'درباره من',homeAboutDesc:'آشنایی با علی رمضانی و ALI.R',homeContact:'ارتباط',homeContactDesc:'راه‌های ارتباط و همکاری',pagePortfolioTitle:'نمونه‌کارهای دیجیتال',pagePortfolioDesc:'پروژه‌ها و تجربه‌هایی که از ایده به محصول قابل استفاده رسیده‌اند.',pageServicesTitle:'خدمات دیجیتال',pageServicesDesc:'از طراحی وب و گرافیک تا تولید ویدئو و محتوای هوشمند.',pageCapabilitiesTitle:'توانایی‌ها و حوزه‌های کاری',pageCapabilitiesDesc:'زمینه‌هایی که در پروژه‌های دیجیتال به کار می‌گیرم.',pageAboutTitle:'درباره علی رمضانی',pageAboutDesc:'آشنایی با مسیر فعالیت، پروژه‌ها و هویت دیجیتال ALI.R.',pageContactTitle:'راه‌های ارتباطی',pageContactDesc:'برای شروع گفت‌وگو یا بررسی یک پروژه از راه ارتباطی دلخواهت استفاده کن.',      helloReply:'من راهنمای محلی سایت ALI.R هستم. می‌توانم درباره خدمات، نمونه‌کارها و روش ارتباط راهنمایی کنم.',servicesReply:'زمینه‌های فعالیت شامل طراحی و توسعه وب‌سایت، طراحی گرافیک و پوستر، تولید تصویر با هوش مصنوعی، ویدئو و موشن‌گرافیک، طراحی رابط کاربری و ساخت ابزارهای دیجیتال است.',projectsReply:'سه پروژه معرفی‌شده عبارت‌اند از نبض سالم، نقشینو و دقیق‌یار. لینک هرکدام در بخش نمونه‌کارها قرار دارد.',contactReply:'برای ارتباط می‌توانی از تلگرام، شاد، ایتا یا بله استفاده کنی. لینک‌ها در صفحه ارتباط قرار دارند.',videoReply:'برای ویدئوهای کوتاه معرفی محصول، متحرک‌سازی تصویر و موشن‌گرافیک می‌توانیم درباره هدف، زمان و سبک خروجی گفت‌وگو کنیم. هزینه ابزارهای جانبی و دستمزد اجرا باید شفاف بررسی شوند.',unknownReply:'برای پاسخ دقیق‌تر، از بخش خدمات، نمونه‌کارها یا ارتباط استفاده کن. این راهنمای فعلی هنوز به سرویس هوش مصنوعی آنلاین متصل نیست.'
    },
    en: {
      skip:'Skip to main content',name:'Ali Ramezani',status:'Open to collaboration',navHome:'Home',navPortfolio:'Portfolio',navServices:'Services',navCapabilities:'Capabilities',navAbout:'About',navContact:'Contact',settings:'Settings',heroEyebrow:'CREATIVE TECHNOLOGY STUDIO',heroHello:"Hi, I'm Ali Ramezani",heroTitle:'From idea to digital product',heroDescription:'Web design, programming and digital creation — turning early ideas into useful, carefully crafted experiences.',heroWork:'Explore projects',heroContact:'Start a conversation',heroAvailable:'Open to new ideas',photoLabel:'BEHIND THE BUILD',stripWeb:'Web development',stripDesign:'Graphic design',stripAI:'AI creation',stripMotion:'Video & motion',portfolioTitle:'Selected projects',portfolioDesc:'A few digital experiences developed from an idea into usable products.',portfolioCta:'Have a project in mind?',projectTypeEdu:'Education project',projectTypeTool:'Creative tool',projectTypeResearch:'Research project',projectNabz:'Nabz Salem',projectNabzDesc:'An educational and interactive experience focused on life skills, awareness and purposeful learning.',projectNagh:'Naghshino',projectNaghDesc:'A tool for designing and creating digital wallpapers with customization and image export.',projectDaghigh:'Daghighyar',projectDaghighDesc:'A learning and planning companion for students, focused on accuracy, analysis and learning from mistakes.',openProject:'View project ↗',servicesTitle:'From code to visual craft',servicesDesc:'Digital services for creating, presenting and developing ideas and products.',serviceWeb:'Website design & development',serviceWebDesc:'Personal, showcase and project websites with a focus on speed, usability and responsive mobile layouts.',serviceGraphic:'Graphic & poster design',serviceGraphicDesc:'Posters, visual content and promotional graphics tailored to a product, event or project identity.',serviceAI:'AI-assisted image creation',serviceAIDesc:'Conceptual, promotional and custom visuals created with modern AI tools.',serviceVideo:'Video & motion graphics',serviceVideoDesc:'Short product and project videos, animated still images and promotional motion graphics using modern, cost-conscious workflows.',serviceUI:'Interface design',serviceUIDesc:'Clear, organized digital experiences designed for different screen sizes and real-world use.',serviceTools:'Digital tools',serviceToolsDesc:'Useful tools and interactive experiences that turn needs into practical solutions.',videoTitle:'Give your images movement.',videoDesc:'Introducing a product or project does not always require a film crew or a heavy production budget. By combining images, motion, editing and modern tools, short creative videos can be produced with an emphasis on efficient production costs and transparent creative fees.',videoPoint1:'Product introduction videos',videoPoint2:'Animated still images',videoPoint3:'Short motion graphics',videoCta:'Discuss a video idea',capabilitiesTitle:'Tools in service of ideas',capabilitiesDesc:'The areas I bring into digital projects.',capWeb:'Web development & coding',capDesign:'Interface & visual design',capAI:'AI-assisted content',capMotion:'Video & motion',aboutTitle:'I like building, not just watching.',aboutDesc:'I’m Ali Ramezani. I work across web design and development, digital tools and creative content. Each project is an opportunity to understand a problem, shape a useful solution and turn it into a real outcome.',aboutDesc2:'ALI.R is the digital identity of my work — a place to share projects, design experiments and the process of turning ideas into products.',aboutCta:'Let’s talk about your project',contactTitle:'Have an idea?<br>Let’s start here.',contactDesc:'Get in touch to discuss a website, digital content or a possible collaboration.',contactCta:'Connect on Telegram',footerCopy:'Designed and developed with creativity, technology and care.',settingsTitle:'Experience settings',themeLabel:'Appearance',themeDesc:'Choose light or dark mode.',light:'Light',dark:'Dark',languageLabel:'Language',languageDesc:'All site sections will switch language.',soundLabel:'Ambient sound',soundDesc:'Playback starts only when you choose.',soundOn:'On',soundOff:'Off',volumeLabel:'Volume',settingsNote:'Preferences are saved in this browser. Audio never starts automatically.',chatOpen:'ALI.R guide',chatTitle:'ALI.R guide',chatSubtitle:'Local site assistant',chatWelcome:'Hi! I’m the local ALI.R guide. Ask about services, projects or ways to connect.',chatSuggest1:'What services are available?',chatSuggest2:'Which projects are featured?',chatPlaceholder:'Write a message...',chatDisclaimer:'This guide currently uses local, predefined responses.',musicLabel:'Music',musicPlay:'Play ambient music',musicPause:'Pause music',copied:'Contact ID copied.',otherChannels:'Other contact options',viewChannels:'View all channels ↗',contactTeaser:'A simple way to start working together',contactTeaserDesc:'Choose your preferred messaging app.',contactDialogTitle:'Contact options',contactDialogDesc:'Choose a messenger or copy the contact ID.',publicId:'Contact ID',copyId:'Copy ID',homePortfolio:'Portfolio',homePortfolioDesc:'Selected projects and work',homeServices:'Services',homeServicesDesc:'Web, visuals, video and AI',homeCapabilities:'Capabilities',homeCapabilitiesDesc:'Work areas and tools',homeAbout:'About',homeAboutDesc:'Meet Ali Ramezani and ALI.R',homeContact:'Contact',homeContactDesc:'Ways to connect and collaborate',pagePortfolioTitle:'Digital portfolio',pagePortfolioDesc:'Projects and experiences developed from ideas into usable products.',pageServicesTitle:'Digital services',pageServicesDesc:'From web and graphic design to video and AI-assisted content.',pageCapabilitiesTitle:'Capabilities and work areas',pageCapabilitiesDesc:'The areas I bring into digital projects.',pageAboutTitle:'About Ali Ramezani',pageAboutDesc:'A little about my work, projects and the ALI.R identity.',pageContactTitle:'Contact options',pageContactDesc:'Choose a channel to start a conversation or discuss a project.',helloReply:'I’m the local ALI.R site guide. I can help with services, projects and contact options.',servicesReply:'Services include website design and development, graphic and poster design, AI-assisted images, video and motion graphics, interface design and digital tools.',projectsReply:'The featured projects are Nabz Salem, Naghshino and Daghighyar. Their links are in the Portfolio section.',contactReply:'You can connect through Telegram, Shad, Eitaa or Bale. All links are on the Contact page.',videoReply:'For short product videos, animated imagery and motion graphics, we can discuss the goal, timing and visual style. External tool costs and creative fees should be reviewed transparently.',unknownReply:'For more detail, explore Services, Portfolio or Contact. This guide is not connected to an online AI service yet.'
    }
  };

  let language = storage.get('alir-language', 'fa');
  let theme = storage.get('alir-theme', 'light');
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
    const themeMeta = $('meta[name="theme-color"]'); if (themeMeta) themeMeta.content = theme === 'dark' ? '#171b18' : '#f4f3ef';
    $$('[data-theme-choice]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.themeChoice === theme)));
  }
  function updateLanguage(next) {
    language = next === 'en' ? 'en' : 'fa';
    root.lang = language === 'fa' ? 'fa-IR' : 'en'; root.dir = language === 'fa' ? 'rtl' : 'ltr';
    document.body.classList.toggle('is-english', language === 'en'); storage.set('alir-language', language);
    $$('[data-i18n]').forEach(el => { const val = translations[language][el.dataset.i18n]; if (val !== undefined) el.innerHTML = val; });
    $('#quickLang').textContent = language === 'fa' ? 'EN' : 'فا';
    $$('[data-lang-choice]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.langChoice === language)));
    const page=document.body.dataset.page||'home';
    const pageTitles={
      fa:{home:'علی رمضانی | ALI.R — طراحی وب، برنامه‌نویسی و تولید محتوای دیجیتال',portfolio:'نمونه‌کارهای علی رمضانی | ALI.R',services:'خدمات طراحی وب، گرافیک و ویدئو | ALI.R',capabilities:'توانایی‌ها و حوزه‌های کاری | ALI.R',about:'درباره علی رمضانی | ALI.R',contact:'راه‌های ارتباط با علی رمضانی | ALI.R'},
      en:{home:'Ali Ramezani | ALI.R — Web, Design & AI Creation',portfolio:'Portfolio | Ali Ramezani — ALI.R',services:'Services | Ali Ramezani — ALI.R',capabilities:'Capabilities | Ali Ramezani — ALI.R',about:'About Ali Ramezani | ALI.R',contact:'Contact | Ali Ramezani — ALI.R'}
    };
    document.title=pageTitles[language][page]||pageTitles[language].home;
    window.dispatchEvent(new CustomEvent('site:languagechange',{detail:{language}}));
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

  // Gentle electronic ambient pad. It is silent until the visitor chooses to play it.
  // Contact dialog and copy-to-clipboard controls.
  const contactDialog=$('#contactDialog');
  $$('.open-contact-dialog').forEach(button=>button.addEventListener('click',()=>contactDialog?.showModal()));
  $('#contactChannelsOpen')?.addEventListener('click',()=>contactDialog?.showModal());
  $('#contactDialogClose')?.addEventListener('click',()=>contactDialog?.close());
  contactDialog?.addEventListener('click',event=>{if(event.target===contactDialog)contactDialog.close();});
  $$('[data-copy-id]').forEach(button=>button.addEventListener('click',async()=>{
    const value=button.dataset.copyId||'@alili139222';
    try{
      if(navigator.clipboard?.writeText)await navigator.clipboard.writeText(value);
      else throw new Error('Clipboard API unavailable');
      toast(translations[language].copied);
    }catch{
      const input=document.createElement('textarea');input.value=value;input.style.position='fixed';input.style.opacity='0';document.body.append(input);input.select();
      let copied=false;try{copied=document.execCommand('copy');}catch{}input.remove();
      toast(copied?translations[language].copied:(language==='fa'?'شناسه: '+value:'ID: '+value));
    }
  }));

  // Open the matching item in the sidebar while every section uses its own HTML page.
  const currentPage=document.body.dataset.page||'home';
  $$('[data-page-link]').forEach(link=>link.classList.toggle('active',link.dataset.pageLink===currentPage));

  document.addEventListener('keydown', event => { if (event.key === 'Escape') closeSidebar(); });

  async function loadWorks() {
    const grid = $('#projectGrid');
    const filters = $('#projectFilters');
    if (!grid || !filters) return;
    const originalCards = [...grid.children];
    const labels = {
      fa: { all: 'همه', website: 'وب‌سایت', video: 'ویدئو', image: 'تصویر', open: 'مشاهده کار' },
      en: { all: 'All', website: 'Websites', video: 'Video', image: 'Images', open: 'View work' }
    };
    let items = [];
    let activeType = 'all';
    try {
      const response = await fetch(new URL('./works.json', document.baseURI), { cache: 'no-cache' });
      if (!response.ok) throw new Error('works.json could not be loaded');
      const data = await response.json();
      if (!Array.isArray(data)) throw new Error('works.json must contain an array');
      items = data.filter(item => item && ['website', 'video', 'image'].includes(item.type));
    } catch (error) {
      console.error('Portfolio data unavailable:', error);
    }

    const languageNow = () => root.lang.startsWith('en') ? 'en' : 'fa';
    const localText = (item, key, language) => item[key + (language === 'en' ? 'En' : 'Fa')] || item[key + (language === 'en' ? 'Fa' : 'En')] || '';
    const safeAsset = value => {
      if (typeof value !== 'string' || !value.trim()) return '';
      try { const url = new URL(value, document.baseURI); return url.origin === location.origin ? url.href : ''; }
      catch { return ''; }
    };
    const safeLink = value => {
      if (typeof value !== 'string' || !value.trim()) return '';
      try { const url = new URL(value); return ['https:', 'http:'].includes(url.protocol) ? url.href : ''; }
      catch { return ''; }
    };

    function addFallbackArt(container, title, type) {
      container.classList.add('work-art--fallback');
      const frame = document.createElement('span');
      frame.className = 'work-window';
      frame.setAttribute('aria-hidden', 'true');
      for (let i = 0; i < 3; i++) {
        const dot = document.createElement('i');
        frame.append(dot);
      }
      const label = document.createElement('span');
      label.className = 'art-overline';
      label.textContent = type.toUpperCase();
      const heading = document.createElement('strong');
      heading.className = 'art-title';
      heading.textContent = title;
      container.append(frame, label, heading);
    }

    function createCard(item, language) {
      const title = localText(item, 'title', language).trim();
      const description = localText(item, 'description', language).trim();
      const card = document.createElement('article');
      card.className = 'project-card work-card';
      card.dataset.workType = item.type;
      const cover = safeAsset(item.cover);
      const media = safeAsset(item.media);
      const website = safeLink(item.url);
      let art = document.createElement('div');
      art.className = 'project-art work-art';

      if (item.type === 'video' && media) {
        const video = document.createElement('video');
        video.src = media;
        video.controls = true;
        video.preload = 'none';
        video.playsInline = true;
        video.setAttribute('aria-label', title);
        if (cover) video.poster = cover;
        art.append(video);
      } else {
        const imagePath = item.type === 'image' ? (media || cover) : cover;
        const href = item.type === 'website' ? website : (item.type === 'image' ? imagePath : '');
        const visual = href ? document.createElement('a') : art;
        if (href) {
          visual.className = 'project-art work-art';
          visual.href = href;
          visual.target = '_blank';
          visual.rel = 'noopener noreferrer';
          visual.setAttribute('aria-label', title);
        }
        if (imagePath) {
          const image = document.createElement('img');
          image.src = imagePath;
          image.alt = localText(item, 'alt', language) || title;
          image.loading = 'lazy';
          image.decoding = 'async';
          visual.append(image);
        } else {
          addFallbackArt(visual, title, item.type);
        }
        if (href) art = visual;
      }

      const info = document.createElement('div');
      info.className = 'project-info';
      const meta = document.createElement('div');
      meta.className = 'project-meta';
      const typeLabel = document.createElement('span');
      typeLabel.textContent = labels[language][item.type];
      const year = document.createElement('span');
      year.textContent = item.year ? String(item.year) : '';
      meta.append(typeLabel, year);
      const heading = document.createElement('h3');
      heading.textContent = title;
      const copy = document.createElement('p');
      copy.textContent = description;
      info.append(meta, heading, copy);
      const footer = document.createElement('div');
      footer.className = 'project-foot';
      const category = document.createElement('span');
      category.textContent = item.type === 'website' ? 'WEB PROJECT' : item.type.toUpperCase();
      footer.append(category);
      const actionHref = item.type === 'website' ? website : (item.type === 'image' ? media || cover : '');
      if (actionHref) {
        const action = document.createElement('a');
        action.href = actionHref;
        action.target = '_blank';
        action.rel = 'noopener noreferrer';
        action.textContent = labels[language].open;
        footer.append(action);
      }
      info.append(footer);
      card.append(art, info);
      return card;
    }

    function render() {
      const language = languageNow();
      filters.replaceChildren();
      for (const type of ['all', 'website', 'video', 'image']) {
        const button = document.createElement('button');
        button.type = 'button';
        button.dataset.filter = type;
        button.setAttribute('aria-pressed', String(activeType === type));
        button.textContent = labels[language][type];
        filters.append(button);
      }
      grid.replaceChildren(...originalCards);
      for (const item of items) grid.append(createCard(item, language));
      for (const card of grid.querySelectorAll('.project-card')) {
        card.hidden = activeType !== 'all' && card.dataset.workType !== activeType;
      }
    }

    filters.addEventListener('click', event => {
      const button = event.target.closest('[data-filter]');
      if (!button) return;
      activeType = button.dataset.filter;
      render();
    });
    window.addEventListener('site:languagechange', render);
    render();
  }
  loadWorks();
})();
