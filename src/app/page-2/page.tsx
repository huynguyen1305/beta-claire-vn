"use client";

import { useEffect } from "react";
import { translations } from "./page2-translations";

export default function Page2() {
  useEffect(() => {
    document.body.classList.add("home");

    // Splash
    const splashTimer = setTimeout(() => {
      document.body.classList.add("ready");
      document.body.style.overflow = "";
      setTimeout(() => {
        if (!localStorage.getItem("popupDismissed")) {
          document.getElementById("popupOverlay")?.classList.add("show");
        }
      }, 1500);
    }, 2000);

    // Header scroll state
    const siteHeader = document.getElementById("site-header");
    const handleHeaderScroll = () => {
      if (window.scrollY > 60) siteHeader?.classList.add("scrolled");
      else siteHeader?.classList.remove("scrolled");
    };
    window.addEventListener("scroll", handleHeaderScroll, { passive: true });

    // Sidebar toggle
    const menuBtn = document.querySelector(".show-sidebar");
    const closeBtn = document.querySelector(".close-sidebar");
    const handleShowSidebar = (e: Event) => {
      e.preventDefault();
      document.body.classList.add("show-sidebar");
    };
    const handleCloseSidebar = (e: Event) => {
      e.preventDefault();
      document.body.classList.remove("show-sidebar");
    };
    const handleBodyClickSidebar = (e: Event) => {
      if (document.body.classList.contains("show-sidebar")) {
        const target = e.target as Node;
        const sidebar = document.getElementById("sidebar");
        if (sidebar && !sidebar.contains(target) && !(target as Element).classList?.contains("show-sidebar")) {
          document.body.classList.remove("show-sidebar");
        }
      }
    };
    menuBtn?.addEventListener("click", handleShowSidebar);
    closeBtn?.addEventListener("click", handleCloseSidebar);
    document.addEventListener("click", handleBodyClickSidebar);

    // Part-2 scroll swap
    const part2 = document.querySelector(".part-2") as HTMLElement | null;
    const part2Items = document.querySelectorAll(".part-2-content-item");
    let lastSection = 1;
    if (part2Items.length > 0) part2Items[0].classList.add("index-1");

    const handlePart2Scroll = () => {
      if (!part2) return;
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      const part2Top = part2.offsetTop;
      if (scrollTop >= part2Top && scrollTop < part2Top + part2.offsetHeight) {
        const rel = scrollTop - part2Top;
        const section = Math.min(3, Math.max(1, Math.floor((rel / part2.offsetHeight) * 4) + 1));
        if (lastSection !== section) {
          lastSection = section;
          if (part2Items.length > 0) {
            part2Items[0].classList.remove("index-1", "index-2", "index-3");
            part2Items[0].classList.add("index-" + section);
          }
        }
      }
    };
    window.addEventListener("scroll", handlePart2Scroll, { passive: true });

    // Scroll reveal
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -50px 0px" },
    );
    document.querySelectorAll(".enter-effect").forEach((el) => observer.observe(el));

    // Popup
    const popupClose = document.getElementById("popupClose");
    const popupDismiss = document.getElementById("popupDismiss");
    const popupOverlay = document.getElementById("popupOverlay");
    const handleClose = () => popupOverlay?.classList.remove("show");
    const handleDismiss = () => {
      localStorage.setItem("popupDismissed", "true");
      popupOverlay?.classList.remove("show");
    };
    const handleOverlayClick = (e: Event) => {
      if (e.target === e.currentTarget) popupOverlay?.classList.remove("show");
    };
    popupClose?.addEventListener("click", handleClose);
    popupDismiss?.addEventListener("click", handleDismiss);
    popupOverlay?.addEventListener("click", handleOverlayClick);

    // Language
    const langBtn = document.getElementById("language");
    let currentLang = localStorage.getItem("claireLang") || "en";

    const applyLanguage = (lang: string) => {
      currentLang = lang;
      localStorage.setItem("claireLang", lang);
      const t = translations[lang];
      document.querySelectorAll("[data-i18n]").forEach((el) => {
        const key = el.getAttribute("data-i18n");
        if (key && t[key] !== undefined) el.textContent = t[key];
      });
      document.querySelectorAll("[data-i18n-html]").forEach((el) => {
        const key = el.getAttribute("data-i18n-html");
        if (key && t[key] !== undefined) el.innerHTML = t[key];
      });
      if (langBtn) langBtn.textContent = lang === "en" ? "VI" : "EN";
      document.documentElement.lang = lang === "en" ? "en" : "vi";
    };

    applyLanguage(currentLang);

    const handleLangClick = (e: Event) => {
      e.preventDefault();
      applyLanguage(currentLang === "en" ? "vi" : "en");
    };
    langBtn?.addEventListener("click", handleLangClick);

    return () => {
      clearTimeout(splashTimer);
      window.removeEventListener("scroll", handleHeaderScroll);
      window.removeEventListener("scroll", handlePart2Scroll);
      menuBtn?.removeEventListener("click", handleShowSidebar);
      closeBtn?.removeEventListener("click", handleCloseSidebar);
      document.removeEventListener("click", handleBodyClickSidebar);
      popupClose?.removeEventListener("click", handleClose);
      popupDismiss?.removeEventListener("click", handleDismiss);
      popupOverlay?.removeEventListener("click", handleOverlayClick);
      langBtn?.removeEventListener("click", handleLangClick);
      document.body.classList.remove("home", "ready");
    };
  }, []);

  return (
    <>
      {/* SPLASH */}
      <div className="splash-wrap">
        <div className="splash-logo">CLAIRE</div>
      </div>

      {/* HEADER */}
      <header id="site-header">
        <div className="claire-nav">
          <a href="#" className="nav-logo">CLAIRE</a>
          <div className="nav-right">
            <a href="#" className="lang-toggle" id="language">EN</a>
            <button className="hamburger show-sidebar" aria-label="Menu">
              <span></span><span></span><span></span>
            </button>
          </div>
        </div>
      </header>

      {/* SIDEBAR */}
      <nav id="sidebar">
        <div className="sidebar-header">
          <a href="#" className="close close-sidebar" data-i18n="close">Close</a>
        </div>
        <div className="sidebar-contents">
          <div className="sidebar-content">
            <div className="sidebar-content-title" data-i18n="nav_about">ABOUT</div>
            <div className="sidebar-content-menus">
              <a href="#" data-i18n="nav_philosophy">Philosophy — Skinmentalism</a>
              <a href="#" data-i18n="nav_space">Space</a>
              <a href="#" data-i18n="nav_teams">Teams</a>
            </div>
          </div>
          <div className="sidebar-content">
            <div className="sidebar-content-title" data-i18n="nav_treatments">TREATMENTS</div>
            <div className="sidebar-content-menus">
              <a href="#" data-i18n="nav_daky">DA KÝ™</a>
              <a href="#" data-i18n="nav_facials">Facials</a>
              <a href="#" data-i18n="nav_signature">Signature Programs</a>
            </div>
          </div>
          <div className="sidebar-content">
            <div className="sidebar-content-title" data-i18n="nav_journal">JOURNAL</div>
            <div className="sidebar-content-menus">
              <a href="#" data-i18n="nav_diary">Skinmentalism Diary</a>
              <a href="#" data-i18n="nav_insights">Medical Insights</a>
              <a href="#" data-i18n="nav_press">Press</a>
            </div>
          </div>
          <div className="sidebar-content">
            <div className="sidebar-content-title" data-i18n="nav_location">LOCATION</div>
            <div className="sidebar-content-menus">
              <a href="#" data-i18n="nav_tsn">Tân Sơn Nhất</a>
              <a href="#" data-i18n="nav_pmh">Phú Mỹ Hưng</a>
            </div>
          </div>
          <div className="sidebar-content">
            <div className="sidebar-content-title" data-i18n="nav_reservation">RESERVATION</div>
            <div className="sidebar-content-menus">
              <a href="#" data-i18n="nav_begin_daky">Begin Da Ký™</a>
              <a href="#" data-i18n="nav_book">Book Appointment</a>
            </div>
          </div>
        </div>
      </nav>

      {/* POPUP */}
      <div className="popup-overlay" id="popupOverlay">
        <div className="popup">
          <div className="popup-body">
            <h3 data-i18n="popup_title">Notice on Appointment Inquiries</h3>
            <p data-i18n="popup_desc">For your convenience, appointment inquiries are now handled directly through our official channels.</p>
          </div>
          <div className="popup-card">
            <h4 data-i18n="popup_contact_label">Please contact us via:</h4>
            <ul>
              <li>WhatsApp</li>
              <li>Zalo</li>
              <li>Instagram DM (@claireclinic)</li>
            </ul>
            <div className="popup-hours">
              <h4 data-i18n="popup_hours_label">Clinic Hours</h4>
              <table>
                <tbody>
                  <tr><td data-i18n="popup_mon_thu">Mon – Thu</td><td>11:00 AM – 8:00 PM</td></tr>
                  <tr><td data-i18n="popup_fri">Fri</td><td>2:00 PM – 9:00 PM</td></tr>
                  <tr><td data-i18n="popup_sat">Sat</td><td>10:00 AM – 3:00 PM</td></tr>
                  <tr><td data-i18n="popup_sun">Sun</td><td data-i18n="popup_closed">Closed</td></tr>
                </tbody>
              </table>
            </div>
          </div>
          <p className="popup-footer-text" data-i18n="popup_footer">We look forward to welcoming you.</p>
          <div className="popup-brand">CLAIRE</div>
          <div className="popup-actions">
            <button id="popupDismiss" data-i18n="popup_dismiss">Don&apos;t show this again</button>
            <button id="popupClose" data-i18n="close">Close</button>
          </div>
        </div>
      </div>

      <div id="wrapper">
        <main>
          <div className="home-wrap">

            {/* S1: HERO — video background */}
            <div className="part-1" id="hero">
              <video className="hero-video" autoPlay loop muted playsInline preload="auto">
                <source src="/assets/video/hero-claire.mp4" type="video/mp4" />
              </video>
              <h2 data-i18n="hero_title">SKINMENTALISM</h2>
              <p data-i18n-html="hero_subtitle">
                THE ART OF KNOWING YOUR SKIN,<br />THE SCIENCE OF LASTING BEAUTY
              </p>
            </div>

            {/* S2: PHILOSOPHY SLIDER — videos */}
            <div className="part-2" id="about">
              <div className="container full">
                <div className="part-2-content">
                  <div className="part-2-content-item index-1">
                    <h3 className="enter-effect">CLAIRE WELLNESS</h3>
                    <div className="row">
                      <div className="images-col col-4 offset-1 col-mobile-10 offset-mobile-0">
                        <div className="images">
                          <div className="image index-1">
                            <video autoPlay loop muted playsInline preload="auto" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}>
                              <source src="/assets/video/part-2-1.mp4" type="video/mp4" />
                            </video>
                          </div>
                          <div className="image index-2">
                            <video autoPlay loop muted playsInline preload="auto" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}>
                              <source src="/assets/video/part-2-2.mp4" type="video/mp4" />
                            </video>
                          </div>
                          <div className="image index-3">
                            <video autoPlay loop muted playsInline preload="auto" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}>
                              <source src="/assets/video/part-2-3.mp4" type="video/mp4" />
                            </video>
                          </div>
                        </div>
                      </div>
                      <div className="texts-col col-4 col-mobile-10">
                        <div className="texts-wrap">
                          <div className="texts">
                            <div className="text index-1">
                              <h4 data-i18n="phil_h1">Skin Mentalism</h4>
                              <p data-i18n="phil_p1">Your skin is not just a surface — it is a record of everything you feel, think, and experience. Skinmentalism is our belief that lasting skin health begins from within: where dermatology meets emotional wellbeing.</p>
                            </div>
                            <div className="text index-2">
                              <h4 data-i18n="phil_h2">Space</h4>
                              <p data-i18n="phil_p2">CLAIRE is designed as a sanctuary — not a clinic. Private rooms, unhurried rhythms, and considered materials create a space where both your skin and mind can fully exhale. Two locations. One feeling.</p>
                            </div>
                            <div className="text index-3">
                              <h4 data-i18n="phil_h3">At Claire, We Listen</h4>
                              <p data-i18n="phil_p3">Before any treatment, we listen. Da Ký™ — our proprietary consultation — maps your skin&apos;s full story: lifestyle, stress, sleep, and environment. The result is a care plan that belongs to you alone.</p>
                              <a href="#" className="view-more" data-i18n="view_more">VIEW MORE</a>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Mobile S2 — pre-rendered paired image+text blocks */}
                    <div className="part-2-mobile">
                      <div className="part-2-mobile-block enter-effect">
                        <div className="part-2-mobile-img">
                          <video autoPlay loop muted playsInline preload="auto">
                            <source src="/assets/video/part-2-1.mp4" type="video/mp4" />
                          </video>
                        </div>
                        <div className="part-2-mobile-text">
                          <h4 data-i18n="phil_h1">Skin Mentalism</h4>
                          <p data-i18n="phil_p1">Your skin is not just a surface — it is a record of everything you feel, think, and experience. Skinmentalism is our belief that lasting skin health begins from within: where dermatology meets emotional wellbeing.</p>
                        </div>
                      </div>
                      <div className="part-2-mobile-block enter-effect">
                        <div className="part-2-mobile-img">
                          <video autoPlay loop muted playsInline preload="auto">
                            <source src="/assets/video/part-2-2.mp4" type="video/mp4" />
                          </video>
                        </div>
                        <div className="part-2-mobile-text">
                          <h4 data-i18n="phil_h2">Space</h4>
                          <p data-i18n="phil_p2">CLAIRE is designed as a sanctuary — not a clinic. Private rooms, unhurried rhythms, and considered materials create a space where both your skin and mind can fully exhale. Two locations. One feeling.</p>
                        </div>
                      </div>
                      <div className="part-2-mobile-block enter-effect">
                        <div className="part-2-mobile-img">
                          <video autoPlay loop muted playsInline preload="auto">
                            <source src="/assets/video/part-2-3.mp4" type="video/mp4" />
                          </video>
                        </div>
                        <div className="part-2-mobile-text">
                          <h4 data-i18n="phil_h3">At Claire, We Listen</h4>
                          <p data-i18n="phil_p3">Before any treatment, we listen. Da Ký™ — our proprietary consultation — maps your skin&apos;s full story: lifestyle, stress, sleep, and environment. The result is a care plan that belongs to you alone.</p>
                          <a href="#" className="view-more" data-i18n="view_more">VIEW MORE</a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* S3: TREATMENTS */}
            <div className="part-3" id="treatments">
              <div className="part-3-contents">
                <div className="part-3-content part-3-1">
                  <div className="part-3-content-inner">
                    <div className="number enter-effect">1/3</div>
                    <div className="info">
                      <div className="title-wrap">
                        <div className="sub-title enter-effect" data-i18n="treat1_sub">TREATMENTS — DA KÝ™</div>
                        <h3 className="main-title enter-effect" data-i18n-html="treat1_title">CLAIRE<br />DA KÝ™ CONSULTATION</h3>
                      </div>
                      <a href="#" className="main-link enter-effect" data-i18n="view_more">VIEW MORE</a>
                    </div>
                  </div>
                </div>
                <div className="part-3-content part-3-2">
                  <div className="part-3-content-inner">
                    <div className="number enter-effect">2/3</div>
                    <div className="info">
                      <div className="title-wrap">
                        <div className="sub-title enter-effect" data-i18n="treat2_sub">TREATMENTS — DAILY CARE</div>
                        <h3 className="main-title enter-effect" data-i18n-html="treat2_title">CLAIRE<br />FACIAL RITUALS</h3>
                      </div>
                      <a href="#" className="main-link enter-effect" data-i18n="view_more">VIEW MORE</a>
                    </div>
                  </div>
                </div>
                <div className="part-3-content part-3-3">
                  <div className="part-3-content-inner">
                    <div className="number enter-effect">3/3</div>
                    <div className="info">
                      <div className="title-wrap">
                        <div className="sub-title enter-effect" data-i18n="treat3_sub">TREATMENTS — SIGNATURE</div>
                        <h3 className="main-title enter-effect" data-i18n-html="treat3_title">CLAIRE<br />SIGNATURE PROGRAMS</h3>
                      </div>
                      <a href="#" className="main-link enter-effect" data-i18n="view_more">VIEW MORE</a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* S5: PERSONAL SURVEY */}
            <div className="part-survey" id="survey">
              <div className="survey-label enter-effect" data-i18n="survey_label">DA KÝ™ — STAGE 1</div>
              <h2 className="survey-title enter-effect" data-i18n-html="survey_title">
                BEGIN YOUR<br /><em>DA KÝ™</em>
              </h2>
              <p className="survey-desc enter-effect" data-i18n="survey_desc">
                Your skin has a story. Before any treatment, we want to hear it. Complete our complimentary personal skin survey — the first step of the Da Ký™ consultation process.
              </p>
              <a href="#" className="btn btn-primary enter-effect" data-i18n="survey_cta">BEGIN YOUR JOURNEY</a>
              <div className="survey-funnel enter-effect">
                <div className="survey-funnel-step">
                  <span data-i18n="funnel_step1_label">STEP 1</span>
                  <span data-i18n="funnel_step1">Personal Survey</span>
                </div>
                <div className="survey-funnel-arrow">→</div>
                <div className="survey-funnel-step">
                  <span data-i18n="funnel_step2_label">STEP 2</span>
                  <span data-i18n="funnel_step2">Da Ký™ Consultation</span>
                </div>
                <div className="survey-funnel-arrow">→</div>
                <div className="survey-funnel-step">
                  <span data-i18n="funnel_step3_label">STEP 3</span>
                  <span data-i18n="funnel_step3">Treatment Plan</span>
                </div>
              </div>
            </div>

            {/* S6: RESERVATION HUB */}
            <div className="part-reservation" id="reservation">
              <div className="reservation-label enter-effect" data-i18n="res_label">RESERVATION</div>
              <h2 className="reservation-title enter-effect" data-i18n="res_title">BEGIN YOUR VISIT</h2>
              <div className="reservation-grid">
                <div className="res-card enter-effect">
                  <div className="res-card-num">01</div>
                  <div className="res-card-title" data-i18n="res_choose_title">CHOOSE YOUR SANCTUARY</div>
                  <p className="res-card-desc" data-i18n="res_choose_desc">Select the location most convenient for you. Both sanctuaries offer the full CLAIRE experience.</p>
                  <div className="res-branches">
                    <a href="#" className="res-branch">
                      <span className="res-branch-name">TÂN SƠN NHẤT</span>
                      <span className="res-branch-area" data-i18n="tsn_sub">Gò Vấp District</span>
                    </a>
                    <a href="#" className="res-branch">
                      <span className="res-branch-name">PHÚ MỸ HƯNG</span>
                      <span className="res-branch-area" data-i18n="pmh_sub">District 7</span>
                    </a>
                  </div>
                </div>
                <div className="res-card res-card-featured enter-effect">
                  <div className="res-card-num">02</div>
                  <div className="res-card-title" data-i18n="res_daky_title">BEGIN DA KÝ™</div>
                  <p className="res-card-desc" data-i18n="res_daky_desc">Start with our complimentary personal skin survey. Your answers shape the Da Ký™ consultation that follows.</p>
                  <a href="#" className="btn btn-primary res-cta" data-i18n="survey_cta">BEGIN YOUR JOURNEY</a>
                </div>
                <div className="res-card enter-effect">
                  <div className="res-card-num">03</div>
                  <div className="res-card-title" data-i18n="res_contact_title">CONTACT</div>
                  <p className="res-card-desc" data-i18n="res_contact_desc">Prefer to speak with us directly? Reach out via your preferred channel below.</p>
                  <div className="res-contacts">
                    <a href="#" className="res-contact-item">Zalo · 0901 234 567</a>
                    <a href="#" className="res-contact-item">Instagram · @claireclinic</a>
                    <a href="#" className="res-contact-item">WhatsApp</a>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </main>

        {/* FOOTER */}
        <footer>
          <div className="footer-grid">
            <div>
              <div className="footer-logo">CLAIRE</div>
              <div className="footer-info">
                <p><strong data-i18n="footer_address_label">Address</strong>{" "}<span data-i18n="footer_tsn_addr">Tân Sơn Nhất · Phú Mỹ Hưng</span></p>
                <p><strong data-i18n="footer_contact_label">Contact</strong>{" "}<span data-i18n="footer_contact">0901 234 567</span></p>
                <p><strong>Zalo · Instagram</strong> @claireclinic</p>
              </div>
            </div>
            <div>
              <nav className="footer-nav">
                <a href="#" data-i18n="nav_about">ABOUT</a>
                <a href="#" data-i18n="nav_treatments">TREATMENTS</a>
                <a href="#" data-i18n="nav_journal">JOURNAL</a>
                <a href="#" data-i18n="nav_reservation">RESERVATION</a>
              </nav>
              <div className="footer-social">
                <a href="#">IG</a>
                <a href="#">ZL</a>
                <a href="#">YT</a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <span>&copy; CLAIRE WELLNESS CLINIC</span>
            <span className="footer-signoff" data-i18n="footer_signoff">Care, quietly.</span>
          </div>
        </footer>
      </div>
    </>
  );
}
