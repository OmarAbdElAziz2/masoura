#!/usr/bin/env python3
"""Build the static HTML pages for مصورة from one shared shell.

Every page is plain HTML with the same header, drawer and footer, so the
site works on GitHub Pages with no build step. Run: python3 tools/build_pages.py
"""
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

ARROW = ('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" '
         'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>')
GLOBE = ('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">'
         '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 3 2.5 15 0 18M12 3c-2.5 3-2.5 15 0 18"/></svg>')

HEAD = """<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{title}</title>
<meta name="description" content="{description}">
<meta name="theme-color" content="#fbf4ea">
<meta name="color-scheme" content="light">
<link rel="icon" href="assets/img/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="assets/img/icon-192.png">
<link rel="preload" href="assets/fonts/tajawal-arabic-700.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="assets/fonts/tajawal-arabic-800.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="assets/css/styles.css">
<meta property="og:type" content="website">
<meta property="og:site_name" content="مصورة">
<meta property="og:title" content="{og_title}">
<meta property="og:description" content="{description}">
<meta property="og:image" content="https://omarabdelaziz2.github.io/masoura/assets/img/og.png">
<meta property="og:url" content="https://omarabdelaziz2.github.io/masoura/{file}">
<meta name="twitter:card" content="summary_large_image">
</head>
<body data-page="{page}" data-title="{title_key}">
<a class="skip-link" href="#main" data-i18n="skip">تخطَّ إلى المحتوى</a>
"""

HEADER = """
<header class="header">
  <div class="container header__inner">
    <a class="brand" href="index.html" aria-label="مصورة">
      <img class="brand__mark" src="assets/img/logo-mark.svg" alt="" width="34" height="34">
      <span class="brand__word" data-brand>مصورة</span>
    </a>
    <nav class="nav" aria-label="التنقل">
      <a class="nav__link" href="index.html" data-i18n="home">الرئيسية</a>
      <a class="nav__link" href="courses.html" data-i18n="courses">الدورات</a>
      <a class="nav__link" href="blog.html" data-i18n="blog">المدونة</a>
      <a class="nav__link" href="about.html" data-i18n="about">من أنا</a>
      <a class="nav__link" href="gift.html" data-i18n="gift">الهدية</a>
    </nav>
    <div class="header__actions">
      <button class="lang-btn" type="button" data-lang-toggle data-i18n-aria="langLabel">
        """ + GLOBE + """<span data-i18n="lang">English</span>
      </button>
      <a class="btn btn--ghost btn--sm" href="courses.html" data-i18n="signup">تسجيل</a>
      <button class="burger" id="menu-open" type="button" aria-expanded="false" aria-controls="drawer" data-i18n-aria="menu">
        <span></span>
      </button>
    </div>
  </div>
</header>

<div class="drawer" id="drawer" aria-hidden="true">
  <div class="drawer__top">
    <a class="brand" href="index.html">
      <img class="brand__mark" src="assets/img/logo-mark.svg" alt="" width="34" height="34">
      <span class="brand__word" data-brand>مصورة</span>
    </a>
    <button class="drawer__close" id="menu-close" type="button" data-i18n-aria="close">×</button>
  </div>
  <a class="drawer__link" href="index.html" data-i18n="home">الرئيسية</a>
  <a class="drawer__link" href="courses.html" data-i18n="courses">الدورات</a>
  <a class="drawer__link" href="blog.html" data-i18n="blog">المدونة</a>
  <a class="drawer__link" href="about.html" data-i18n="about">من أنا</a>
  <a class="drawer__link" href="gift.html" data-i18n="gift">الهدية</a>
  <a class="btn btn--block" href="courses.html" data-i18n="heroCta">اشتركي الآن</a>
</div>
"""

