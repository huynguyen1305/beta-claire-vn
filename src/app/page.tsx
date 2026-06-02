"use client";

import { useEffect } from "react";

export default function HomePage() {
  useEffect(() => {
    document.body.classList.add("home");

    // Splash
    const timer = setTimeout(() => {
      document.body.classList.add("ready");
      document.body.style.overflow = "";
      setTimeout(() => {
        if (!localStorage.getItem("popupDismissed")) {
          document.getElementById("popupOverlay")?.classList.add("show");
        }
      }, 1500);
    }, 2000);

    // Part-2 scroll swap
    const part2 = document.querySelector(".part-2") as HTMLElement | null;
    const part2Items = document.querySelectorAll(".part-2-content-item");
    let lastSection = 1;
    if (part2Items.length > 0) part2Items[0].classList.add("index-1");

    const handlePart2Scroll = () => {
      if (!part2) return;
      const scrollTop =
        window.pageYOffset || document.documentElement.scrollTop;
      const part2Top = part2.offsetTop;
      if (scrollTop >= part2Top && scrollTop < part2Top + part2.offsetHeight) {
        const rel = scrollTop - part2Top;
        const section = Math.min(
          3,
          Math.max(1, Math.floor((rel / part2.offsetHeight) * 4) + 1),
        );
        if (lastSection !== section) {
          lastSection = section;
          if (part2Items.length > 0) {
            part2Items[0].classList.remove("index-1", "index-2", "index-3");
            part2Items[0].classList.add("index-" + section);
          }
        }
      }
    };
    window.addEventListener("scroll", handlePart2Scroll);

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
    document
      .querySelectorAll(".enter-effect")
      .forEach((el) => observer.observe(el));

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

    const translations: Record<string, Record<string, string>> = {
      en: {
        close: "Close",
        nav_about: "ABOUT",
        nav_philosophy: "Philosophy — Skinmentalism",
        nav_space: "Space",
        nav_teams: "Teams",
        nav_treatments: "TREATMENTS",
        nav_daky: "DA KÝ™",
        nav_facials: "Facials",
        nav_signature: "Signature Programs",
        nav_journal: "JOURNAL",
        nav_diary: "Skinmentalism Diary",
        nav_insights: "Medical Insights",
        nav_press: "Press",
        nav_location: "LOCATION",
        nav_tsn: "Tân Sơn Nhất",
        nav_pmh: "Phú Mỹ Hưng",
        nav_reservation: "RESERVATION",
        nav_begin_daky: "Begin Da Ký™",
        nav_book: "Book Appointment",
        popup_title: "Notice on Appointment Inquiries",
        popup_desc:
          "For your convenience, appointment inquiries are now handled directly through our official channels.",
        popup_contact_label: "Please contact us via:",
        popup_hours_label: "Clinic Hours",
        popup_mon_thu: "Mon – Thu",
        popup_fri: "Fri",
        popup_sat: "Sat",
        popup_sun: "Sun",
        popup_closed: "Closed",
        popup_footer: "We look forward to welcoming you.",
        popup_dismiss: "Don't show this again",
        hero_title: "SKINMENTALISM",
        hero_subtitle:
          "THE ART OF KNOWING YOUR SKIN,<br>THE SCIENCE OF LASTING BEAUTY",
        phil_h1: "Skin Mentalism",
        phil_p1:
          "Your skin is not just a surface — it is a record of everything you feel, think, and experience. Skinmentalism is our belief that lasting skin health begins from within: where dermatology meets emotional wellbeing.",
        phil_h2: "Space",
        phil_p2:
          "CLAIRE is designed as a sanctuary — not a clinic. Private rooms, unhurried rhythms, and considered materials create a space where both your skin and mind can fully exhale. Two locations. One feeling.",
        phil_h3: "At Claire, We Listen",
        phil_p3:
          "Before any treatment, we listen. Da Ký™ — our proprietary consultation — maps your skin's full story: lifestyle, stress, sleep, and environment. The result is a care plan that belongs to you alone.",
        view_more: "VIEW MORE",
        treat1_sub: "TREATMENTS — DA KÝ™",
        treat1_title: "CLAIRE<br>DA KÝ™ CONSULTATION",
        treat2_sub: "TREATMENTS — DAILY CARE",
        treat2_title: "CLAIRE<br>FACIAL RITUALS",
        treat3_sub: "TREATMENTS — SIGNATURE",
        treat3_title: "CLAIRE<br>SIGNATURE PROGRAMS",
        sanctuary_label: "SANCTUARY",
        sanctuary_visit: "VISIT",
        tsn_sub: "Gò Vấp District",
        tsn_addr: "123 Hoàng Minh Giám,\nGò Vấp, Ho Chi Minh City",
        pmh_sub: "District 7",
        pmh_addr: "456 Nguyễn Văn Linh,\nDistrict 7, Ho Chi Minh City",
        survey_label: "DA KÝ™ — STAGE 1",
        survey_title: "BEGIN YOUR<br><em>DA KÝ™</em>",
        survey_desc:
          "Your skin has a story. Before any treatment, we want to hear it. Complete our complimentary personal skin survey — the first step of the Da Ký™ consultation process.",
        survey_cta: "BEGIN YOUR JOURNEY",
        funnel_step1_label: "STEP 1",
        funnel_step1: "Personal Survey",
        funnel_step2_label: "STEP 2",
        funnel_step2: "Da Ký™ Consultation",
        funnel_step3_label: "STEP 3",
        funnel_step3: "Treatment Plan",
        res_label: "RESERVATION",
        res_title: "BEGIN YOUR VISIT",
        res_choose_title: "CHOOSE YOUR SANCTUARY",
        res_choose_desc:
          "Select the location most convenient for you. Both sanctuaries offer the full CLAIRE experience.",
        res_daky_title: "BEGIN DA KÝ™",
        res_daky_desc:
          "Start with our complimentary personal skin survey. Your answers shape the Da Ký™ consultation that follows.",
        res_contact_title: "CONTACT",
        res_contact_desc:
          "Prefer to speak with us directly? Reach out via your preferred channel below.",
        footer_address_label: "Address",
        footer_tsn_addr: "Tân Sơn Nhất · Phú Mỹ Hưng",
        footer_contact_label: "Contact",
        footer_contact: "0901 234 567",
      },
      vi: {
        close: "Đóng",
        nav_about: "VỀ CHÚNG TÔI",
        nav_philosophy: "Triết Lý — Skinmentalism",
        nav_space: "Không Gian",
        nav_teams: "Đội Ngũ",
        nav_treatments: "LIỆU TRÌNH",
        nav_daky: "DA KÝ™",
        nav_facials: "Chăm Sóc Da",
        nav_signature: "Chương Trình Đặc Trưng",
        nav_journal: "TẠP CHÍ",
        nav_diary: "Skinmentalism Diary",
        nav_insights: "Kiến Thức Y Khoa",
        nav_press: "Báo Chí",
        nav_location: "ĐỊA ĐIỂM",
        nav_tsn: "Tân Sơn Nhất",
        nav_pmh: "Phú Mỹ Hưng",
        nav_reservation: "ĐẶT LỊCH",
        nav_begin_daky: "Bắt Đầu Da Ký™",
        nav_book: "Đặt Lịch Khám",
        popup_title: "Thông Báo Đặt Lịch Khám",
        popup_desc:
          "Để thuận tiện hơn, việc đặt lịch khám hiện được thực hiện trực tiếp qua các kênh chính thức của chúng tôi.",
        popup_contact_label: "Vui lòng liên hệ qua:",
        popup_hours_label: "Giờ Làm Việc",
        popup_mon_thu: "Thứ Hai – Thứ Năm",
        popup_fri: "Thứ Sáu",
        popup_sat: "Thứ Bảy",
        popup_sun: "Chủ Nhật",
        popup_closed: "Nghỉ",
        popup_footer: "Chúng tôi rất mong được đón tiếp quý khách.",
        popup_dismiss: "Không hiển thị lại",
        hero_title: "SKINMENTALISM",
        hero_subtitle:
          "NGHỆ THUẬT THẤU HIỂU LÀN DA,<br>KHOA HỌC CỦA SẮC ĐẸP BỀN LÂU",
        phil_h1: "Skin Mentalism",
        phil_p1:
          "Làn da của bạn không chỉ là bề mặt — đó là hồ sơ của mọi thứ bạn cảm nhận, suy nghĩ và trải qua. Skinmentalism là niềm tin của chúng tôi rằng sức khỏe làn da bền vững bắt đầu từ bên trong: nơi da liễu gặp gỡ sức khỏe cảm xúc.",
        phil_h2: "Không Gian",
        phil_p2:
          "CLAIRE được thiết kế như một sanctuary — không phải phòng khám. Phòng riêng tư, nhịp điệu không vội vã và vật liệu có chủ ý tạo nên không gian nơi cả làn da lẫn tâm trí của bạn có thể thở hoàn toàn. Hai địa điểm. Một cảm giác.",
        phil_h3: "Tại Claire, Chúng Tôi Lắng Nghe",
        phil_p3:
          "Trước bất kỳ liệu trình nào, chúng tôi lắng nghe. Da Ký™ — phương pháp tư vấn độc quyền của chúng tôi — ghi lại toàn bộ câu chuyện làn da của bạn: lối sống, căng thẳng, giấc ngủ và môi trường. Kết quả là phác đồ chăm sóc chỉ dành riêng cho bạn.",
        view_more: "XEM THÊM",
        treat1_sub: "LIỆU TRÌNH — DA KÝ™",
        treat1_title: "CLAIRE<br>TƯ VẤN DA KÝ™",
        treat2_sub: "LIỆU TRÌNH — CHĂM SÓC HẰNG NGÀY",
        treat2_title: "CLAIRE<br>FACIAL RITUALS",
        treat3_sub: "LIỆU TRÌNH — ĐẶC TRƯNG",
        treat3_title: "CLAIRE<br>SIGNATURE PROGRAMS",
        sanctuary_label: "SANCTUARY",
        sanctuary_visit: "KHÁM PHÁ",
        tsn_sub: "Quận Gò Vấp",
        tsn_addr: "123 Hoàng Minh Giám,\nGò Vấp, TP. Hồ Chí Minh",
        pmh_sub: "Quận 7",
        pmh_addr: "456 Nguyễn Văn Linh,\nQuận 7, TP. Hồ Chí Minh",
        survey_label: "DA KÝ™ — GIAI ĐOẠN 1",
        survey_title: "BẮT ĐẦU<br><em>DA KÝ™</em> CỦA BẠN",
        survey_desc:
          "Làn da bạn có câu chuyện riêng. Trước bất kỳ liệu trình nào, chúng tôi muốn được lắng nghe. Hoàn thành khảo sát da cá nhân miễn phí — bước đầu tiên của quy trình tư vấn Da Ký™.",
        survey_cta: "BẮT ĐẦU HÀNH TRÌNH",
        funnel_step1_label: "BƯỚC 1",
        funnel_step1: "Khảo Sát Da",
        funnel_step2_label: "BƯỚC 2",
        funnel_step2: "Tư Vấn Da Ký™",
        funnel_step3_label: "BƯỚC 3",
        funnel_step3: "Phác Đồ Điều Trị",
        res_label: "ĐẶT LỊCH",
        res_title: "BẮT ĐẦU CHUYẾN THĂM",
        res_choose_title: "CHỌN SANCTUARY",
        res_choose_desc:
          "Chọn địa điểm thuận tiện nhất với bạn. Cả hai sanctuary đều mang lại trải nghiệm CLAIRE đầy đủ.",
        res_daky_title: "BẮT ĐẦU DA KÝ™",
        res_daky_desc:
          "Bắt đầu với khảo sát da cá nhân miễn phí. Câu trả lời của bạn định hình buổi tư vấn Da Ký™ tiếp theo.",
        res_contact_title: "LIÊN HỆ",
        res_contact_desc:
          "Bạn muốn nói chuyện trực tiếp với chúng tôi? Liên hệ qua kênh phù hợp nhất với bạn.",
        footer_address_label: "Địa Chỉ",
        footer_tsn_addr: "Tân Sơn Nhất · Phú Mỹ Hưng",
        footer_contact_label: "Liên Hệ",
        footer_contact: "0901 234 567",
      },
    };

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
      clearTimeout(timer);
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
      <header>
        <div className="container">
          <div className="header">
            <a href="#" className="logo">
              CLAIRE
            </a>
            <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
              <a href="#" className="language" id="language">
                EN
              </a>
              <a href="#" className="menu show-sidebar">
                <span></span>
                <span></span>
                <span></span>
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* SIDEBAR */}
      <nav id="sidebar">
        <div className="sidebar-header">
          <a href="#" className="close close-sidebar" data-i18n="close">
            Close
          </a>
        </div>
        <div className="sidebar-contents">
          <div className="sidebar-content">
            <div className="sidebar-content-title" data-i18n="nav_about">
              ABOUT
            </div>
            <div className="sidebar-content-menus">
              <a href="#" data-i18n="nav_philosophy">
                Philosophy — Skinmentalism
              </a>
              <a href="#" data-i18n="nav_space">
                Space
              </a>
              <a href="#" data-i18n="nav_teams">
                Teams
              </a>
            </div>
          </div>
          <div className="sidebar-content">
            <div className="sidebar-content-title" data-i18n="nav_treatments">
              TREATMENTS
            </div>
            <div className="sidebar-content-menus">
              <a href="#" data-i18n="nav_daky">
                DA KÝ™
              </a>
              <a href="#" data-i18n="nav_facials">
                Facials
              </a>
              <a href="#" data-i18n="nav_signature">
                Signature Programs
              </a>
            </div>
          </div>
          <div className="sidebar-content">
            <div className="sidebar-content-title" data-i18n="nav_journal">
              JOURNAL
            </div>
            <div className="sidebar-content-menus">
              <a href="#" data-i18n="nav_diary">
                Skinmentalism Diary
              </a>
              <a href="#" data-i18n="nav_insights">
                Medical Insights
              </a>
              <a href="#" data-i18n="nav_press">
                Press
              </a>
            </div>
          </div>
          <div className="sidebar-content">
            <div className="sidebar-content-title" data-i18n="nav_location">
              LOCATION
            </div>
            <div className="sidebar-content-menus">
              <a href="#" data-i18n="nav_tsn">
                Tân Sơn Nhất
              </a>
              <a href="#" data-i18n="nav_pmh">
                Phú Mỹ Hưng
              </a>
            </div>
          </div>
          <div className="sidebar-content">
            <div className="sidebar-content-title" data-i18n="nav_reservation">
              RESERVATION
            </div>
            <div className="sidebar-content-menus">
              <a href="#" data-i18n="nav_begin_daky">
                Begin Da Ký™
              </a>
              <a href="#" data-i18n="nav_book">
                Book Appointment
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* POPUP */}
      <div className="popup-overlay" id="popupOverlay">
        <div className="popup">
          <div className="popup-body">
            <h3 data-i18n="popup_title">Notice on Appointment Inquiries</h3>
            <p data-i18n="popup_desc">
              For your convenience, appointment inquiries are now handled
              directly through our official channels.
            </p>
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
                  <tr>
                    <td data-i18n="popup_mon_thu">Mon – Thu</td>
                    <td>11:00 AM – 8:00 PM</td>
                  </tr>
                  <tr>
                    <td data-i18n="popup_fri">Fri</td>
                    <td>2:00 PM – 9:00 PM</td>
                  </tr>
                  <tr>
                    <td data-i18n="popup_sat">Sat</td>
                    <td>10:00 AM – 3:00 PM</td>
                  </tr>
                  <tr>
                    <td data-i18n="popup_sun">Sun</td>
                    <td data-i18n="popup_closed">Closed</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <p className="popup-footer-text" data-i18n="popup_footer">
            We look forward to welcoming you.
          </p>
          <div className="popup-brand">CLAIRE</div>
          <div className="popup-actions">
            <button id="popupDismiss" data-i18n="popup_dismiss">
              Don&apos;t show this again
            </button>
            <button id="popupClose" data-i18n="close">
              Close
            </button>
          </div>
        </div>
      </div>

      <div id="wrapper">
        <main>
          <div className="home-wrap">
            {/* S1: HERO */}
            <div className="part-1" id="hero">
              <h2 data-i18n="hero_title">SKINMENTALISM</h2>
              <p data-i18n-html="hero_subtitle">
                THE ART OF KNOWING YOUR SKIN,
                <br />
                THE SCIENCE OF LASTING BEAUTY
              </p>
            </div>

            {/* S2: PHILOSOPHY SLIDER */}
            <div className="part-2" id="about">
              <div className="container full">
                <div className="part-2-content">
                  <div className="part-2-content-item index-1">
                    <h3 className="enter-effect">CLAIRE CLINIC</h3>
                    <div className="row">
                      <div className="images-col col-4 offset-1 col-mobile-10 offset-mobile-0">
                        <div className="images">
                          <div className="image index-1">
                            <div
                              style={{
                                width: "100%",
                                height: "100%",
                                background:
                                  "linear-gradient(145deg, #d4c4a8, #c0a882)",
                                backgroundImage:
                                  "repeating-linear-gradient(155deg, transparent, transparent 15px, rgba(170,120,90,0.06) 15px, rgba(170,120,90,0.06) 16px)",
                              }}
                            ></div>
                          </div>
                          <div className="image index-2">
                            <div
                              style={{
                                width: "100%",
                                height: "100%",
                                background:
                                  "linear-gradient(145deg, #b8a090, #8a6a58)",
                              }}
                            ></div>
                          </div>
                          <div className="image index-3">
                            <div
                              style={{
                                width: "100%",
                                height: "100%",
                                background:
                                  "linear-gradient(145deg, #5e4a3a, #463628)",
                              }}
                            ></div>
                          </div>
                        </div>
                      </div>
                      <div className="texts-col col-4 col-mobile-10">
                        <div className="texts-wrap">
                          <div className="texts">
                            <div className="text index-1">
                              <h4 data-i18n="phil_h1">Skin Mentalism</h4>
                              <p data-i18n="phil_p1">
                                Your skin is not just a surface — it is a record
                                of everything you feel, think, and experience.
                                Skinmentalism is our belief that lasting skin
                                health begins from within: where dermatology
                                meets emotional wellbeing.
                              </p>
                            </div>
                            <div className="text index-2">
                              <h4 data-i18n="phil_h2">Space</h4>
                              <p data-i18n="phil_p2">
                                CLAIRE is designed as a sanctuary — not a
                                clinic. Private rooms, unhurried rhythms, and
                                considered materials create a space where both
                                your skin and mind can fully exhale. Two
                                locations. One feeling.
                              </p>
                            </div>
                            <div className="text index-3">
                              <h4 data-i18n="phil_h3">At Claire, We Listen</h4>
                              <p data-i18n="phil_p3">
                                Before any treatment, we listen. Da Ký™ — our
                                proprietary consultation — maps your skin&apos;s
                                full story: lifestyle, stress, sleep, and
                                environment. The result is a care plan that
                                belongs to you alone.
                              </p>
                              <a
                                href="#"
                                className="view-more"
                                data-i18n="view_more"
                              >
                                VIEW MORE
                              </a>
                            </div>
                          </div>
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
                        <div
                          className="sub-title enter-effect"
                          data-i18n="treat1_sub"
                        >
                          TREATMENTS — DA KÝ™
                        </div>
                        <h3
                          className="main-title enter-effect"
                          data-i18n-html="treat1_title"
                        >
                          CLAIRE
                          <br />
                          DA KÝ™ CONSULTATION
                        </h3>
                      </div>
                      <a
                        href="#"
                        className="main-link enter-effect"
                        data-i18n="view_more"
                      >
                        VIEW MORE
                      </a>
                    </div>
                  </div>
                </div>
                <div className="part-3-content part-3-2">
                  <div className="part-3-content-inner">
                    <div className="number enter-effect">2/3</div>
                    <div className="info">
                      <div className="title-wrap">
                        <div
                          className="sub-title enter-effect"
                          data-i18n="treat2_sub"
                        >
                          TREATMENTS — DAILY CARE
                        </div>
                        <h3
                          className="main-title enter-effect"
                          data-i18n-html="treat2_title"
                        >
                          CLAIRE
                          <br />
                          FACIAL RITUALS
                        </h3>
                      </div>
                      <a
                        href="#"
                        className="main-link enter-effect"
                        data-i18n="view_more"
                      >
                        VIEW MORE
                      </a>
                    </div>
                  </div>
                </div>
                <div className="part-3-content part-3-3">
                  <div className="part-3-content-inner">
                    <div className="number enter-effect">3/3</div>
                    <div className="info">
                      <div className="title-wrap">
                        <div
                          className="sub-title enter-effect"
                          data-i18n="treat3_sub"
                        >
                          TREATMENTS — SIGNATURE
                        </div>
                        <h3
                          className="main-title enter-effect"
                          data-i18n-html="treat3_title"
                        >
                          CLAIRE
                          <br />
                          SIGNATURE PROGRAMS
                        </h3>
                      </div>
                      <a
                        href="#"
                        className="main-link enter-effect"
                        data-i18n="view_more"
                      >
                        VIEW MORE
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* S5: PERSONAL SURVEY */}
            <div className="part-survey" id="survey">
              <div
                className="survey-label enter-effect"
                data-i18n="survey_label"
              >
                DA KÝ™ — STAGE 1
              </div>
              <h2
                className="survey-title enter-effect"
                data-i18n-html="survey_title"
              >
                BEGIN YOUR
                <br />
                <em>DA KÝ™</em>
              </h2>
              <p className="survey-desc enter-effect" data-i18n="survey_desc">
                Your skin has a story. Before any treatment, we want to hear it.
                Complete our complimentary personal skin survey — the first step
                of the Da Ký™ consultation process.
              </p>
              <a
                href="#"
                className="survey-cta enter-effect"
                data-i18n="survey_cta"
              >
                BEGIN YOUR JOURNEY
              </a>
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
              <div
                className="reservation-label enter-effect"
                data-i18n="res_label"
              >
                RESERVATION
              </div>
              <h2
                className="reservation-title enter-effect"
                data-i18n="res_title"
              >
                BEGIN YOUR VISIT
              </h2>
              <div className="reservation-grid">
                <div className="res-card enter-effect">
                  <div className="res-card-num">01</div>
                  <div className="res-card-title" data-i18n="res_choose_title">
                    CHOOSE YOUR SANCTUARY
                  </div>
                  <p className="res-card-desc" data-i18n="res_choose_desc">
                    Select the location most convenient for you. Both
                    sanctuaries offer the full CLAIRE experience.
                  </p>
                  <div className="res-branches">
                    <a href="#" className="res-branch">
                      <span className="res-branch-name">TÂN SƠN NHẤT</span>
                      <span className="res-branch-area" data-i18n="tsn_sub">
                        Gò Vấp District
                      </span>
                    </a>
                    <a href="#" className="res-branch">
                      <span className="res-branch-name">PHÚ MỸ HƯNG</span>
                      <span className="res-branch-area" data-i18n="pmh_sub">
                        District 7
                      </span>
                    </a>
                  </div>
                </div>
                <div className="res-card enter-effect res-card-featured">
                  <div className="res-card-num">02</div>
                  <div className="res-card-title" data-i18n="res_daky_title">
                    BEGIN DA KÝ™
                  </div>
                  <p className="res-card-desc" data-i18n="res_daky_desc">
                    Start with our complimentary personal skin survey. Your
                    answers shape the Da Ký™ consultation that follows.
                  </p>
                  <a href="#" className="res-cta" data-i18n="survey_cta">
                    BEGIN YOUR JOURNEY
                  </a>
                </div>
                <div className="res-card enter-effect">
                  <div className="res-card-num">03</div>
                  <div className="res-card-title" data-i18n="res_contact_title">
                    CONTACT
                  </div>
                  <p className="res-card-desc" data-i18n="res_contact_desc">
                    Prefer to speak with us directly? Reach out via your
                    preferred channel below.
                  </p>
                  <div className="res-contacts">
                    <a href="#" className="res-contact-item">
                      Zalo · 0901 234 567
                    </a>
                    <a href="#" className="res-contact-item">
                      Instagram · @claireclinic
                    </a>
                    <a href="#" className="res-contact-item">
                      WhatsApp
                    </a>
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
                <p>
                  <strong data-i18n="footer_address_label">Address</strong>{" "}
                  <span data-i18n="footer_tsn_addr">
                    Tân Sơn Nhất · Phú Mỹ Hưng
                  </span>
                </p>
                <p>
                  <strong data-i18n="footer_contact_label">Contact</strong>{" "}
                  <span data-i18n="footer_contact">0901 234 567</span>
                </p>
                <p>
                  <strong>Zalo · Instagram</strong> @claireclinic
                </p>
              </div>
            </div>
            <div>
              <nav className="footer-nav">
                <a href="#" data-i18n="nav_about">
                  ABOUT
                </a>
                <a href="#" data-i18n="nav_treatments">
                  TREATMENTS
                </a>
                <a href="#" data-i18n="nav_journal">
                  JOURNAL
                </a>
                <a href="#" data-i18n="nav_reservation">
                  RESERVATION
                </a>
              </nav>
              <div className="footer-social">
                <a href="#">IG</a>
                <a href="#">ZL</a>
                <a href="#">YT</a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            &copy; CLAIRE WELLNESS CLINIC — SKINMENTALISM
          </div>
        </footer>
      </div>
    </>
  );
}
