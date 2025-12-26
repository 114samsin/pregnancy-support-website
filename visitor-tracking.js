// 삼신할매 웹사이트 방문자 추적 스크립트
// 모든 주요 페이지에서 로드되어 방문자 수를 추적합니다

(function() {
    'use strict';

    // 방문자 수 증가 함수
    function trackPageVisit() {
        try {
            const today = new Date().toLocaleDateString();
            const todayKey = `visitors_${today}`;

            // 세션 체크 - 같은 세션에서는 한 번만 카운트
            const sessionKey = 'visitor_session';
            const currentSession = sessionStorage.getItem(sessionKey);
            const now = Date.now();

            // 세션이 없거나 30분 이상 지났으면 새로운 방문으로 간주
            if (!currentSession || (now - parseInt(currentSession)) > 1800000) {
                // 오늘 방문자 수 증가
                const todayVisitors = parseInt(localStorage.getItem(todayKey) || '0');
                localStorage.setItem(todayKey, todayVisitors + 1);

                // 총 방문자 수 증가
                const totalVisitors = parseInt(localStorage.getItem('totalVisitors') || '0');
                localStorage.setItem('totalVisitors', totalVisitors + 1);

                // 세션 타임스탬프 저장
                sessionStorage.setItem(sessionKey, now.toString());

                console.log('[Visitor Tracking] 방문 기록:', {
                    today: todayVisitors + 1,
                    total: totalVisitors + 1,
                    date: today
                });
            } else {
                console.log('[Visitor Tracking] 같은 세션 내 재방문 - 카운트 생략');
            }
        } catch (error) {
            console.error('[Visitor Tracking] 오류:', error);
        }
    }

    // 페이지 로드 시 자동 실행
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', trackPageVisit);
    } else {
        trackPageVisit();
    }
})();