FOOTER = """
<footer class="footer">
  <div class="container">
    <div class="footer__grid">
      <div class="footer__brand">
        <a class="brand" href="index.html">
          <img class="brand__mark" src="assets/img/logo-mark.svg" alt="" width="34" height="34">
          <span class="brand__word" data-brand>مصورة</span>
        </a>
        <p data-i18n="footerAbout"></p>
      </div>
      <div>
        <h4 data-i18n="footerExplore"></h4>
        <div class="footer__links">
          <a href="courses.html" data-i18n="courses">الدورات</a>
          <a href="gift.html" data-i18n="gift">الهدية</a>
          <a href="blog.html" data-i18n="blog">المدونة</a>
          <a href="about.html" data-i18n="about">من أنا</a>
        </div>
      </div>
      <div>
        <h4 data-i18n="footerHelp"></h4>
        <div class="footer__links">
          <a href="course.html?c=basics#enrol" data-i18n="signup">تسجيل</a>
          <a href="about.html#faq" data-i18n="faq">الأسئلة الشائعة</a>
          <a href="about.html#terms" data-i18n="terms">الشروط</a>
          <a href="about.html#privacy" data-i18n="privacy">الخصوصية</a>
        </div>
      </div>
      <div>
        <h4 data-i18n="footerContact"></h4>
        <div class="footer__links">
          <a href="mailto:hello@masoura.studio" dir="ltr">hello@masoura.studio</a>
          <span dir="ltr">+20 100 000 0000</span>
          <span data-i18n="footerAbout" hidden></span>
          <button class="link-arrow" type="button" data-lang-toggle style="background:none;border:0;padding:0;cursor:pointer">
            <span data-i18n="lang">English</span>
          </button>
        </div>
      </div>
    </div>
    <div class="footer__bottom">
      <span>© <span data-year></span> <span data-brand>مصورة</span> · <span data-i18n="rights"></span></span>
      <span data-i18n="credit"></span>
    </div>
  </div>
</footer>
"""

SCRIPTS = """
<script src="assets/js/config.js"></script>
<script src="assets/js/data.js"></script>
<script src="assets/js/api.js"></script>
<script src="assets/js/app.js"></script>
<script src="assets/js/ring3d.js" defer></script>
</body>
</html>
"""

HERO_ART = """
      <div class="hero__art">
        <div class="hero__frame">
          <picture>
            <source type="image/avif" srcset="assets/img/photos/hero-480.avif 480w, assets/img/photos/hero-800.avif 800w, assets/img/photos/hero-1200.avif 1200w" sizes="(max-width: 1000px) 92vw, 520px">
            <source type="image/webp" srcset="assets/img/photos/hero-480.webp 480w, assets/img/photos/hero-800.webp 800w, assets/img/photos/hero-1200.webp 1200w" sizes="(max-width: 1000px) 92vw, 520px">
            <img src="assets/img/photos/hero-800.jpg"
                 srcset="assets/img/photos/hero-480.jpg 480w, assets/img/photos/hero-800.jpg 800w, assets/img/photos/hero-1200.jpg 1200w"
                 sizes="(max-width: 1000px) 92vw, 520px" width="1000" height="1250" fetchpriority="high" decoding="async"
                 alt="مصوّرة تحمل كاميرا قديمة وتنظر إلى العدسة" data-alt-en="A photographer holding a vintage camera, looking into the lens">
          </picture>
          <span class="hero__caption">85mm · f/1.8</span>
        </div>
        <div class="hero__print hero__print--a">
          <picture>
            <source type="image/avif" srcset="assets/img/photos/phone-480.avif 480w">
            <source type="image/webp" srcset="assets/img/photos/phone-480.webp 480w">
            <img src="assets/img/photos/phone-480.jpg" width="480" height="320" loading="lazy" decoding="async"
                 alt="امرأة تصوّر بهاتفها في الشارع" data-alt-en="A woman photographing with her phone on the street">
          </picture>
        </div>
        <div class="hero__print hero__print--b">
          <picture>
            <source type="image/avif" srcset="assets/img/photos/food-480.avif 480w">
            <source type="image/webp" srcset="assets/img/photos/food-480.webp 480w">
            <img src="assets/img/photos/food-480.jpg" width="480" height="320" loading="lazy" decoding="async"
                 alt="مائدة فطور مصوّرة من أعلى" data-alt-en="A brunch table photographed from above">
          </picture>
        </div>
      </div>
"""

