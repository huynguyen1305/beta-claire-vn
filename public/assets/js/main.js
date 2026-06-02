jQuery(function ($) {
    const languageBtn = document.getElementById("language");
    const languageWrap = document.querySelector(".language-wrap");
    const languageWrapFixed = document.getElementById("language-wrap");

    // 언어 버튼 클릭 시 동작
    if (languageBtn && languageWrapFixed) {
        languageBtn.addEventListener("click", function (e) {
            e.preventDefault();

            // 언어 선택 메뉴의 위치 동기화
            const btnRect = languageBtn.getBoundingClientRect();
            languageWrapFixed.style.top = btnRect.bottom + 14 + "px";
            languageWrapFixed.style.left = btnRect.left - 20 + "px";

            // 언어 선택 메뉴 표시/숨김 토글
            languageWrapFixed.classList.toggle("active");
        });

        // 문서 클릭 시 언어 메뉴 닫기
        document.addEventListener("click", function (e) {
            if (!languageBtn.contains(e.target) && !languageWrapFixed.contains(e.target)) {
                languageWrapFixed.classList.remove("active");
            }
        });

        // 언어 선택 메뉴 스크롤 시 닫기
        window.addEventListener("scroll", function () {
            if (languageWrapFixed.classList.contains("active")) {
                languageWrapFixed.classList.remove("active");
            }
        });
    }

    // 사이드바 기능
    $(".show-sidebar").on("click", function (e) {
        e.preventDefault();
        $("body").addClass("show-sidebar");
    });

    $(".close-sidebar").on("click", function (e) {
        e.preventDefault();
        $("body").removeClass("show-sidebar");
    });

    $(document).on("click", function (e) {
        if ($("body").hasClass("show-sidebar")) {
            if (!$(e.target).closest("#sidebar").length && !$(e.target).hasClass("show-sidebar")) {
                $("body").removeClass("show-sidebar");
            }
        }
    });

    // # 링크 클릭시 헤더 높이만큼 offset 적용하여 스크롤
    // 해시태그 스크롤 함수
    function scrollToHash(hash) {
        const target = $("[name='" + hash.substring(1) + "']");
        if (target.length) {
            // 모든 메뉴에서 active 클래스 제거
            $(".page-header .menus a").removeClass("active");

            // 클릭한 메뉴에 active 클래스 추가
            $(`.page-header .menus a[href='${hash}']`).addClass("active");

            $("html, body").animate(
                {
                    scrollTop: target.offset().top,
                },
                500
            );
        }
    }

    // 스크롤 위치에 따라 active 메뉴 업데이트
    function updateActiveMenu() {
        const scrollPosition = $(window).scrollTop();
        const lastScrollPosition = window.lastScrollPosition || 0;
        const isScrollingUp = scrollPosition < lastScrollPosition;

        // 현재 스크롤 위치 저장
        window.lastScrollPosition = scrollPosition;

        // 현재 활성화된 메뉴 확인
        const currentActive = $(".page-header .menus a.active");

        let closestSection = null;
        let minDistance = Infinity;

        // 각 섹션을 순회하며 현재 스크롤 위치와 가장 가까운 섹션 찾기
        $("a[name]").each(function () {
            const target = $(this);
            const targetTop = target.offset().top;
            const targetBottom = targetTop + target.height();
            const targetMiddle = targetTop + target.height() / 2;

            const distance = Math.abs(scrollPosition - targetMiddle);

            if (distance < minDistance) {
                minDistance = distance;
                closestSection = target;
            }
        });

        // 가장 가까운 섹션의 메뉴 활성화
        if (closestSection) {
            const sectionId = closestSection.attr("name");
            const targetMenu = $(`.page-header .menus a[href='#${sectionId}']`);

            // 타겟 메뉴가 존재하는 경우에만 활성화 상태 변경
            if (targetMenu.length > 0) {
                $(".page-header .menus a").removeClass("active");
                targetMenu.addClass("active");
            } else {
                // 타겟 메뉴가 없는 경우
                if (isScrollingUp && currentActive.length > 0) {
                    // 위로 스크롤 중이면 이전 메뉴 활성화 유지
                    // 아무 작업도 하지 않음 (현재 active 상태 유지)
                } else {
                    // 아래로 스크롤 중이면 기존 active 유지
                    console.log("타겟 메뉴가 없습니다.", sectionId);
                }
            }
        }

        // 스티키 헤더 처리
        const $stickyHeader = $(".page-header.is-sticky");
    }

    // 스크롤 이벤트에 updateActiveMenu 함수 추가
    $(window).on("scroll", updateActiveMenu);

    // 링크 클릭시 스크롤
    $(".page-header .menus a[href^='#']").on("click", function (e) {
        e.preventDefault();
        scrollToHash(this.hash);
    });

    new Swiper(".swiper", {
        slidesPerView: 1,
        spaceBetween: 0,
        mousewheel: false,
        // loop: true,
        speed: 600,
        preloadImages: false,
        lazy: {
            loadPrevNext: true, // 이전, 다음 이미지는 미리 로딩
        },
        navigation: {
            prevEl: ".swiper-button-prev",
            nextEl: ".swiper-button-next",
        },
        pagination: {
            el: ".swiper-pagination",
            type: "fraction",
            clickable: true,
        },
    });

    // 스크롤 관련 기능
    $(window).on("scroll", function () {
        if ($(window).scrollTop() > 100) {
            $("body").addClass("on-scroll");
        } else {
            $("body").removeClass("on-scroll");
        }

        // 스크롤 위치에 따라 클래스 추가
        // if ($(window).scrollTop() <= 0) {
        //     $("body").addClass("scroll-top").removeClass("scroll-bottom");
        // } else if ($(window).scrollTop() + $(window).height() >= $(document).height()) {
        //     $("body").addClass("scroll-bottom").removeClass("scroll-top");
        // } else {
        //     $("body").removeClass("scroll-top").removeClass("scroll-bottom");
        // }
    });

    // 스크롤바 너비 계산 및 적용
    function getScrollbarWidth() {
        const outer = document.createElement("div");
        outer.style.visibility = "hidden";
        outer.style.overflow = "scroll";
        document.body.appendChild(outer);

        const inner = document.createElement("div");
        outer.appendChild(inner);

        const scrollbarWidth = outer.offsetWidth - inner.offsetWidth;

        outer.parentNode.removeChild(outer);

        return scrollbarWidth;
    }

    function setScrollbarWidth() {
        const width = getScrollbarWidth();
        document.documentElement.style.setProperty("--scrollbar-width", `${width}px`);
    }

    setScrollbarWidth();
    $(window).on("resize", setScrollbarWidth);

    let lastScrollTop = 0;
    $(window).bind("scroll", function () {
        let scrollTop = $(this).scrollTop();
        let headerHeight = $("header").outerHeight();

        if (scrollTop > headerHeight) {
            if (scrollTop > lastScrollTop) {
                $("body").addClass("scroll-down").removeClass("scroll-up");
            } else {
                $("body").addClass("scroll-up").removeClass("scroll-down");
            }
        } else {
            // $("body").removeClass("scroll-down").removeClass("scroll-up");
        }

        lastScrollTop = scrollTop;
    });

    function setVh() {
        let vh = window.innerHeight;
        document.documentElement.style.setProperty("--vh", `${vh}px`);
    }

    setVh();
    $(window).on("resize", setVh);

    $(".goto-top").on("click", function () {
        $("html, body").animate({ scrollTop: 0 }, 600);
    });
});
