// 쿠키 설정 함수
function setCookie(name, value, days) {
    const expires = new Date();
    expires.setTime(expires.getTime() + days * 24 * 60 * 60 * 1000);
    document.cookie = `${name}=${value};expires=${expires.toUTCString()};path=/`;
}

// 쿠키 가져오기 함수
function getCookie(name) {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop().split(";").shift();
    return null;
}

// 언어 설정 초기화 및 이벤트 리스너
document.addEventListener("DOMContentLoaded", function () {
    const langButtons = document.querySelectorAll(".langs .lang");
    const currentLang = getCookie("site_language") || "ko"; // 기본값은 한국어

    // 초기 언어 상태 설정
    setActiveLanguage(currentLang);

    // 언어 버튼 클릭 이벤트
    langButtons.forEach((button) => {
        button.addEventListener("click", function (e) {
            e.preventDefault();
            const lang = this.getAttribute("data-lang");

            if (!this.classList.contains("active")) {
                setActiveLanguage(lang);
                setCookie("site_language", lang, 30); // 30일간 쿠키 유지

                // 페이지 리로드 시 언어 파라미터 추가
                const currentUrl = new URL(window.location.href);
                currentUrl.searchParams.set("lang", lang);
                window.location.href = currentUrl.toString();
            }
        });
    });
});

// active 클래스 설정 함수
function setActiveLanguage(lang) {
    document.querySelectorAll(".langs .lang").forEach((btn) => {
        btn.classList.remove("active");
        if (btn.getAttribute("data-lang") === lang) {
            btn.classList.add("active");
        }
    });
}