HOME = """
<main id="main">
  <section class="hero">
    <div class="container hero__grid">
      <div class="hero__copy">
        <span class="kicker" data-i18n="heroKicker"></span>
        <h1><span data-i18n="heroTitle"></span></h1>
        <p class="hero__lead" data-i18n="heroLead"></p>
        <div class="hero__actions">
          <a class="btn" href="courses.html" data-i18n="heroCta"></a>
          <a class="btn btn--ghost" href="#courses" data-i18n="heroCtaAlt"></a>
        </div>
        <p class="hero__note" data-i18n="heroNote"></p>
      </div>
""" + HERO_ART + """
    </div>
  </section>

  <section class="quote-band">
    <div class="container">
      <span class="quote-band__mark" aria-hidden="true">”</span>
      <blockquote data-i18n="quote"></blockquote>
      <cite data-i18n="quoteBy"></cite>
    </div>
  </section>


  <section class="lens-stage" data-lens-stage>
    <div class="lens-stage__inner">
      <div class="lens-stage__copy">
        <span class="kicker" data-i18n="lensKicker"></span>
        <h2 data-i18n="lensTitle"></h2>
        <p class="lead" data-i18n="lensLead"></p>
        <p class="lens-stage__credits"><span data-i18n="lensCredits"></span> George Milton · Diana · Egor Komarov · Greta Hoffman · TBD Tuyên · Vincent Rivaud · Alexander Zvir · Kawê Rodrigues</p>
      </div>
    </div>
    <div class="lens-stage__view">
      <picture>
        <source media="(max-width: 900px)" srcset="assets/img/photos/ring-poster-m-480.jpg 480w, assets/img/photos/ring-poster-m-780.jpg 780w" sizes="100vw">
        <img class="lens-stage__poster" data-lens-poster src="assets/img/photos/ring-poster-1200.jpg"
             srcset="assets/img/photos/ring-poster-480.jpg 480w, assets/img/photos/ring-poster-800.jpg 800w, assets/img/photos/ring-poster-1200.jpg 1200w, assets/img/photos/ring-poster-1600.jpg 1600w"
             sizes="100vw" width="1600" height="615" loading="lazy" decoding="async"
             alt="صفّ من صور دورات مصورة ينحني بعيدًا" data-alt-en="A row of photographs from Masoura courses, curving away">
      </picture>
      <canvas class="lens-stage__canvas" data-lens-canvas aria-hidden="true"></canvas>
    </div>
  </section>

  <section class="section" id="courses">
    <div class="container">
      <div class="section-head">
        <div class="section-head__text">
          <span class="kicker" data-i18n="kickerCourses"></span>
          <h2 data-i18n="coursesTitle"></h2>
          <p class="lead" data-i18n="coursesLead"></p>
        </div>
        <a class="link-arrow" href="courses.html"><span data-i18n="allCourses"></span>""" + ARROW + """</a>
      </div>
      <div class="cards" id="home-courses"></div>
    </div>
  </section>

  <section class="section" style="background:var(--cream-2);border-block:1px solid var(--line)">
    <div class="container">
      <div class="section-head">
        <div class="section-head__text">
          <span class="kicker" data-i18n="kickerHow"></span>
          <h2 data-i18n="howTitle"></h2>
          <p class="lead" data-i18n="howLead"></p>
        </div>
      </div>
      <div class="steps" id="home-steps"></div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="section-head">
        <div class="section-head__text">
          <span class="kicker" data-i18n="kickerStats"></span>
          <h2 data-i18n="statsTitle"></h2>
          <p class="lead" data-i18n="statsLead"></p>
        </div>
      </div>
      <div class="stats-band" id="home-stats"></div>
    </div>
  </section>

  <section class="section" style="padding-top:0">
    <div class="container">
      <div class="section-head">
        <div class="section-head__text">
          <span class="kicker" data-i18n="kickerQuotes"></span>
          <h2 data-i18n="testimonialsTitle"></h2>
          <p class="lead" data-i18n="testimonialsLead"></p>
        </div>
      </div>
      <div class="quotes" id="home-quotes"></div>
    </div>
  </section>

  <section class="section" style="padding-top:0">
    <div class="container">
      <div class="gift-band">
        <div>
          <span class="kicker" style="color:#ffe0d0" data-i18n="kickerGift"></span>
          <h2 data-i18n="giftTitle"></h2>
          <p data-i18n="giftLead"></p>
          <div class="gift-band__how"><span data-i18n="giftHow"></span></div>
          <a class="btn btn--light" href="gift.html"><span data-i18n="giftCta"></span>""" + ARROW + """</a>
        </div>
        <div class="gift-art" data-tilt>
          <div class="gift-art__card">
            <div class="gift-art__brand">
              <img src="assets/img/logo-mark.svg" alt="" width="24" height="24">
              <span data-brand>مصورة</span>
            </div>
            <div class="gift-art__line" data-i18n="giftTitle"></div>
            <div class="gift-art__code">MSR-7K4Q-2XPD</div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="section" style="padding-top:0">
    <div class="container">
      <div class="newsletter">
        <div>
          <h2 data-i18n="newsletterTitle"></h2>
          <p class="lead" data-i18n="newsletterLead"></p>
        </div>
        <form id="newsletter-form" novalidate>
          <div class="field-inline">
            <label class="sr-only" for="newsletter-email" data-i18n="email">البريد الإلكتروني</label>
            <input class="input" id="newsletter-email" name="email" type="email" inputmode="email"
                   autocomplete="email" data-i18n-ph="newsletterPlaceholder" required>
            <button class="btn" type="submit" data-i18n="newsletterCta"></button>
          </div>
          <div class="form-status" id="newsletter-status" role="status" aria-live="polite"></div>
        </form>
      </div>
    </div>
  </section>
</main>
"""

