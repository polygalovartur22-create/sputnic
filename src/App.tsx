import { useState, useEffect, useCallback } from 'react';
import {
  Phone,
  MapPin,
  Clock,
  Menu,
  X,
  ChevronDown,
  Star,
  Shield,
  Users,
  Award,
  Briefcase,
  FileText,
  Heart,
  Car,
  Home,
  Banknote,
  HandshakeIcon,
  Scale,
  CheckCircle2,
  ArrowRight,
  MessageCircle,
  Send,
  ChevronUp,
  PhoneCall,
} from 'lucide-react';

/* ============================================
   Types
   ============================================ */
interface FAQItem {
  question: string;
  answer: string;
}

/* ============================================
   Data
   ============================================ */
const NAV_LINKS = [
  { label: 'О компании', href: '#about' },
  { label: 'Услуги', href: '#services' },
  { label: 'Преимущества', href: '#advantages' },
  { label: 'Кейсы', href: '#cases' },
  { label: 'Отзывы', href: '#reviews' },
  { label: 'Команда', href: '#team' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Контакты', href: '#contacts' },
];

const SERVICES = [
  {
    icon: Scale,
    title: 'Банкротство физических лиц',
    desc: 'Списываем долги перед банками, МФО и коллекторами. Защищаем ваше имущество и восстанавливаем финансовую свободу.',
  },
  {
    icon: Heart,
    title: 'Семейное право',
    desc: 'Расторжение брака, раздел имущества, алименты, определение места жительства детей и установление порядка общения.',
  },
  {
    icon: Banknote,
    title: 'Кредитные споры',
    desc: 'Оспариваем незаконные комиссии, снижаем проценты, реструктурируем долги перед банками и микрофинансовыми организациями.',
  },
  {
    icon: FileText,
    title: 'Наследственные дела',
    desc: 'Восстановление сроков принятия наследства, раздел наследственного имущества, оспаривание завещаний.',
  },
  {
    icon: Car,
    title: 'Споры по ДТП',
    desc: 'Взыскание ущерба при ДТП, споры со страховыми компаниями, лишение и возврат водительских прав.',
  },
  {
    icon: Briefcase,
    title: 'Взыскание долгов',
    desc: 'Взыскание задолженности по распискам и договорам. Представительство в суде и на стадии исполнительного производства.',
  },
  {
    icon: Shield,
    title: 'Защита прав потребителей',
    desc: 'Споры с продавцами и подрядчиками, возврат некачественного товара, компенсация морального вреда.',
  },
  {
    icon: Home,
    title: 'Жилищные вопросы',
    desc: 'Признание права пользования жилым помещением, выселение, раздел жилья, споры с управляющими компаниями.',
  },
];

const STATS = [
  { value: '10+', label: 'лет юридической практики' },
  { value: '2 000+', label: 'довольных клиентов' },
  { value: '6 800+', label: 'успешных дел' },
  { value: '98%', label: 'дел выиграно' },
];

const ADVANTAGES = [
  {
    icon: Shield,
    title: 'Гарантия результата',
    desc: 'Работаем по договору с фиксированной стоимостью. Если не достигнем результата — вернём деньги.',
  },
  {
    icon: Users,
    title: 'Команда экспертов',
    desc: 'Наши юристы специализируются в узких отраслях права — каждый случай ведёт профильный специалист.',
  },
  {
    icon: FileText,
    title: 'Бесплатная консультация',
    desc: 'Изучим ваши документы и оценим перспективы дела бесплатно. Вы узнаете все риски до начала работы.',
  },
  {
    icon: Award,
    title: 'Индивидуальный подход',
    desc: 'Разрабатываем стратегию под вашу ситуацию. Не шаблонные решения, а продуманный план действий.',
  },
  {
    icon: HandshakeIcon,
    title: 'Прозрачные условия',
    desc: 'Фиксированная цена, которая не меняется в ходе работы. Никаких скрытых платежей и доплат.',
  },
  {
    icon: Clock,
    title: 'Оперативная работа',
    desc: 'Начинаем работу в день обращения. Быстрая подготовка документов и представительство в суде.',
  },
];

const CASES = [
  {
    name: 'Крюкова Т.Г.',
    result: 'Списана сумма долга 586 000 ₽',
    detail: 'Сохранена квартира',
    category: 'Банкротство',
  },
  {
    name: 'Обрезков В.А.',
    result: 'Списана сумма долга 1 347 000 ₽',
    detail: 'Сохранён автомобиль',
    category: 'Банкротство',
  },
  {
    name: 'Рымач А.С.',
    result: 'Списана сумма долга 2 104 000 ₽',
    detail: 'Сохранён автомобиль',
    category: 'Банкротство',
  },
  {
    name: 'Серов А.В.',
    result: 'Списана сумма долга 1 928 000 ₽',
    detail: 'Сохранён автомобиль',
    category: 'Банкротство',
  },
  {
    name: 'Шмакова О.А.',
    result: 'Списана сумма долга 904 000 ₽',
    detail: 'Сохранена доля в квартире',
    category: 'Банкротство',
  },
  {
    name: 'Клиент А.',
    result: 'Взыскано 450 000 ₽ со страховой',
    detail: 'Полное возмещение ущерба ДТП',
    category: 'Споры по ДТП',
  },
];

const REVIEWS = [
  {
    name: 'Анна К.',
    text: 'Обратилась в «Спутник» по вопросу банкротства. Юристы подробно объяснили каждый этап, собрали все документы и успешно завершили дело. Долг в 1,2 млн рублей списан. Огромная благодарность за профессионализм!',
    rating: 5,
    service: 'Банкротство',
  },
  {
    name: 'Дмитрий С.',
    text: 'Помогли выиграть спор со страховой компанией после ДТП. Страховщики отказывали в выплате, но юристы «Спутника» добились полного возмещения ущерба. Рекомендую!',
    rating: 5,
    service: 'Споры по ДТП',
  },
  {
    name: 'Елена М.',
    text: 'Развелась с мужем, нужно было разделить совместно нажитое имущество. Юристы компании помогли отстоять мои права и получить справедливую долю. Очень благодарна за поддержку в сложный период.',
    rating: 5,
    service: 'Семейное право',
  },
  {
    name: 'Игорь В.',
    text: 'Долгое время не мог взыскать долг по расписке. Обратился в «Спутник» — и через 2 месяца деньги были на моём счёте. Работают быстро, чётко, без лишних обещаний. Всё по делу.',
    rating: 5,
    service: 'Взыскание долгов',
  },
];

const TEAM = [
  {
    name: 'Алексей Петров',
    role: 'Руководитель практики',
    specialty: 'Банкротство и кредитные споры',
    experience: '12 лет опыта',
  },
  {
    name: 'Екатерина Сидорова',
    role: 'Ведущий юрист',
    specialty: 'Семейное и наследственное право',
    experience: '9 лет опыта',
  },
  {
    name: 'Максим Волков',
    role: 'Юрист',
    specialty: 'Гражданские споры и защита прав потребителей',
    experience: '7 лет опыта',
  },
];

const FAQ_DATA: FAQItem[] = [
  {
    question: 'Сколько стоит консультация и услуги юриста?',
    answer: 'Консультация проводится абсолютно бесплатно. Мы изучим ваши документы, оценим перспективы дела и расскажем о возможных вариантах решения. Стоимость услуг определяется индивидуально после анализа сложности дела — она всегда фиксированная и прописывается в договоре.',
  },
  {
    question: 'Какие гарантии вы даёте?',
    answer: 'Мы берёмся только за те дела, в успешном исходе которых уверены. Каждая ситуация изучается индивидуально — мы честно предупредим о возможных рисках до заключения договора. Работаем на результат: если не достигнем цели, предусмотренной договором, вернём оплату.',
  },
  {
    question: 'Почему стоит выбрать вашу компанию?',
    answer: 'Мы специализируемся на ключевых направлениях: банкротство, семейное право, кредитные споры, наследство, ДТП, взыскание долгов и защита прав потребителей. Работаем по договору с гарантией результата и фиксированной стоимостью. За 10+ лет мы помогли более 2 000 клиентов.',
  },
  {
    question: 'Как записаться на бесплатную консультацию?',
    answer: 'Оставьте заявку на сайте через форму обратной связи или позвоните нам по телефону +7 (3852) 56-02-90. Также вы можете написать нам в WhatsApp по номеру +7 (905) 081-10-81. Мы перезвоним в удобное для вас время.',
  },
  {
    question: 'Сколько времени занимает ведение дела?',
    answer: 'Сроки зависят от категории и сложности дела. На бесплатной консультации мы оценим вашу ситуацию и назовём примерные сроки. Мы всегда стремимся к максимально быстрому разрешению вопроса без потери качества.',
  },
  {
    question: 'Работаете ли вы по всей России?',
    answer: 'Наш офис находится в Барнауле, однако мы ведём дела по всему Алтайскому краю. Для первичной консультации доступен дистанционный формат — по телефону или видеосвязи.',
  },
];

/* ============================================
   Hooks
   ============================================ */
function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    const elements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);
}

function useScrollToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 500);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return show;
}

/* ============================================
   Components
   ============================================ */

// ─── Header ────────────────────────────────
function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = useCallback((href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-navy-900/80 backdrop-blur-md shadow-lg shadow-black/10'
          : 'bg-transparent'
      }`}
      role="banner"
    >
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <div className="flex h-[72px] items-center justify-between lg:h-[76px]">
          {/* Logo */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2.5 shrink-0"
            aria-label="На главную"
          >
            <div className={`flex h-9 w-9 items-center justify-center rounded-lg transition-colors duration-500 ${
              scrolled ? 'bg-gold-400/90' : 'bg-white/15'
            }`}>
              <Scale className={`h-4 w-4 transition-colors duration-500 ${
                scrolled ? 'text-navy-900' : 'text-gold-400'
              }`} />
            </div>
            <div className="leading-none">
              <span
                className={`text-[20px] font-semibold tracking-wide transition-colors duration-500 ${
                  scrolled ? 'text-white' : 'text-white'
                }`}
                style={{ fontFamily: 'var(--font-serif)' }}
              >
                СПУТНИК
              </span>
              <span className={`block text-[9px] uppercase tracking-[0.2em] mt-0.5 transition-colors duration-500 ${
                scrolled ? 'text-white/50' : 'text-white/50'
              }`}>
                юридический центр
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav
            className="hidden lg:flex items-center"
            role="navigation"
            aria-label="Основная навигация"
          >
            {NAV_LINKS.map((link, i) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className={`text-[13px] font-normal tracking-wide transition-all duration-200 ${
                  i === 0 ? 'pl-0 pr-5' : i === NAV_LINKS.length - 1 ? 'pr-0 pl-5' : 'px-5'
                } py-2 text-white/60 hover:text-white relative
                  after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2
                  after:h-[1.5px] after:w-0 after:bg-gold-400 after:rounded-full
                  after:transition-all after:duration-300
                  hover:after:w-3/4`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Phone + CTA + Mobile Toggle */}
          <div className="flex items-center gap-4 shrink-0">
            <a
              href="tel:+73852560290"
              className="hidden md:flex items-center gap-2 text-[13px] font-medium text-white/50 hover:text-white transition-colors duration-200"
            >
              <Phone className="h-3.5 w-3.5 text-gold-400/70" />
              <span>+7 (3852) 56-02-90</span>
            </a>
            <button
              onClick={() => handleNavClick('#contacts')}
              className={`hidden sm:flex items-center gap-2 rounded-xl px-5 py-2.5 text-[13px] font-medium
                active:scale-[0.97] transition-all duration-300 ${
                scrolled
                  ? 'bg-gold-400 text-navy-900 hover:bg-gold-300'
                  : 'bg-white/10 text-white/80 border border-white/15 hover:bg-white/20 hover:text-white'
              }`}
            >
              <PhoneCall className="h-3.5 w-3.5" />
              Консультация
            </button>

            {/* Mobile burger */}
            <button
              className="lg:hidden p-2 rounded-xl text-white/60 hover:text-white hover:bg-white/10 transition-colors duration-200"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`mobile-menu fixed inset-y-0 right-0 w-80 max-w-full z-50 transition-transform duration-300 ease-out ${
          menuOpen ? 'open' : ''
        }`}
        style={{
          background: 'rgba(11, 23, 43, 0.92)',
          WebkitBackdropFilter: 'blur(30px)',
          backdropFilter: 'blur(30px)',
        }}
      >
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between p-5 border-b border-white/10">
            <span
              className="text-lg font-semibold text-white/80"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              СПУТНИК
            </span>
            <button
              onClick={() => setMenuOpen(false)}
              className="p-2 rounded-xl hover:bg-white/10 text-white/50 transition-colors"
              aria-label="Закрыть меню"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <nav className="flex-1 overflow-y-auto p-4 space-y-0.5">
            {NAV_LINKS.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="block w-full text-left px-4 py-3 text-white/50 hover:text-white hover:bg-white/5 rounded-xl text-[15px] font-normal transition-colors"
              >
                {link.label}
              </button>
            ))}
          </nav>
          <div className="p-5 border-t border-white/10 space-y-3">
            <a
              href="tel:+73852560290"
              className="flex items-center gap-2 text-white/50 text-sm font-medium"
            >
              <Phone className="h-4 w-4 text-gold-400/70" />
              +7 (3852) 56-02-90
            </a>
            <button
              onClick={() => handleNavClick('#contacts')}
              className="w-full bg-gold-400 text-navy-900 rounded-xl px-4 py-3 text-sm font-medium hover:bg-gold-300 transition-colors"
            >
              Бесплатная консультация
            </button>
          </div>
        </div>
      </div>

      {/* Overlay */}
      {menuOpen && (
        <div
          className="fixed inset-0 bg-black/20 z-40 lg:hidden transition-opacity"
          onClick={() => setMenuOpen(false)}
          aria-hidden="true"
        />
      )}
    </header>
  );
}

// ─── Hero ──────────────────────────────────
function Hero() {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      role="region"
      aria-label="Главный баннер"
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url(/images/hero-bg.jpg)' }}
      />
      <div className="hero-overlay absolute inset-0" />

      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold-500 to-transparent opacity-60" />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 lg:px-8 py-24 sm:py-32 lg:py-40">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="animate-fade-in-up inline-flex items-center gap-2 bg-gold-500/10 border border-gold-500/20 rounded-full px-3 sm:px-4 py-1.5 sm:py-2 mb-6 sm:mb-8">
            <div className="h-1.5 w-1.5 sm:h-2 sm:w-2 bg-gold-400 rounded-full animate-pulse" />
            <span className="text-gold-300 text-xs sm:text-sm font-medium">
              Бесплатная консультация юриста
            </span>
          </div>

          {/* Heading */}
          <h1
            className="animate-fade-in-up text-3xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight mb-5 sm:mb-6"
            style={{ fontFamily: 'var(--font-serif)', animationDelay: '0.15s' }}
          >
            Защитим ваши права.{' '}
            <span className="text-gradient-gold">Отстоим ваши интересы.</span>
          </h1>

          {/* Subtitle */}
          <p
            className="animate-fade-in-up text-base sm:text-lg lg:text-xl text-white/70 leading-relaxed mb-8 sm:mb-10 max-w-2xl"
            style={{ animationDelay: '0.3s' }}
          >
            Юридический центр «Спутник» — команда опытных юристов в Барнауле.
            Более 10 лет помогаем клиентам решать правовые проблемы любой сложности.
            Бесплатно изучим документы и предложим стратегию.
          </p>

          {/* CTAs */}
          <div
            className="animate-fade-in-up flex flex-col sm:flex-row gap-3 sm:gap-4"
            style={{ animationDelay: '0.45s' }}
          >
            <button
              onClick={() =>
                document.querySelector('#contacts')?.scrollIntoView({ behavior: 'smooth' })
              }
              className="btn-gold inline-flex items-center justify-center gap-2 bg-gold-500 hover:bg-gold-400 text-white font-semibold px-6 sm:px-8 py-3.5 sm:py-4 rounded-xl text-sm sm:text-base transition-all duration-300 shadow-lg shadow-gold-500/25"
            >
              Получить консультацию
              <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5" />
            </button>
            <a
              href="tel:+73852560290"
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-medium px-6 sm:px-8 py-3.5 sm:py-4 rounded-xl text-sm sm:text-base border border-white/20 transition-all duration-300"
            >
              <Phone className="h-4 w-4 sm:h-5 sm:w-5" />
              Позвонить нам
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDown className="h-6 w-6 text-white/40" />
      </div>
    </section>
  );
}

// ─── Stats Bar ─────────────────────────────
function StatsBar() {
  return (
    <section className="relative -mt-1 z-20" aria-label="Статистика компании">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-xl sm:rounded-2xl shadow-xl shadow-navy-800/8 border border-gray-100 p-4 sm:p-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8">
            {STATS.map((stat, i) => (
              <div
                key={i}
                className={`reveal stagger-${i + 1} text-center lg:text-left`}
              >
                <div
                  className="text-2xl sm:text-4xl font-bold text-navy-800 mb-0.5 sm:mb-1 counter-number"
                  style={{ fontFamily: 'var(--font-serif)' }}
                >
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm text-navy-400 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── About ─────────────────────────────────
function About() {
  return (
    <section id="about" className="py-20 lg:py-28" aria-label="О компании">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <div className="reveal-left relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-navy-800/15">
              <img
                src="/images/about-lawyers.jpg"
                alt="Офис юридического центра Спутник"
                className="w-full h-[280px] sm:h-[400px] lg:h-[500px] object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-800/40 to-transparent" />
            </div>
            {/* Floating card */}
            <div className="absolute bottom-3 right-3 sm:bottom-8 sm:right-8 bg-white rounded-xl shadow-xl p-4 sm:p-5 border border-gray-100 max-w-[180px] sm:max-w-[200px]">
              <div
                className="text-3xl sm:text-4xl font-bold text-gold-500 mb-1"
                style={{ fontFamily: 'var(--font-serif)' }}
              >
                10+
              </div>
              <div className="text-xs sm:text-sm text-navy-600 font-medium">
                лет на страже ваших прав
              </div>
            </div>
            {/* Decorative corner */}
            <div className="absolute -top-3 -left-3 sm:-top-4 sm:-left-4 w-16 h-16 sm:w-24 sm:h-24 border-l-2 border-t-2 border-gold-400/40 rounded-tl-2xl" />
          </div>

          {/* Content */}
          <div className="reveal-right">
            <div className="inline-flex items-center gap-2 text-gold-600 text-sm font-semibold uppercase tracking-wider mb-4">
              <div className="line-gold" />
              О компании
            </div>
            <h2
              className="text-3xl sm:text-4xl font-bold text-navy-800 mb-6 leading-tight"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              Юридический центр, которому{' '}
              <span className="text-gold-500">доверяют</span>
            </h2>
            <div className="space-y-4 text-navy-600 leading-relaxed mb-8">
              <p>
                «Спутник» — это команда профессиональных юристов с многолетним опытом
                успешного решения правовых задач в Барнауле и Алтайском крае. Мы
                специализируемся на самых востребованных направлениях: от банкротства
                и семейного права до защиты прав потребителей и взыскания долгов.
              </p>
              <p>
                Наш принцип — честность и прозрачность. Мы не берёмся за дела, в
                которых не уверены, и всегда предупреждаем о возможных рисках. Каждый
                клиент получает персонального юриста, который ведёт дело от начала до
                конца.
              </p>
            </div>

            {/* Key points */}
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                'Бесплатная оценка дела',
                'Фиксированная стоимость',
                'Договор с гарантией',
                'Конфиденциальность',
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <div className="flex-shrink-0 h-8 w-8 bg-gold-50 rounded-lg flex items-center justify-center">
                    <CheckCircle2 className="h-4 w-4 text-gold-600" />
                  </div>
                  <span className="text-sm font-medium text-navy-700">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Services ──────────────────────────────
function Services() {
  return (
    <section
      id="services"
      className="py-20 lg:py-28 bg-gray-50/80"
      aria-label="Наши услуги"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-14 reveal">
          <div className="inline-flex items-center gap-2 text-gold-600 text-sm font-semibold uppercase tracking-wider mb-4">
            <div className="line-gold" />
            Практики
            <div className="line-gold" />
          </div>
          <h2
            className="text-3xl sm:text-4xl font-bold text-navy-800 mb-4"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            Полный спектр <span className="text-gold-500">юридических услуг</span>
          </h2>
          <p className="text-navy-500 leading-relaxed">
            Узкая специализация наших юристов позволяет достигать максимальных
            результатов в каждой категории дел
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {SERVICES.map((service, i) => {
            const Icon = service.icon;
            return (
              <div
                key={i}
                className={`card-hover reveal stagger-${Math.min(i + 1, 8)} bg-white rounded-xl p-3.5 sm:p-6 border border-gray-100 shadow-sm`}
              >
                <div className="service-icon h-10 w-10 sm:h-12 sm:w-12 bg-navy-50 rounded-lg sm:rounded-xl flex items-center justify-center mb-3 sm:mb-5">
                  <Icon className="h-5 w-5 sm:h-6 sm:w-6 text-navy-700" />
                </div>
                <h3 className="text-sm sm:text-lg font-bold text-navy-800 mb-1.5 sm:mb-3 leading-snug">{service.title}</h3>
                <p className="text-xs sm:text-sm text-navy-500 leading-relaxed hidden sm:block">{service.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ─── Advantages ────────────────────────────
function Advantages() {
  return (
    <section
      id="advantages"
      className="py-20 lg:py-28 bg-navy-800 relative overflow-hidden"
      aria-label="Наши преимущества"
    >
      {/* Decorative */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold-500 to-transparent opacity-40" />
      <div className="absolute top-20 right-0 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-0 w-80 h-80 bg-gold-500/5 rounded-full blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 reveal">
          <div className="inline-flex items-center gap-2 text-gold-400 text-sm font-semibold uppercase tracking-wider mb-4">
            <div className="w-12 h-0.5 bg-gold-500/60" />
            Преимущества
            <div className="w-12 h-0.5 bg-gold-500/60" />
          </div>
          <h2
            className="text-3xl sm:text-4xl font-bold text-white mb-4"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            Почему клиенты <span className="text-gradient-gold">выбирают нас</span>
          </h2>
          <p className="text-white/60 leading-relaxed">
            Мы ценим доверие каждого клиента и делаем всё, чтобы оправдать его
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {ADVANTAGES.map((adv, i) => {
            const Icon = adv.icon;
            return (
              <div
                key={i}
                className={`reveal stagger-${Math.min(i + 1, 8)} group bg-white/5 hover:bg-white/10 border border-white/10 hover:border-gold-500/30 rounded-xl p-5 sm:p-7 transition-all duration-400`}
              >
                <div className="h-10 w-10 sm:h-12 sm:w-12 bg-gold-500/10 group-hover:bg-gold-500/20 rounded-lg sm:rounded-xl flex items-center justify-center mb-4 sm:mb-5 transition-colors">
                  <Icon className="h-5 w-5 sm:h-6 sm:w-6 text-gold-400" />
                </div>
                <h3 className="text-base sm:text-lg font-bold text-white mb-2 sm:mb-3">{adv.title}</h3>
                <p className="text-xs sm:text-sm text-white/60 leading-relaxed">{adv.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ─── Cases ─────────────────────────────────
function Cases() {
  return (
    <section id="cases" className="py-20 lg:py-28" aria-label="Судебная практика">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 reveal">
          <div className="inline-flex items-center gap-2 text-gold-600 text-sm font-semibold uppercase tracking-wider mb-4">
            <div className="line-gold" />
            Судебная практика
            <div className="line-gold" />
          </div>
          <h2
            className="text-3xl sm:text-4xl font-bold text-navy-800 mb-4"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            Реальные <span className="text-gold-500">результаты</span> наших клиентов
          </h2>
          <p className="text-navy-500 leading-relaxed">
            Каждый кейс — подтверждение нашего профессионализма и ответственности
          </p>
        </div>

        {/* Cases grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CASES.map((c, i) => (
            <div
              key={i}
              className={`reveal stagger-${Math.min(i + 1, 6)} card-hover bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden`}
            >
              <div className="bg-gradient-to-r from-navy-800 to-navy-700 px-4 sm:px-6 py-2.5 sm:py-3">
                <span className="text-gold-300 text-[10px] sm:text-xs font-semibold uppercase tracking-wider">
                  {c.category}
                </span>
              </div>
              <div className="p-4 sm:p-6">
                <div className="text-xs sm:text-sm text-navy-400 mb-1.5 sm:mb-2 font-medium">{c.name}</div>
                <div
                  className="text-base sm:text-xl font-bold text-navy-800 mb-1.5 sm:mb-2"
                  style={{ fontFamily: 'var(--font-serif)' }}
                >
                  {c.result}
                </div>
                <div className="flex items-center gap-2 text-sm text-gold-600 font-medium">
                  <CheckCircle2 className="h-4 w-4" />
                  {c.detail}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Total */}
        <div className="reveal text-center mt-12">
          <div className="inline-flex flex-col sm:flex-row items-center gap-2 sm:gap-3 bg-gold-50 border border-gold-200 rounded-xl px-5 sm:px-8 py-4 text-center sm:text-left">
            <Award className="h-5 w-5 sm:h-6 sm:w-6 text-gold-600 flex-shrink-0" />
            <span className="text-navy-700 font-semibold text-sm sm:text-base">
              Суммарно списано долгов на сумму более{' '}
              <span className="text-gold-600 font-bold">6 800 000 ₽</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Reviews ───────────────────────────────
function Reviews() {
  return (
    <section
      id="reviews"
      className="py-20 lg:py-28 bg-gray-50/80"
      aria-label="Отзывы клиентов"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 reveal">
          <div className="inline-flex items-center gap-2 text-gold-600 text-sm font-semibold uppercase tracking-wider mb-4">
            <div className="line-gold" />
            Отзывы
            <div className="line-gold" />
          </div>
          <h2
            className="text-3xl sm:text-4xl font-bold text-navy-800 mb-4"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            Что говорят <span className="text-gold-500">наши клиенты</span>
          </h2>
          <p className="text-navy-500 leading-relaxed">
            Доверие клиентов — наша главная награда и мотивация
          </p>
        </div>

        {/* Reviews grid */}
        <div className="grid sm:grid-cols-2 gap-6">
          {REVIEWS.map((r, i) => (
            <div
              key={i}
              className={`reveal stagger-${i + 1} card-hover bg-white rounded-xl p-5 sm:p-7 border border-gray-100 shadow-sm`}
            >
              {/* Stars */}
              <div className="flex items-center gap-1 mb-3 sm:mb-4">
                {Array.from({ length: r.rating }).map((_, j) => (
                  <Star
                    key={j}
                    className="h-3.5 w-3.5 sm:h-4 sm:w-4 fill-gold-400 text-gold-400"
                  />
                ))}
              </div>

              {/* Text */}
              <p className="text-navy-600 leading-relaxed mb-4 sm:mb-5 text-xs sm:text-sm">
                «{r.text}»
              </p>

              {/* Author */}
              <div className="flex items-center justify-between pt-3 sm:pt-4 border-t border-gray-100">
                <div>
                  <div className="font-semibold text-navy-800 text-sm sm:text-base">{r.name}</div>
                  <div className="text-[10px] sm:text-xs text-navy-400">{r.service}</div>
                </div>
                <div className="h-9 w-9 sm:h-10 sm:w-10 bg-navy-100 rounded-full flex items-center justify-center">
                  <MessageCircle className="h-5 w-5 text-navy-400" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Team ──────────────────────────────────
function Team() {
  return (
    <section id="team" className="py-20 lg:py-28" aria-label="Наша команда">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 reveal">
          <div className="inline-flex items-center gap-2 text-gold-600 text-sm font-semibold uppercase tracking-wider mb-4">
            <div className="line-gold" />
            Команда
            <div className="line-gold" />
          </div>
          <h2
            className="text-3xl sm:text-4xl font-bold text-navy-800 mb-4"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            Ваши <span className="text-gold-500">надёжные юристы</span>
          </h2>
          <p className="text-navy-500 leading-relaxed">
            За каждым делом стоит опытный специалист, который знает все нюансы
            своей отрасли
          </p>
        </div>

        {/* Team grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
          {TEAM.map((member, i) => (
            <div
              key={i}
              className={`reveal stagger-${i + 1} group rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-navy-800/8 transition-all duration-500 hover:-translate-y-1`}
            >
              <div className="flex flex-col items-center text-center px-6 pt-10 pb-8">
                {/* Avatar */}
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-navy-50 border-2 border-gold-400/30 flex items-center justify-center mb-5 group-hover:border-gold-400/60 transition-colors duration-500">
                  <Users className="h-10 w-10 sm:h-11 sm:w-11 text-gold-500/80" />
                </div>
                {/* Name */}
                <h3
                  className="text-lg sm:text-xl font-bold text-navy-800 mb-1"
                  style={{ fontFamily: 'var(--font-serif)' }}
                >
                  {member.name}
                </h3>
                {/* Role */}
                <div className="text-gold-600 font-semibold text-sm mb-3">
                  {member.role}
                </div>
                {/* Divider */}
                <div className="w-8 h-px bg-gold-400/30 mb-3" />
                {/* Specialty */}
                <div className="text-navy-600 font-medium text-sm leading-relaxed mb-2">
                  {member.specialty}
                </div>
                {/* Experience */}
                <div className="text-navy-400 text-xs font-medium mb-6 uppercase tracking-wider">
                  {member.experience}
                </div>
                {/* CTA button */}
                <a
                  href="#contacts"
                  className="inline-flex items-center gap-2 bg-navy-800 hover:bg-navy-700 text-white text-sm font-medium px-6 py-2.5 rounded-xl transition-colors duration-300"
                >
                  Записаться
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── FAQ ───────────────────────────────────
function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section
      id="faq"
      className="py-20 lg:py-28 bg-gray-50/80"
      aria-label="Часто задаваемые вопросы"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14 reveal">
          <div className="inline-flex items-center gap-2 text-gold-600 text-sm font-semibold uppercase tracking-wider mb-4">
            <div className="line-gold" />
            FAQ
            <div className="line-gold" />
          </div>
          <h2
            className="text-3xl sm:text-4xl font-bold text-navy-800 mb-4"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            Частые <span className="text-gold-500">вопросы</span>
          </h2>
        </div>

        {/* Accordion */}
        <div className="space-y-3">
          {FAQ_DATA.map((item: FAQItem, i: number) => (
            <div
              key={i}
              className={`reveal stagger-${Math.min(i + 1, 6)} bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden transition-all`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between px-4 sm:px-6 py-4 sm:py-5 text-left"
                aria-expanded={openIndex === i}
              >
                <span className="font-semibold text-navy-800 text-sm sm:text-base pr-4">{item.question}</span>
                <ChevronDown
                  className={`h-4 w-4 sm:h-5 sm:w-5 text-gold-500 flex-shrink-0 transition-transform duration-300 ${
                    openIndex === i ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <div
                className={`faq-content ${openIndex === i ? 'open' : ''}`}
              >
                <div className="px-4 sm:px-6 pb-4 sm:pb-5 text-navy-500 leading-relaxed text-xs sm:text-sm">
                  {item.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Contact Form ──────────────────────────
function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    question: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In production, this would send to a backend
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setFormData({ name: '', phone: '', question: '' });
  };

  return (
    <section
      id="contacts"
      className="py-20 lg:py-28 relative overflow-hidden"
      aria-label="Контакты"
    >
      {/* CTA background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url(/images/cta-bg.jpg)' }}
      />
      <div className="absolute inset-0 bg-navy-800/97" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 reveal">
          <div className="inline-flex items-center gap-2 text-gold-400 text-sm font-semibold uppercase tracking-wider mb-4">
            <div className="w-12 h-0.5 bg-gold-500/60" />
            Контакты
            <div className="w-12 h-0.5 bg-gold-500/60" />
          </div>
          <h2
            className="text-3xl sm:text-4xl font-bold text-white mb-4"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            Запишитесь на <span className="text-gradient-gold">бесплатную консультацию</span>
          </h2>
          <p className="text-white/60 leading-relaxed">
            Оставьте заявку — наш юрист перезвонит в течение 15 минут в рабочее время
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Form */}
          <div className="reveal-left">
            <form
              onSubmit={handleSubmit}
              className="bg-white rounded-xl sm:rounded-2xl p-5 sm:p-8 shadow-2xl"
            >
              <div className="space-y-4 sm:space-y-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs sm:text-sm font-semibold text-navy-700 mb-1.5 sm:mb-2"
                  >
                    Ваше имя *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder="Иван Иванович"
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl text-navy-800 text-sm sm:text-base placeholder:text-navy-300 focus:border-gold-400 focus:ring-2 focus:ring-gold-400/20 transition-all"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-xs sm:text-sm font-semibold text-navy-700 mb-1.5 sm:mb-2"
                  >
                    Телефон *
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    placeholder="+7 (___) ___-__-__"
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl text-navy-800 text-sm sm:text-base placeholder:text-navy-300 focus:border-gold-400 focus:ring-2 focus:ring-gold-400/20 transition-all"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-question"
                    className="block text-xs sm:text-sm font-semibold text-navy-700 mb-1.5 sm:mb-2"
                  >
                    Опишите вашу ситуацию
                  </label>
                  <textarea
                    id="contact-question"
                    rows={3}
                    value={formData.question}
                    onChange={(e) =>
                      setFormData({ ...formData, question: e.target.value })
                    }
                    placeholder="Кратко опишите вашу правовую проблему..."
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl text-navy-800 text-sm sm:text-base placeholder:text-navy-300 focus:border-gold-400 focus:ring-2 focus:ring-gold-400/20 transition-all resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="btn-gold w-full bg-navy-800 hover:bg-navy-700 text-white font-semibold py-3.5 sm:py-4 rounded-xl flex items-center justify-center gap-2 transition-all text-sm sm:text-base"
                >
                  {submitted ? (
                    <>
                      <CheckCircle2 className="h-5 w-5 text-green-400" />
                      Заявка отправлена!
                    </>
                  ) : (
                    <>
                      <Send className="h-5 w-5" />
                      Отправить заявку
                    </>
                  )}
                </button>
                <p className="text-xs text-navy-400 text-center">
                  Нажимая кнопку, вы соглашаетесь с обработкой персональных данных
                </p>
              </div>
            </form>
          </div>

          {/* Contact info + map */}
          <div className="reveal-right space-y-6">
            {/* Contact cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              <a
                href="tel:+73852560290"
                className="flex items-start gap-3 sm:gap-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl p-4 sm:p-5 transition-colors"
              >
                <div className="h-9 w-9 sm:h-10 sm:w-10 bg-gold-500/15 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Phone className="h-4 w-4 sm:h-5 sm:w-5 text-gold-400" />
                </div>
                <div>
                  <div className="text-xs sm:text-sm text-white/50 mb-0.5 sm:mb-1">Телефон</div>
                  <div className="text-white font-semibold text-sm">
                    +7 (3852) 56-02-90
                  </div>
                </div>
              </a>
              <a
                href="https://wa.me/79050811081"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 sm:gap-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl p-4 sm:p-5 transition-colors"
              >
                <div className="h-9 w-9 sm:h-10 sm:w-10 bg-gold-500/15 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MessageCircle className="h-4 w-4 sm:h-5 sm:w-5 text-gold-400" />
                </div>
                <div>
                  <div className="text-xs sm:text-sm text-white/50 mb-0.5 sm:mb-1">WhatsApp</div>
                  <div className="text-white font-semibold text-sm">
                    +7 (905) 081-10-81
                  </div>
                </div>
              </a>
              <div className="flex items-start gap-3 sm:gap-4 bg-white/5 border border-white/10 rounded-xl p-4 sm:p-5">
                <div className="h-9 w-9 sm:h-10 sm:w-10 bg-gold-500/15 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Clock className="h-4 w-4 sm:h-5 sm:w-5 text-gold-400" />
                </div>
                <div>
                  <div className="text-xs sm:text-sm text-white/50 mb-0.5 sm:mb-1">Режим работы</div>
                  <div className="text-white font-semibold text-sm">
                    ПН–ПТ: 09:00 – 19:00
                  </div>
                  <div className="text-white/60 text-xs mt-0.5">СБ: 10:00 – 14:00</div>
                </div>
              </div>
              <div className="flex items-start gap-3 sm:gap-4 bg-white/5 border border-white/10 rounded-xl p-4 sm:p-5">
                <div className="h-9 w-9 sm:h-10 sm:w-10 bg-gold-500/15 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="h-4 w-4 sm:h-5 sm:w-5 text-gold-400" />
                </div>
                <div>
                  <div className="text-xs sm:text-sm text-white/50 mb-0.5 sm:mb-1">Адрес</div>
                  <div className="text-white font-semibold text-sm">
                    г. Барнаул, ул. Взлётная, 33
                  </div>
                  <div className="text-white/60 text-xs mt-0.5">
                    корп. 5, офис 302, БЦ «ГЛОБУС»
                  </div>
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="map-container rounded-xl overflow-hidden border border-white/10 h-[200px] sm:h-[260px]">
              <iframe
                title="Расположение офиса на карте"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2350.2!2d83.774!3d53.354!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNTPCsDIxJzE0LjQiTiA4M8KwNDYnMjYuNCJF!5e0!3m2!1sru!2sru!4v1700000000000!5m2!1sru!2sru"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ────────────────────────────────
function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy-900 pt-16 pb-8" role="contentinfo">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="h-10 w-10 bg-gold-500/15 border border-gold-500/25 rounded-lg flex items-center justify-center">
                <Scale className="h-5 w-5 text-gold-400" />
              </div>
              <div>
                <span
                  className="text-lg font-bold text-white tracking-wide"
                  style={{ fontFamily: 'var(--font-serif)' }}
                >
                  СПУТНИК
                </span>
                <span className="block text-[10px] uppercase tracking-widest text-gold-400/60">
                  юридический центр
                </span>
              </div>
            </div>
            <p className="text-white/40 text-sm leading-relaxed">
              Профессиональная юридическая помощь в Барнауле. Бесплатная консультация,
              гарантия результата, индивидуальный подход.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
              Услуги
            </h4>
            <ul className="space-y-2.5">
              {[
                'Банкротство',
                'Семейное право',
                'Кредитные споры',
                'Наследственные дела',
                'Споры по ДТП',
                'Взыскание долгов',
              ].map((s) => (
                <li key={s}>
                  <a
                    href="#services"
                    className="text-white/40 hover:text-gold-400 text-sm transition-colors"
                  >
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
              Компания
            </h4>
            <ul className="space-y-2.5">
              {[
                { label: 'О нас', href: '#about' },
                { label: 'Команда', href: '#team' },
                { label: 'Кейсы', href: '#cases' },
                { label: 'Отзывы', href: '#reviews' },
                { label: 'FAQ', href: '#faq' },
                { label: 'Контакты', href: '#contacts' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/40 hover:text-gold-400 text-sm transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacts */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
              Контакты
            </h4>
            <div className="space-y-3">
              <a
                href="tel:+738525602"
                className="flex items-center gap-2 text-white/40 hover:text-gold-400 text-sm transition-colors"
              >
                <Phone className="h-4 w-4 flex-shrink-0" />
                +7 (3852) 56-02-90
              </a>
              <a
                href="https://wa.me/79050811081"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-white/40 hover:text-gold-400 text-sm transition-colors"
              >
                <MessageCircle className="h-4 w-4 flex-shrink-0" />
                +7 (905) 081-10-81
              </a>
              <div className="flex items-start gap-2 text-white/40 text-sm">
                <MapPin className="h-4 w-4 flex-shrink-0 mt-0.5" />
                <span>
                  г. Барнаул, ул. Взлётная, 33, корп. 5, офис 302
                </span>
              </div>
              <div className="flex items-center gap-2 text-white/40 text-sm">
                <Clock className="h-4 w-4 flex-shrink-0" />
                <span>ПН–ПТ: 09:00 – 19:00</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="section-divider mb-6" />
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs">
            © {currentYear} Юридический центр «Спутник». Все права защищены.
          </p>
          <p className="text-white/20 text-xs">
            Информация на сайте не является публичной офертой
          </p>
        </div>
      </div>
    </footer>
  );
}

// ─── Scroll to top ─────────────────────────
function ScrollToTop() {
  const show = useScrollToTop();
  if (!show) return null;
  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="fixed bottom-6 right-6 z-40 h-12 w-12 bg-navy-800 hover:bg-navy-700 text-white rounded-full shadow-lg flex items-center justify-center transition-all duration-300 hover:shadow-xl"
      aria-label="Наверх"
    >
      <ChevronUp className="h-5 w-5" />
    </button>
  );
}

/* ============================================
   App (Entry Point)
   ============================================ */
export default function App() {
  useScrollReveal();

  return (
    <div className="min-h-screen bg-white font-sans antialiased">
      <Header />
      <main>
        <Hero />
        <StatsBar />
        <About />
        <Services />
        <Advantages />
        <Cases />
        <Reviews />
        <Team />
        <FAQ />
        <ContactSection />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}
