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
    const page=document.body.dataset.page||'home';
    const pageTitles={
      fa:{home:'علی رمضانی | ALI.R — طراحی وب، برنامه‌نویسی و تولید محتوای دیجیتال',portfolio:'نمونه‌کارهای علی رمضانی | ALI.R',services:'خدمات طراحی وب، گرافیک و ویدئو | ALI.R',capabilities:'توانایی‌ها و حوزه‌های کاری | ALI.R',about:'درباره علی رمضانی | ALI.R',contact:'راه‌های ارتباط با علی رمضانی | ALI.R'},
      en:{home:'Ali Ramezani | ALI.R — Web, Design & AI Creation',portfolio:'Portfolio | Ali Ramezani — ALI.R',services:'Services | Ali Ramezani — ALI.R',capabilities:'Capabilities | Ali Ramezani — ALI.R',about:'About Ali Ramezani | ALI.R',contact:'Contact | Ali Ramezani — ALI.R'}
    };
    document.title=pageTitles[language][page]||pageTitles[language].home;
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

  // Gentle electronic ambient pad. It is silent until the visitor chooses to play it.
  let audioContext=null,audioMaster=null,audioVoices=[],audioEnabled=false,chordTimer=null,chordIndex=0;
  let volume=Number(storage.get('alir-volume','18'));
  if(!Number.isFinite(volume))volume=18;
  volume=Math.max(0,Math.min(100,volume));
  const volumeSlider=$('#volumeSlider'),volumeValue=$('#volumeValue');
  if(volumeSlider){volumeSlider.value=String(volume);if(volumeValue)volumeValue.value=volume+'%';}
  const chords=[[130.81,164.81,196,246.94],[110,164.81,196,220],[87.31,130.81,174.61,220],[98,146.83,196,246.94]];
  function renderMusicControls(){
    ['#musicToggleSidebar','#musicToggleMobile','#soundToggle'].forEach(sel=>{
      const button=$(sel);if(!button)return;
      button.setAttribute('aria-pressed',String(audioEnabled));
      if(sel==='#soundToggle')button.textContent=audioEnabled?translations[language].soundOn:translations[language].soundOff;
      else button.setAttribute('aria-label',audioEnabled?translations[language].musicPause:translations[language].musicPlay);
      button.classList.toggle('is-playing',audioEnabled);
    });
  }
  function setMusicGain(){
    if(!audioMaster||!audioContext)return;
    const target=audioEnabled?(volume/100)*0.07:0;
    audioMaster.gain.setTargetAtTime(target,audioContext.currentTime,1.15);
    storage.set('alir-volume',String(volume));
    if(volumeValue)volumeValue.value=volume+'%';
  }
  function nextChord(){
    if(!audioContext||!audioVoices.length)return;
    const chord=chords[chordIndex++%chords.length],now=audioContext.currentTime;
    audioVoices.forEach((voice,i)=>voice.frequency.setTargetAtTime(chord[i],now,2.7));
  }
  function createAmbient(){
    const Ctx=window.AudioContext||window.webkitAudioContext;
    if(!Ctx){toast(language==='fa'?'پخش موسیقی در این مرورگر پشتیبانی نمی‌شود.':'Audio is not supported in this browser.');return false;}
    if(audioContext)return true;
    audioContext=new Ctx();
    const master=audioContext.createGain();master.gain.value=0;master.connect(audioContext.destination);audioMaster=master;
    const filter=audioContext.createBiquadFilter();filter.type='lowpass';filter.frequency.value=1050;filter.Q.value=.45;filter.connect(master);
    const reverb=audioContext.createConvolver();
    const impulseLength=Math.floor(audioContext.sampleRate*1.35);
    const impulse=audioContext.createBuffer(2,impulseLength,audioContext.sampleRate);
    for(let ch=0;ch<2;ch++){
      const data=impulse.getChannelData(ch);
      for(let i=0;i<impulseLength;i++)data[i]=(Math.random()*2-1)*Math.pow(1-i/impulseLength,3.3)*.18;
    }
    reverb.buffer=impulse;
    const wet=audioContext.createGain();wet.gain.value=.18;reverb.connect(wet);wet.connect(master);
    const dry=audioContext.createGain();dry.gain.value=.88;dry.connect(master);
    filter.connect(dry);filter.connect(reverb);
    const initial=chords[0];
    initial.forEach((freq,i)=>{
      const osc=audioContext.createOscillator();osc.type=i===0?'sine':'triangle';osc.frequency.value=freq;
      const voiceGain=audioContext.createGain();voiceGain.gain.value=i===0?.12:.065;
      osc.connect(voiceGain);voiceGain.connect(filter);osc.start();audioVoices.push(osc);
    });
    const bass=audioContext.createOscillator();bass.type='sine';bass.frequency.value=65.41;
    const bassGain=audioContext.createGain();bassGain.gain.value=.035;bass.connect(bassGain);bassGain.connect(filter);bass.start();
    return true;
  }
  async function toggleAmbient(){
    if(!audioEnabled){
      if(!createAmbient())return;
      try{await audioContext.resume();}catch{toast(language==='fa'?'مرورگر اجازه پخش صدا نداد.':'The browser did not allow audio playback.');return;}
      audioEnabled=true;setMusicGain();nextChord();
      if(chordTimer)clearInterval(chordTimer);
      chordTimer=setInterval(nextChord,9000);
    }else{
      audioEnabled=false;renderMusicControls();
      if(chordTimer){clearInterval(chordTimer);chordTimer=null;}
      setMusicGain();
      window.setTimeout(()=>{if(!audioEnabled&&audioContext&&audioContext.state==='running')audioContext.suspend().catch(()=>{});},1500);
    }
    renderMusicControls();
  }
  ['#musicToggleSidebar','#musicToggleMobile','#soundToggle'].forEach(sel=>$(sel)?.addEventListener('click',toggleAmbient));
  volumeSlider?.addEventListener('input',()=>{
    volume=Number(volumeSlider.value);
    if(volumeValue)volumeValue.value=volume+'%';
    setMusicGain();
  });
  renderMusicControls();

  // Contact dialog and copy-to-clipboard controls.
  const contactDialog=$('#contactDialog');
  $('.open-contact-dialog').forEach(button=>button.addEventListener('click',()=>contactDialog?.showModal()));
  $('#contactChannelsOpen')?.addEventListener('click',()=>contactDialog?.showModal());
  $('#contactDialogClose')?.addEventListener('click',()=>contactDialog?.close());
  contactDialog?.addEventListener('click',event=>{if(event.target===contactDialog)contactDialog.close();});
  $('[data-copy-id]').forEach(button=>button.addEventListener('click',async()=>{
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
  $('[data-page-link]').forEach(link=>link.classList.toggle('active',link.dataset.pageLink===currentPage));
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

  // Navigation is page-based; no scroll observers or animation work runs while scrolling.\n    document.addEventListener('keydown', event => { if (event.key === 'Escape') { closeSidebar(); setChatOpen(false); } });
})();