COURSES = """
<main id="main">
  <section class="page-hero">
    <div class="container">
      <span class="kicker" data-i18n="kickerCourses"></span>
      <h1 data-i18n="coursesTitle"></h1>
      <p class="lead" data-i18n="coursesLead"></p>
    </div>
  </section>
  <section class="section" style="padding-top:24px">
    <div class="container">
      <div class="chips" id="course-filters" data-active="all"></div>
      <div class="cards" id="courses-grid"></div>
      <noscript><p>لم تظهر الدورات. افتحي الصفحة في متصفح حديث.</p></noscript>
    </div>
  </section>
</main>
"""

COURSE = """
<main id="main">
  <div class="container" id="course-root"></div>
  <noscript><div class="container section"><p>لم يظهر محتوى الدورة. افتحي الصفحة في متصفح حديث.</p></div></noscript>
</main>
"""

GIFT = """
<main id="main">
  <section class="page-hero">
    <div class="container">
      <span class="kicker" data-i18n="kickerGift"></span>
      <h1 data-i18n="giftPageTitle"></h1>
      <p class="lead" data-i18n="giftPageLead"></p>
    </div>
  </section>
  <section class="section" style="padding-top:16px">
    <div class="container gift-layout">
      <div>
        <form id="gift-form" class="card" style="padding:clamp(20px,3vw,32px)" novalidate>
          <div class="field">
            <label for="gift-course" data-i18n="giftCourse"></label>
            <select class="select" id="gift-course" name="courseSlug"></select>
          </div>
          <div class="form-row">
            <div class="field">
              <label for="gift-to" data-i18n="giftTo"></label>
              <input class="input" id="gift-to" name="recipientName" autocomplete="off" required>
              <span class="field__error" data-for="recipientName"></span>
            </div>
            <div class="field">
              <label for="gift-to-email" data-i18n="giftToEmail"></label>
              <input class="input" id="gift-to-email" name="recipientEmail" type="email" inputmode="email" required>
              <span class="field__error" data-for="recipientEmail"></span>
            </div>
          </div>
          <div class="form-row">
            <div class="field">
              <label for="gift-from" data-i18n="giftFrom"></label>
              <input class="input" id="gift-from" name="senderName" autocomplete="name" required>
              <span class="field__error" data-for="senderName"></span>
            </div>
            <div class="field">
              <label for="gift-from-email" data-i18n="giftFromEmail"></label>
              <input class="input" id="gift-from-email" name="senderEmail" type="email" inputmode="email" autocomplete="email" required>
              <span class="field__error" data-for="senderEmail"></span>
            </div>
          </div>
          <div class="field">
            <label for="gift-message" data-i18n="giftMessage"></label>
            <textarea class="textarea" id="gift-message" name="message" data-i18n-ph="giftMessagePlaceholder"></textarea>
          </div>
          <div class="field">
            <label for="gift-date" data-i18n="giftDate"></label>
            <input class="input" id="gift-date" name="deliverAt" type="date" dir="ltr">
          </div>
          <button class="btn btn--block" type="submit" data-i18n="giftSubmit"></button>
          <div class="form-status" id="gift-status" role="status" aria-live="polite"></div>
        </form>
      </div>
      <aside>
        <div class="gift-art" data-tilt style="min-height:0;margin-bottom:24px">
          <div class="gift-art__card" style="background:linear-gradient(150deg,#fff7ef,#f4ddca)">
            <div class="gift-art__brand">
              <img src="assets/img/logo-mark.svg" alt="" width="24" height="24">
              <span data-brand>مصورة</span>
            </div>
            <div class="gift-art__line" data-i18n="giftTitle"></div>
            <div class="gift-art__code">MSR-7K4Q-2XPD</div>
          </div>
        </div>
        <div class="card" style="padding:22px">
          <p class="lead" data-i18n="giftCodeNote"></p>
        </div>
        <div id="gift-result" hidden></div>
      </aside>
    </div>
  </section>
</main>
"""

