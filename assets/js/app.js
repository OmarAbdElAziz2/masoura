/* مصورة — interface, language, motion and page rendering. No framework. */
(function (root, doc) {
  'use strict';

  var D = root.MASOURA_DATA;
  var API = root.MASOURA_API;
  var LANG_KEY = 'masoura:lang';
  var lang = 'ar';
  var courseIndex = {};
  D.courses.forEach(function (course) { courseIndex[course.slug] = course; });

  /* ---------------- utilities ---------------- */

  function $(sel, scope) { return (scope || doc).querySelector(sel); }
  function $$(sel, scope) { return Array.prototype.slice.call((scope || doc).querySelectorAll(sel)); }

  function t(key) {
    var table = D.ui[lang] || {};
    if (table[key] != null) return table[key];
    return (D.ui.ar && D.ui.ar[key]) || key;
  }

  function pick(value) {
    if (value == null) return '';
    if (typeof value === 'string') return value;
    return value[lang] || value.ar || '';
  }

  function el(tag, attrs, html) {
    var node = doc.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (key) {
      if (key === 'class') node.className = attrs[key];
      else if (key === 'text') node.textContent = attrs[key];
      else node.setAttribute(key, attrs[key]);
    });
    if (html != null) node.innerHTML = html;
    return node;
  }

  function num(value) {
    return Number(value).toLocaleString('en-US');
  }

  function price(value) {
    if (!value) return '';
    return lang === 'ar' ? num(value) + ' ج.م' : 'EGP ' + num(value);
  }

  function lessonCount(course) {
    return course.modules.reduce(function (total, module) { return total + module.lessons.length; }, 0);
  }

  function courseMinutes(course) {
    return course.modules.reduce(function (total, module) {
      return total + module.lessons.reduce(function (sum, lesson) { return sum + lesson.mins; }, 0);
    }, 0);
  }

  function duration(mins) {
    var hours = Math.floor(mins / 60);
    var rest = mins % 60;
    if (lang === 'ar') {
      var h = hours ? hours + ' ' + (hours === 1 ? 'ساعة' : hours === 2 ? 'ساعتان' : 'ساعات') : '';
      var m = rest ? rest + ' دقيقة' : '';
      return [h, m].filter(Boolean).join(' و') || '0 دقيقة';
    }
    if (!hours) return rest + ' min';
    return rest ? hours + 'h ' + rest + 'm' : hours + 'h';
  }

  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (ch) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch];
    });
  }

  var ICON = {
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3 3 8l9 5 9-5-9-5Z"/><path d="m3 13 9 5 9-5"/></svg>',
    level: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 19V9M10 19V5M16 19v-7M22 19H2"/></svg>',
    globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 3 2.5 15 0 18M12 3c-2.5 3-2.5 15 0 18"/></svg>'
  };

  /* ---------------- language ---------------- */

  function storedLang() {
    try {
      var saved = root.localStorage.getItem(LANG_KEY);
      if (saved === 'ar' || saved === 'en') return saved;
    } catch (err) { /* private mode */ }
    var param = new URLSearchParams(root.location.search).get('lang');
    if (param === 'ar' || param === 'en') return param;
    return 'ar';
  }

  function translateStatic() {
    $$('[data-i18n]').forEach(function (node) {
      var key = node.getAttribute('data-i18n');
      var value = t(key);
      if (node.tagName === 'INPUT' || node.tagName === 'TEXTAREA') node.value = value;
      else node.textContent = value;
    });
    $$('[data-i18n-ph]').forEach(function (node) {
      node.setAttribute('placeholder', t(node.getAttribute('data-i18n-ph')));
    });
    $$('[data-i18n-aria]').forEach(function (node) {
      node.setAttribute('aria-label', t(node.getAttribute('data-i18n-aria')));
    });
    $$('[data-brand]').forEach(function (node) {
      node.textContent = D.brand[lang] || D.brand.ar;
    });
    $$('img[data-alt-en]').forEach(function (node) {
      var ar = node.getAttribute('data-alt-ar') || node.getAttribute('alt');
      if (lang === 'en') {
        if (!node.getAttribute('data-alt-ar')) node.setAttribute('data-alt-ar', ar);
        node.setAttribute('alt', node.getAttribute('data-alt-en'));
      } else {
        node.setAttribute('alt', node.getAttribute('data-alt-ar') || ar);
      }
    });
    var page = doc.body.getAttribute('data-page') || 'home';
    var titleKey = doc.body.getAttribute('data-title');
    var name = D.brand[lang] || D.brand.ar;
    var suffix = {
      home: lang === 'ar' ? 'دورات تصوير بالعربية للمصورات' : 'Photography courses in Arabic',
      courses: t('courses'),
      course: t('courses'),
      gift: t('giftPageTitle'),
      blog: t('blogTitle'),
      about: t('aboutTitle'),
      notfound: t('notFound')
    }[page] || '';
    doc.title = (titleKey && page !== 'home' ? pick({ ar: D.brand.ar, en: D.brand.en }) : name) +
      (suffix && page !== 'home' ? ' · ' + suffix : '') +
      (page === 'home' ? ' · ' + (lang === 'ar' ? 'دورات تصوير بالعربية' : 'Photography courses in Arabic') : '');
    var desc = $('meta[name="description"]');
    if (desc) {
      desc.setAttribute('content', lang === 'ar'
        ? 'مصورة: دورات تصوير بالعربية للمصورات. أساسيات التصوير، المنتجات، البورتريه، الأطعمة، والاستوديو، مع مراجعة أعمالك.'
        : 'Masoura: photography courses in Arabic. Foundations, products, portraits, food and studio light, with your work reviewed.');
    }
  }

  function setLang(next, opts) {
    lang = next === 'en' ? 'en' : 'ar';
    try { root.localStorage.setItem(LANG_KEY, lang); } catch (err) { /* ignore */ }
    doc.documentElement.lang = lang;
    doc.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    translateStatic();
    renderPage();
    if (!opts || !opts.silent) {
      var url = new URL(root.location.href);
      url.searchParams.delete('lang');
      root.history.replaceState({}, '', url.pathname + url.search + url.hash);
    }
  }

  /* ---------------- shared markup ---------------- */

  function priceBlock(course) {
    return '<div class="price"><span class="price__now">' + price(course.price) + '</span>' +
      (course.oldPrice ? '<span class="price__old">' + price(course.oldPrice) + '</span>' : '') + '</div>';
  }

  function picture(name, alt, sizes, eager) {
    var base = 'assets/img/photos/' + name;
    return '<picture>' +
      '<source type="image/avif" srcset="' + base + '-480.avif 480w, ' + base + '-800.avif 800w, ' + base + '-1200.avif 1200w" sizes="' + sizes + '">' +
      '<source type="image/webp" srcset="' + base + '-480.webp 480w, ' + base + '-800.webp 800w, ' + base + '-1200.webp 1200w" sizes="' + sizes + '">' +
      '<img src="' + base + '-800.jpg" srcset="' + base + '-480.jpg 480w, ' + base + '-800.jpg 800w, ' + base + '-1200.jpg 1200w" ' +
        'sizes="' + sizes + '" alt="' + esc(alt) + '" data-alt-en="' + esc(alt) + '" width="1200" height="800" ' +
        (eager ? 'fetchpriority="high" decoding="async"' : 'loading="lazy" decoding="async"') + '>' +
    '</picture>';
  }

  function courseCard(course, index) {
    var teacher = D.instructors[course.instructor];
    return '' +
      '<article class="card reveal" style="--d:' + (index * 90) + 'ms" data-tilt>' +
        '<div class="card__art">' +
          (course.tag ? '<span class="card__tag">' + esc(pick(course.tag)) + '</span>' : '') +
          picture(course.photo, pick(course.alt), '(max-width: 640px) 92vw, (max-width: 1000px) 45vw, 360px', false) +
        '</div>' +
        '<div class="card__body">' +
          '<div class="card__meta">' +
            '<span>' + esc(pick(course.level)) + '</span>' +
            '<span>' + lessonCount(course) + ' ' + t('lessons') + '</span>' +
            '<span>' + duration(courseMinutes(course)) + '</span>' +
          '</div>' +
          '<h3 class="card__title"><a href="course.html?c=' + course.slug + '">' + esc(pick(course.title)) + '</a></h3>' +
          '<div class="card__teacher">' + t('instructor') + ' · ' + esc(pick(teacher.role)) + '</div>' +
          '<div class="card__foot">' + priceBlock(course) +
            '<span class="card__cta">' + t('viewCourse') + ICON.arrow + '</span>' +
          '</div>' +
        '</div>' +
      '</article>';
  }

  function lessonCount(course) {
    var n = 0;
    (course.modules || []).forEach(function (module) { n += (module.lessons || []).length; });
    return n;
  }

  function changeCard(item, index) {
    var course = courseIndex[item.course];
    return '' +
      '<figure class="quote-card reveal" style="--d:' + (index * 80) + 'ms">' +
        '<blockquote>' + esc(pick(item.line)) + '</blockquote>' +
        '<figcaption class="quote-card__person">' +
          '<span>' +
            '<span class="quote-card__name">' + (course ? esc(pick(course.title)) : '') + '</span>' +
            '<span class="quote-card__meta">' + (course ? esc(pick(course.level)) + ' · ' + lessonCount(course) + ' ' + t('lessons') : '') + '</span>' +
          '</span>' +
        '</figcaption>' +
      '</figure>';
  }

  function stepItem(step, index) {
    return '' +
      '<div class="step reveal" style="--d:' + (index * 110) + 'ms">' +
        '<div class="step__num" aria-hidden="true">' + (index + 1) + '</div>' +
        '<div><h3>' + esc(t(step.key)) + '</h3><p>' + esc(t(step.body)) + '</p></div>' +
      '</div>';
  }

  function statsData() {
    var lessons = 0, minutes = 0;
    D.courses.forEach(function (course) {
      (course.modules || []).forEach(function (module) {
        (module.lessons || []).forEach(function (lesson) {
          lessons += 1;
          minutes += lesson.mins || 0;
        });
      });
    });
    return [
      { value: String(D.courses.length), label: 'statCourses' },
      { value: String(lessons), label: 'statLessons' },
      { value: String(Math.round(minutes / 60)), label: 'statHours' },
      { value: '7', label: 'statRefund' }
    ];
  }

  function statItem(stat, index) {
    return '<div class="stat reveal" style="--d:' + (index * 70) + 'ms">' +
      '<div class="stat__value">' + esc(stat.value) + '</div>' +
      '<div class="stat__label">' + esc(t(stat.label)) + '</div></div>';
  }

  function faqHtml() {
    return D.faq.map(function (item) {
      return '<div class="acc-item">' +
        '<button class="acc-btn" type="button" aria-expanded="false">' +
          '<span class="acc-btn__icon">' + ICON.plus + '</span><span>' + esc(pick(item.q)) + '</span>' +
        '</button>' +
        '<div class="acc-panel"><div><div class="lesson" style="display:block;line-height:1.9">' + esc(pick(item.a)) + '</div></div></div>' +
      '</div>';
    }).join('');
  }

  function mount(selector, html) {
    var node = $(selector);
    if (node) node.innerHTML = html;
  }

  /* ---------------- page renderers ---------------- */

  function renderHome() {
    mount('#home-courses', D.courses.filter(function (c) { return c.featured; }).map(courseCard).join(''));
    mount('#home-steps', D.steps.map(stepItem).join(''));
    mount('#home-stats', statsData().map(statItem).join(''));
    mount('#home-quotes', D.changes.slice(0, 3).map(changeCard).join(''));
  }

  function courseChangeHtml(course) {
    var change = D.changes.filter(function (item) { return item.course === course.slug; })[0];
    if (!change) return '';
    return '<h2 style="margin-top:44px">' + t('changeTitleCourse') + '</h2>' +
      '<div class="quotes" style="max-width:560px">' + changeCard(change, 0) + '</div>';
  }

  function renderCourses() {
    var grid = $('#courses-grid');
    if (!grid) return;
    var filters = $('#course-filters');
    var filter = (filters && filters.getAttribute('data-active')) || 'all';
    if (filters) {
      var levels = [];
      D.courses.forEach(function (course) {
        var label = course.level[lang] || course.level.ar;
        if (levels.indexOf(label) === -1) levels.push(label);
      });
      var chips = [{ value: 'all', label: t('filterAll') }].concat(levels.map(function (label) {
        return { value: label, label: label };
      }));
      filters.innerHTML = chips.map(function (chip) {
        return '<button class="chip" type="button" data-value="' + esc(chip.value) + '" aria-pressed="' +
          (chip.value === filter) + '">' + esc(chip.label) + '</button>';
      }).join('');
      if (!filters.dataset.bound) {
        filters.dataset.bound = '1';
        filters.addEventListener('click', function (event) {
          var chip = event.target.closest('.chip');
          if (!chip) return;
          filters.setAttribute('data-active', chip.getAttribute('data-value'));
          renderCourses();
        });
      }
    }
    var list = D.courses.filter(function (course) {
      return filter === 'all' || course.level[lang] === filter || course.level.ar === filter;
    });
    grid.innerHTML = list.map(courseCard).join('');
    var count = $('#courses-count');
    if (count) count.textContent = list.length + ' ' + t('courses');
    initReveal(grid);
    initTilt(grid);
  }

  function renderCourse() {
    var rootNode = $('#course-root');
    if (!rootNode) return;
    var slug = new URLSearchParams(root.location.search).get('c') || 'basics';
    var course = courseIndex[slug] || D.courses[0];
    var teacher = D.instructors[course.instructor];
    var total = courseMinutes(course);
    var lessons = lessonCount(course);

    var modulesHtml = course.modules.map(function (module, index) {
      return '' +
        '<div class="acc-item' + (index === 0 ? ' is-open' : '') + '">' +
          '<button class="acc-btn" type="button" aria-expanded="' + (index === 0) + '">' +
            '<span class="acc-btn__icon">' + ICON.plus + '</span>' +
            '<span>' + esc(pick(module.title)) + '</span>' +
            '<span class="acc-btn__count">' + module.lessons.length + ' ' + t('lessons') + ' · ' +
              duration(module.lessons.reduce(function (s, l) { return s + l.mins; }, 0)) + '</span>' +
          '</button>' +
          '<div class="acc-panel"><div>' + module.lessons.map(function (lesson) {
            return '<div class="lesson">' +
              '<span class="lesson__play" aria-hidden="true">' + ICON.play + '</span>' +
              '<span>' + esc(pick(lesson.title)) + '</span>' +
              (lesson.free ? '<span class="lesson__free">' + (lang === 'ar' ? 'مجاني' : 'Free') + '</span>' : '') +
              '<span class="lesson__mins">' + lesson.mins + ' ' + t('minutes') + '</span>' +
            '</div>';
          }).join('') + '</div></div>' +
        '</div>';
    }).join('');

    var related = D.courses.filter(function (c) { return c.slug !== course.slug; }).slice(0, 3);

    rootNode.innerHTML = '' +
      '<div class="course-hero">' +
        '<div>' +
          '<div class="breadcrumb"><a href="index.html">' + t('home') + '</a>' + ICON.arrow +
            '<a href="courses.html">' + t('courses') + '</a>' + ICON.arrow + '<span>' + esc(pick(course.title)) + '</span></div>' +
          '<h1 class="course-title">' + esc(pick(course.title)) + '</h1>' +
          '<div class="meta-row">' +
            '<span class="pill">' + ICON.level + esc(pick(course.level)) + '</span>' +
            '<span class="pill">' + ICON.layers + lessons + ' ' + t('lessons') + '</span>' +
            '<span class="pill">' + ICON.clock + duration(total) + '</span>' +
          '</div>' +
          '<p class="lead">' + esc(pick(course.summary)) + '</p>' +
          '<div class="teacher-row">' +
            '<span><span class="quote-card__name">' + t('instructor') + ' · ' + esc(pick(teacher.role)) + '</span>' +
            '<span style="display:block;font-size:0.95rem;color:var(--ink-2);line-height:1.75;margin-top:4px">' + esc(pick(teacher.bio)) + '</span></span>' +
          '</div>' +
          '<div class="course-hero__art">' + picture(course.photo, pick(course.alt), '(max-width: 1000px) 92vw, 640px', true) + '</div>' +
          '<h2 style="margin-top:40px">' + t('outcomes') + '</h2>' +
          '<ul class="outcomes">' + course.outcomes[lang].map(function (line) {
            return '<li>' + ICON.check + '<span>' + esc(line) + '</span></li>';
          }).join('') + '</ul>' +
          '<h2 style="margin-top:40px">' + t('curriculum') + '</h2>' +
          '<div class="accordion">' + modulesHtml + '</div>' +
          '<h2 style="margin-top:40px">' + t('requirements') + '</h2>' +
          '<ul class="includes">' + [t('req1'), t('req2'), t('req3')].map(function (line) {
            return '<li>' + ICON.check + '<span>' + esc(line) + '</span></li>';
          }).join('') + '</ul>' +
          '<h2 style="margin-top:40px">' + t('faqTitle') + '</h2>' +
          '<div class="accordion">' + faqHtml() + '</div>' +
          courseChangeHtml(course) +
        '</div>' +
        '<aside>' +
          '<div class="enrol-card">' +
            '<div class="enrol-card__price">' + priceBlock(course) + '</div>' +
            '<div class="enrol-card__note">' + (lang === 'ar' ? 'دفعة واحدة · وصول مدى الحياة' : 'One payment · lifetime access') + '</div>' +
            '<a class="btn btn--block" href="#enrol">' + t('enrol') + '</a>' +
            '<ul class="includes">' + [t('include1'), t('include2'), t('include3'), t('include4'), t('include5')].map(function (line) {
              return '<li>' + ICON.check + '<span>' + esc(line) + '</span></li>';
            }).join('') + '</ul>' +
          '</div>' +
        '</aside>' +
      '</div>' +
      '<section class="section--tight" id="enrol" style="padding-top:56px">' +
        '<div class="enrol-form-wrap" style="max-width:640px">' +
          '<h2>' + t('enrolTitle') + '</h2>' +
          '<p class="lead" style="margin-bottom:24px">' + t('enrolLead') + '</p>' +
          enrolForm(course) +
        '</div>' +
      '</section>' +
      '<section class="section--tight" style="border-top:1px solid var(--line);padding-top:44px">' +
        '<div class="section-head"><div class="section-head__text"><h2>' + t('coursesTitle') + '</h2></div>' +
          '<a class="link-arrow" href="courses.html">' + t('allCourses') + ICON.arrow + '</a></div>' +
        '<div class="cards">' + related.map(courseCard).join('') + '</div>' +
      '</section>';

    doc.title = pick(course.title) + ' · ' + (D.brand[lang] || D.brand.ar);
    initAccordion(rootNode);
    initReveal(rootNode);
    initTilt(rootNode);
    bindEnrolForm(course);
  }

  function enrolForm(course) {
    return '' +
      '<form class="form" id="enrol-form" novalidate>' +
        '<input type="hidden" name="courseSlug" value="' + course.slug + '">' +
        '<div class="form-row">' +
          '<div class="field"><label for="enrol-name">' + t('name') + '</label>' +
            '<input class="input" id="enrol-name" name="name" autocomplete="name" placeholder="' + esc(t('namePlaceholder')) + '" required>' +
            '<span class="field__error" data-for="name"></span></div>' +
          '<div class="field"><label for="enrol-email">' + t('email') + '</label>' +
            '<input class="input" id="enrol-email" name="email" type="email" inputmode="email" autocomplete="email" placeholder="' + esc(t('emailPlaceholder')) + '" required>' +
            '<span class="field__error" data-for="email"></span></div>' +
        '</div>' +
        '<div class="form-row">' +
          '<div class="field"><label for="enrol-phone">' + t('phone') + '</label>' +
            '<input class="input" id="enrol-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="' + esc(t('phonePlaceholder')) + '" required>' +
            '<span class="field__error" data-for="phone"></span></div>' +
          '<div class="field"><label for="enrol-payment">' + t('payment') + '</label>' +
            '<select class="select" id="enrol-payment" name="paymentMethod">' +
              '<option value="vodafone">' + t('payVodafone') + '</option>' +
              '<option value="bank">' + t('payBank') + '</option>' +
              '<option value="card">' + t('payCard') + '</option>' +
            '</select><span class="field__error"></span></div>' +
        '</div>' +
        '<div class="field"><label for="enrol-note">' + t('note') + '</label>' +
          '<textarea class="textarea" id="enrol-note" name="note" placeholder="' + esc(t('notePlaceholder')) + '"></textarea></div>' +
        '<button class="btn btn--block" type="submit">' + t('submitEnrol') + '</button>' +
        '<div class="form-status" id="enrol-status" role="status" aria-live="polite"></div>' +
      '</form>';
  }

  function bindEnrolForm(course) {
    var form = $('#enrol-form');
    if (!form || form.dataset.bound === '1') return;
    form.dataset.bound = '1';
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      setStatus($('#enrol-status'), '', '');
      var data = {
        courseSlug: course.slug,
        name: form.name.value.trim(),
        email: form.email.value.trim(),
        phone: form.phone.value.trim(),
        note: form.note.value.trim(),
        paymentMethod: form.paymentMethod.value,
        locale: lang
      };
      var errors = validate(data, ['name', 'email', 'phone']);
      showErrors(form, errors);
      if (Object.keys(errors).length) return;
      var status = $('#enrol-status');
      var button = form.querySelector('button[type="submit"]');
      button.disabled = true;
      var label = button.textContent;
      button.textContent = t('sending');
      API.submit('enrolment', data).then(function (res) {
        button.disabled = false;
        button.textContent = label;
        if (res.ok) {
          form.reset();
          setStatus(status, 'ok', t('enrolOk') + (res.data && res.data.enrollment && res.data.enrollment.reference
            ? ' ' + (lang === 'ar' ? 'رقم طلبك' : 'Reference') + ': ' + res.data.enrollment.reference : ''));
        } else if (res.status === 422) {
          setStatus(status, 'err', (res.data && res.data.message) || t('enrolErr'));
        } else {
          setStatus(status, 'warn', t('enrolOkLocal'));
        }
      });
    });
  }

  function renderGift() {
    var form = $('#gift-form');
    if (!form) return;
    var select = form.courseSlug;
    select.innerHTML = D.courses.map(function (course) {
      return '<option value="' + course.slug + '">' + esc(pick(course.title)) + ' — ' + price(course.price) + '</option>';
    }).join('');
    var date = form.deliverAt;
    if (date && !date.value) {
      var next = new Date(Date.now() + 7 * 864e5);
      date.value = next.toISOString().slice(0, 10);
      date.min = new Date().toISOString().slice(0, 10);
    }
  }

  function bindGiftForm() {
    var form = $('#gift-form');
    if (!form || form.dataset.bound === '1') return;
    form.dataset.bound = '1';
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      setStatus($('#gift-status'), '', '');
      var data = {
        courseSlug: form.courseSlug.value,
        recipientName: form.recipientName.value.trim(),
        recipientEmail: form.recipientEmail.value.trim(),
        senderName: form.senderName.value.trim(),
        senderEmail: form.senderEmail.value.trim(),
        message: form.message.value.trim(),
        deliverAt: form.deliverAt.value,
        locale: lang
      };
      var errors = validate(
        { name: data.recipientName, email: data.recipientEmail, phone: '01000000000' },
        ['name', 'email']
      );
      if (!data.senderName) errors.senderName = t('required');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.senderEmail)) errors.senderEmail = t('badEmail');
      showErrors(form, errors, { name: 'recipientName', email: 'recipientEmail' });
      if (Object.keys(errors).length) return;
      var status = $('#gift-status');
      var button = form.querySelector('button[type="submit"]');
      button.disabled = true;
      var label = button.textContent;
      button.textContent = t('sending');
      API.submit('gift', data).then(function (res) {
        button.disabled = false;
        button.textContent = label;
        var code = res.ok && res.data && res.data.gift ? res.data.gift.code : null;
        if (!code) code = 'MSR-' + randomCode(4) + '-' + randomCode(4);
        showGiftResult(code, res.ok ? t('giftCodeNote') : t('giftLocal'));
        if (res.ok) form.reset();
        setStatus(status, res.ok ? 'ok' : 'warn', res.ok ? t('giftOk') : t('giftLocal'));
      });
    });
  }

  function randomCode(length) {
    var chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    var out = '';
    for (var i = 0; i < length; i += 1) out += chars[Math.floor(Math.random() * chars.length)];
    return out;
  }

  function showGiftResult(code, note) {
    var box = $('#gift-result');
    if (!box) return;
    box.hidden = false;
    box.innerHTML = '' +
      '<div class="gift-result">' +
        '<div class="kicker" style="justify-content:center">' + t('giftOk') + '</div>' +
        '<div class="gift-code" id="gift-code">' + esc(code) + '</div>' +
        '<p class="lead" style="margin:0 auto 18px">' + esc(note) + '</p>' +
        '<button class="btn btn--ghost btn--sm" type="button" id="gift-copy">' + t('giftCopy') + '</button>' +
      '</div>';
    var copy = $('#gift-copy');
    if (copy) copy.addEventListener('click', function () {
      var text = code;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { copy.textContent = t('giftCopied'); });
      } else {
        copy.textContent = text;
      }
    });
    box.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  function renderBlog() {
    var list = $('#blog-list');
    if (!list) return;
    list.innerHTML = D.articles.map(function (article, index) {
      return '' +
        '<article class="card article-card reveal" style="--d:' + (index * 80) + 'ms">' +
          '<div class="article-card__meta"><span>' + article.minutes + ' ' + t('minRead') + '</span></div>' +
          '<h3>' + esc(pick(article.title)) + '</h3>' +
          '<p>' + esc(pick(article.excerpt)) + '</p>' +
          '<button class="link-arrow" type="button" data-article="' + article.slug + '">' + t('readMore') + ICON.arrow + '</button>' +
        '</article>';
    }).join('');
    list.addEventListener('click', function (event) {
      var button = event.target.closest('[data-article]');
      if (!button) return;
      openArticle(button.getAttribute('data-article'));
    });
    initReveal(list);
  }

  function openArticle(slug) {
    var article = D.articles.filter(function (item) { return item.slug === slug; })[0];
    var dialog = $('#reader');
    if (!article || !dialog) return;
    $('#reader-title').textContent = pick(article.title);
    $('#reader-body').innerHTML = article.body[lang].map(function (paragraph) {
      return '<p>' + esc(paragraph) + '</p>';
    }).join('');
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
  }

  function renderAbout() {
    var faq = $('#about-faq');
    if (faq) faq.innerHTML = faqHtml();
    var node = $('#about-body');
    if (!node) return;
    node.innerHTML = D.about.paragraphs[lang].map(function (paragraph) {
      return '<p>' + esc(paragraph) + '</p>';
    }).join('');
    mount('#about-stats', statsData().map(statItem).join(''));
  }

  function renderPage() {
    var page = doc.body.getAttribute('data-page') || 'home';
    if (page === 'home') renderHome();
    if (page === 'courses') renderCourses();
    if (page === 'course') renderCourse();
    if (page === 'gift') { renderGift(); bindGiftForm(); }
    if (page === 'blog') renderBlog();
    if (page === 'about') { renderAbout(); initAccordion(); }
    initReveal();
    initTilt();
    initAccordion();
  }

  /* ---------------- forms ---------------- */

  function validate(data, fields) {
    var errors = {};
    if (fields.indexOf('name') > -1 && (!data.name || data.name.length < 2)) errors.name = t('required');
    if (fields.indexOf('email') > -1 && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email || '')) errors.email = t('badEmail');
    if (fields.indexOf('phone') > -1 && !/^(\+?2?0?1[0-9]{9})$/.test((data.phone || '').replace(/[\s-]/g, ''))) errors.phone = t('badPhone');
    return errors;
  }

  function showErrors(form, errors, map) {
    var names = { name: 'name', email: 'email', phone: 'phone', senderName: 'senderName', senderEmail: 'senderEmail' };
    Object.keys(names).forEach(function (key) {
      var fieldName = (map && map[key]) || names[key];
      var input = form.querySelector('[name="' + fieldName + '"]');
      var slot = form.querySelector('.field__error[data-for="' + fieldName + '"]');
      if (!input || !slot) return;
      if (errors[key]) {
        input.setAttribute('aria-invalid', 'true');
        slot.textContent = errors[key];
      } else {
        input.removeAttribute('aria-invalid');
        slot.textContent = '';
      }
    });
  }

  function setStatus(node, kind, message) {
    if (!node) return;
    node.className = 'form-status is-' + kind;
    node.textContent = message;
  }

  function bindNewsletter() {
    var form = $('#newsletter-form');
    if (!form) return;
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var status = $('#newsletter-status');
      var email = form.email.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
        setStatus(status, 'err', t('newsletterErr'));
        return;
      }
      var button = form.querySelector('button[type="submit"]');
      button.disabled = true;
      API.submit('subscriber', { email: email, locale: lang }).then(function (res) {
        button.disabled = false;
        form.reset();
        setStatus(status, res.ok ? 'ok' : 'warn', res.ok ? t('newsletterOk') : t('newsletterOk'));
      });
    });
  }

  /* ---------------- motion ---------------- */

  var pendingReveals = [];

  function revealNow(node) {
    node.classList.add('is-in');
  }

  function checkReveals() {
    if (!pendingReveals.length) return;
    var limit = root.innerHeight * 0.94;
    pendingReveals = pendingReveals.filter(function (node) {
      if (!node.isConnected) return false;
      var box = node.getBoundingClientRect();
      if (box.top < limit && box.bottom > -80) {
        revealNow(node);
        return false;
      }
      return true;
    });
  }

  var revealObserver = null;

  function initReveal(scope) {
    var nodes = $$('.reveal:not(.is-in)', scope);
    if (!nodes.length) return;
    if ('IntersectionObserver' in root) {
      if (!revealObserver) {
        revealObserver = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-in');
              revealObserver.unobserve(entry.target);
            }
          });
        }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
      }
      nodes.forEach(function (node) { revealObserver.observe(node); });
    }
    nodes.forEach(function (node) {
      if (pendingReveals.indexOf(node) === -1) pendingReveals.push(node);
    });
    checkReveals();
  }

  function bindRevealScroll() {
    var ticking = false;
    root.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () { ticking = false; checkReveals(); });
    }, { passive: true });
    root.addEventListener('resize', checkReveals);
  }

  function initTilt(scope) {
    if (!root.matchMedia || !root.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    if (root.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    $$('[data-tilt]', scope).forEach(function (node) {
      if (node.dataset.tiltBound) return;
      node.dataset.tiltBound = '1';
      var frame = null;
      node.addEventListener('pointermove', function (event) {
        if (frame) return;
        frame = requestAnimationFrame(function () {
          frame = null;
          var box = node.getBoundingClientRect();
          var px = (event.clientX - box.left) / box.width - 0.5;
          var py = (event.clientY - box.top) / box.height - 0.5;
          node.style.transform = 'perspective(900px) rotateX(' + (-py * 4).toFixed(2) + 'deg) rotateY(' + (px * 5).toFixed(2) + 'deg) translateY(-4px)';
        });
      });
      node.addEventListener('pointerleave', function () {
        node.style.transform = '';
      });
    });
  }

  function initHeroParallax() {
    var art = $('.hero__art');
    if (!art) return;
    if (root.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var memory = navigator.deviceMemory || 4;
    if (memory < 2) return;
    var prints = $$('.hero__print', art);
    if (!prints.length) return;
    var visible = false;
    if ('IntersectionObserver' in root) {
      new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting;
      }, { threshold: 0 }).observe(art);
    } else {
      visible = true;
    }
    var ticking = false;
    function update() {
      ticking = false;
      if (!visible) return;
      var rect = art.getBoundingClientRect();
      var offset = (root.innerHeight / 2 - (rect.top + rect.height / 2)) / rect.height;
      prints.forEach(function (print, index) {
        print.style.translate = '0 ' + (offset * (10 + index * 8)).toFixed(1) + 'px';
      });
    }
    root.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    }, { passive: true });
    update();
  }

  function initAccordion(scope) {
    $$('.acc-btn', scope).forEach(function (button) {
      if (button.dataset.bound) return;
      button.dataset.bound = '1';
      button.addEventListener('click', function () {
        var item = button.closest('.acc-item');
        var open = button.getAttribute('aria-expanded') === 'true';
        button.setAttribute('aria-expanded', String(!open));
        item.classList.toggle('is-open', !open);
      });
    });
  }

  function initHeader() {
    var header = $('.header');
    if (header) {
      var onScroll = function () {
        header.classList.toggle('is-scrolled', root.scrollY > 12);
      };
      root.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }
    var drawer = $('#drawer');
    var open = $('#menu-open');
    var close = $('#menu-close');
    if (drawer && open) {
      open.addEventListener('click', function () {
        drawer.classList.add('is-open');
        drawer.removeAttribute('aria-hidden');
        open.setAttribute('aria-expanded', 'true');
        var first = drawer.querySelector('a, button');
        if (first) first.focus();
      });
      var shut = function () {
        drawer.classList.remove('is-open');
        drawer.setAttribute('aria-hidden', 'true');
        open.setAttribute('aria-expanded', 'false');
      };
      if (close) close.addEventListener('click', shut);
      $$('a', drawer).forEach(function (link) { link.addEventListener('click', shut); });
      doc.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') shut();
      });
    }
    $$('[data-lang-toggle]').forEach(function (button) {
      button.addEventListener('click', function () {
        setLang(lang === 'ar' ? 'en' : 'ar');
      });
    });
    var path = root.location.pathname.split('/').pop() || 'index.html';
    $$('.nav__link, .drawer__link').forEach(function (link) {
      var href = link.getAttribute('href') || '';
      if (href === path || (path === '' && href === 'index.html')) link.setAttribute('aria-current', 'page');
    });
  }

  function initReader() {
    var dialog = $('#reader');
    if (!dialog) return;
    var close = $('#reader-close');
    if (close) close.addEventListener('click', function () { dialog.close(); });
    dialog.addEventListener('click', function (event) {
      if (event.target === dialog) dialog.close();
    });
  }

  function initYear() {
    $$('[data-year]').forEach(function (node) { node.textContent = String(new Date().getFullYear()); });
  }

  /* ---------------- boot ---------------- */

  function boot() {
    setLang(storedLang(), { silent: true });
    initHeader();
    initHeroParallax();
    bindRevealScroll();
    initReader();
    bindNewsletter();
    initYear();
    renderPage();
    if (API && API.enabled) API.flush();
  }

  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', boot);
  else boot();

  root.MAS = { setLang: setLang, t: t, lang: function () { return lang; } };
})(window, document);