BLOG = """
<main id="main">
  <section class="page-hero">
    <div class="container">
      <span class="kicker" data-i18n="kickerBlog"></span>
      <h1 data-i18n="blogTitle"></h1>
      <p class="lead" data-i18n="blogLead"></p>
    </div>
  </section>
  <section class="section" style="padding-top:16px">
    <div class="container">
      <div class="cards" id="blog-list"></div>
    </div>
  </section>
  <dialog class="reader" id="reader">
    <button class="reader__close" id="reader-close" type="button" data-i18n-aria="close">×</button>
    <h2 id="reader-title"></h2>
    <div id="reader-body" class="prose"></div>
  </dialog>
</main>
"""

ABOUT = """
<main id="main">
  <section class="page-hero">
    <div class="container">
      <span class="kicker" data-i18n="kickerAbout"></span>
      <h1 data-i18n="aboutTitle"></h1>
      <p class="lead" data-i18n="aboutLead"></p>
    </div>
  </section>
  <section class="section" style="padding-top:8px">
    <div class="container">
      <div class="course-hero" style="align-items:center">
        <div class="prose" id="about-body"></div>
        <div>
          <div class="course-hero__art" style="aspect-ratio:4/5">
            <picture>
              <source type="image/avif" srcset="assets/img/photos/about-480.avif 480w, assets/img/photos/about-800.avif 800w, assets/img/photos/about-1200.avif 1200w" sizes="(max-width: 1000px) 92vw, 420px">
              <source type="image/webp" srcset="assets/img/photos/about-480.webp 480w, assets/img/photos/about-800.webp 800w, assets/img/photos/about-1200.webp 1200w" sizes="(max-width: 1000px) 92vw, 420px">
              <img src="assets/img/photos/about-800.jpg" srcset="assets/img/photos/about-480.jpg 480w, assets/img/photos/about-800.jpg 800w, assets/img/photos/about-1200.jpg 1200w" sizes="(max-width: 1000px) 92vw, 420px" width="1000" height="1250" loading="lazy" decoding="async" alt="بورتريه لامرأة تحمل كاميرا" data-alt-en="A portrait of a woman holding a camera">
            </picture>
          </div>
        </div>
      </div>
    </div>
  </section>
  <section class="section" style="padding-top:0">
    <div class="container">
      <div class="stats-band">
        <div class="stat"><div class="stat__value">+1200</div><div class="stat__label" data-i18n="statsTitle"></div></div>
        <div class="stat"><div class="stat__value">6</div><div class="stat__label" data-i18n="courses"></div></div>
        <div class="stat"><div class="stat__value">38</div><div class="stat__label" data-i18n="hours"></div></div>
        <div class="stat"><div class="stat__value">4.9</div><div class="stat__label" data-i18n="testimonialsTitle"></div></div>
      </div>
    </div>
  </section>
  <section class="section" style="padding-top:0" id="faq">
    <div class="container" style="max-width:820px">
      <h2 data-i18n="faqTitle"></h2>
      <div class="accordion" id="about-faq" style="margin-top:20px"></div>
    </div>
  </section>
  <section class="section" style="padding-top:0" id="terms">
    <div class="container prose">
      <h2 data-i18n="terms"></h2>
      <p data-i18n="termsBody"></p>
      <h2 id="privacy" style="margin-top:32px" data-i18n="privacy"></h2>
      <p data-i18n="privacyBody"></p>
      <h2 id="credits" style="margin-top:32px">الصور / Photography</h2>
      <p style="font-size:0.9rem;color:var(--ink-soft)">كل الصور من Pexels، مرخّصة للاستخدام التجاري المجاني. التصوير:
        George Milton، Diana، Egor Komarov، Greta Hoffman، TBD Tuyên، Vincent Rivaud، Alexander Zvir، Kawê Rodrigues.
        القائمة الكاملة بالمصادر في <a href="https://github.com/OmarAbdElAziz2/masoura/blob/gh-pages/IMAGE-CREDITS.md" style="color:var(--terra);text-decoration:underline">ملف الحقوق</a>.</p>
      <p style="margin-top:26px"><a class="btn" href="courses.html" data-i18n="heroCta"></a></p>
    </div>
  </section>
</main>
"""

NOTFOUND = """
<main id="main">
  <div class="container center-page">
    <div>
      <h1 data-i18n="notFound"></h1>
      <p class="lead" style="margin-inline:auto" data-i18n="notFoundLead"></p>
      <p style="margin-top:22px"><a class="btn" href="index.html" data-i18n="goHome"></a></p>
    </div>
  </div>
</main>
"""

PAGES = [
    ("index.html", "home", "", "مصورة · دورات تصوير بالعربية للمصورات",
     "دورات تصوير بالعربية للمصورات: أساسيات التصوير، المنتجات، البورتريه، الأطعمة، والاستوديو. دروس مسجّلة ومراجعة أعمالك.",
     "مصورة · دورات تصوير بالعربية", HOME),
    ("courses.html", "courses", "الدورات", "الدورات · مصورة",
     "ست دورات تصوير عملية بالعربية، مع المدرّبات والأسعار ومحتوى كل دورة.",
     "الدورات · مصورة", COURSES),
    ("course.html", "course", "الدورات", "الدورة · مصورة",
     "تفاصيل الدورة ومحتواها وأسعارها، والتسجيل فيها.",
     "الدورة · مصورة", COURSE),
    ("gift.html", "gift", "الهدية", "الهدية · مصورة",
     "اهدِ دورة تصوير كاملة لمن تحبين، مع رسالة وكود يُستخدم مرة واحدة.",
     "الهدية · مصورة", GIFT),
    ("blog.html", "blog", "المدونة", "المدونة · مصورة",
     "مقالات قصيرة في التصوير: أول كاميرا، الضوء الطبيعي، وخطة ثلاثين يومًا.",
     "المدونة · مصورة", BLOG),
    ("about.html", "about", "من أنا", "من أنا · مصورة",
     "نور عبد الرحمن، مؤسِّسة مصورة ومدرّبة تصوير. قصّة المنصة وطريقة التدريس.",
     "من أنا · مصورة", ABOUT),
    ("404.html", "notfound", "", "الصفحة غير موجودة · مصورة",
     "الصفحة غير موجودة.", "الصفحة غير موجودة · مصورة", NOTFOUND),
]


def build():
    for filename, page, title_key, title, description, og_title, body in PAGES:
        html = HEAD.format(
            title=title, description=description, page=page, title_key=title_key,
            og_title=og_title, file=filename,
        ) + HEADER + body + FOOTER + SCRIPTS
        with open(os.path.join(ROOT, filename), "w", encoding="utf-8") as handle:
            handle.write(html)
        print("wrote", filename, len(html), "bytes")


if __name__ == "__main__":
    build()
