// 찜한 정책 페이지 JavaScript

const policyGrid = document.getElementById('policyGrid');
const policyCount = document.getElementById('policyCount');
const noResults = document.getElementById('noResults');

// 정책 데이터
let allPolicies = [];

// 페이지 로드 시 실행
document.addEventListener('DOMContentLoaded', () => {
    // data.js의 supportPrograms 사용
    allPolicies = typeof supportPrograms !== 'undefined' ? supportPrograms : [];

    console.log('[Favorites] Total policies loaded:', allPolicies.length);

    updateUtilityBar();
    loadFavoritesFromLocalStorage();
});

// 유틸리티 바 업데이트
function updateUtilityBar() {
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const utilityRight = document.getElementById('utilityRight');
    if (!utilityRight) return;

    if (isLoggedIn) {
        utilityRight.innerHTML = `
            <a href="favorites.html" class="utility-link">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>
                관심 지원금
            </a>
            <span class="utility-divider">|</span>
            <button class="utility-link" onclick="openModal('loginModal')">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                내 정보
            </button>
            <span class="utility-divider">|</span>
            <button class="utility-link" onclick="logout()">로그아웃</button>
        `;
    } else {
        utilityRight.innerHTML = `
            <button class="utility-link" onclick="openModal('loginModal')">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" y1="12" x2="3" y2="12"/></svg>
                로그인
            </button>
            <span class="utility-divider">|</span>
            <button class="utility-link" onclick="openModal('signupModal')">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="20" y1="8" x2="20" y2="14"/><line x1="23" y1="11" x2="17" y2="11"/></svg>
                회원가입
            </button>
        `;
    }
}

// 로그아웃
function logout() {
    localStorage.removeItem('user');
    localStorage.removeItem('isLoggedIn');
    alert('로그아웃되었습니다.');
    window.location.href = 'index.html';
}

// 로컬스토리지에서 찜한 정책 로드
function loadFavoritesFromLocalStorage() {
    // policies.html과 동일한 키 'favorites' 사용 (정책명 배열)
    const favoriteNames = JSON.parse(localStorage.getItem('favorites') || '[]');

    console.log('[Favorites] Favorite policy names:', favoriteNames);
    console.log('[Favorites] Count:', favoriteNames.length);

    if (favoriteNames.length === 0) {
        showNoFavorites();
    } else {
        // 정책명으로 정책 데이터 찾기 (name 또는 title 필드 확인)
        const favoritePolicies = allPolicies.filter(policy => {
            const policyName = policy.name || policy.title;
            return favoriteNames.includes(policyName);
        });

        console.log('[Favorites] Found policies:', favoritePolicies.length);

        displayFavorites(favoritePolicies);
    }
}

// 찜한 정책이 없을 때
function showNoFavorites() {
    policyGrid.style.display = 'none';
    noResults.style.display = 'flex';
    policyCount.textContent = '총 0건';
}

// 찜한 정책 표시
function displayFavorites(favorites) {
    policyGrid.innerHTML = '';
    policyGrid.style.display = 'grid';
    noResults.style.display = 'none';

    policyCount.textContent = `총 ${favorites.length}건`;

    favorites.forEach(policy => {
        const card = createFavoriteCard(policy);
        policyGrid.appendChild(card);
    });
}

// 찜한 정책 카드 생성
function createFavoriteCard(policy) {
    const card = document.createElement('div');
    card.className = 'policy-card';

    const policyName = policy.name || policy.title || '정책명 없음';
    const description = policy.description || '정책 설명이 없습니다.';
    const category = policy.subcategory || policy.category || '기타';
    const region = policy.region || '전국';
    const target = policy.target || policy.eligibility || '-';

    // 정책 상세 페이지 링크
    const detailLink = `policy-detail.html?id=${encodeURIComponent(policyName)}`;

    card.innerHTML = `
        <div class="policy-card-inner">
            <div class="policy-header-row">
                <div class="policy-tags">
                    <span class="policy-tag">${category}</span>
                    <span class="policy-region-tag">${region}</span>
                </div>
                <button class="favorite-btn active" data-policy-name="${policyName.replace(/"/g, '&quot;')}" title="찜 해제">
                    <svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.5">
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                    </svg>
                </button>
            </div>
            <h3 class="policy-title">${policyName}</h3>
            <p class="policy-description">${description.substring(0, 120)}${description.length > 120 ? '...' : ''}</p>
            <div class="policy-target">${target.substring(0, 60)}${target.length > 60 ? '...' : ''}</div>
        </div>
        <div class="policy-footer">
            <a href="${detailLink}" class="policy-view-btn">자세히 보기</a>
        </div>
    `;

    // 찜 버튼 이벤트 추가
    const favoriteBtn = card.querySelector('.favorite-btn');
    favoriteBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        removeFavorite(policyName);
    });

    // 카드 클릭 시 상세 페이지로 이동
    card.addEventListener('click', (e) => {
        if (!e.target.closest('.favorite-btn') && !e.target.closest('.policy-view-btn')) {
            window.location.href = detailLink;
        }
    });
    card.style.cursor = 'pointer';

    return card;
}

// 찜 삭제
function removeFavorite(policyName) {
    if (!confirm('찜 목록에서 삭제하시겠습니까?')) {
        return;
    }

    // localStorage에서 찜한 정책명 목록 가져오기
    let favoriteNames = JSON.parse(localStorage.getItem('favorites') || '[]');

    // 해당 정책명 삭제
    favoriteNames = favoriteNames.filter(name => name !== policyName);

    // localStorage에 저장
    localStorage.setItem('favorites', JSON.stringify(favoriteNames));

    console.log('[Favorites] Removed:', policyName);
    console.log('[Favorites] Remaining:', favoriteNames);

    // 페이지 새로고침
    loadFavoritesFromLocalStorage();

    showToast('찜 목록에서 삭제되었습니다');
}

// 전체 삭제
function clearAllFavorites() {
    if (!confirm('모든 찜한 정책을 삭제하시겠습니까?\n이 작업은 되돌릴 수 없습니다.')) {
        return;
    }

    // localStorage 비우기
    localStorage.setItem('favorites', JSON.stringify([]));

    console.log('[Favorites] All favorites cleared');

    // 페이지 새로고침
    loadFavoritesFromLocalStorage();

    showToast('모든 찜한 정책이 삭제되었습니다');
}

// 토스트 메시지
function showToast(message) {
    const existingToast = document.querySelector('.toast-message');
    if (existingToast) existingToast.remove();

    const toast = document.createElement('div');
    toast.className = 'toast-message';
    toast.textContent = message;
    toast.style.cssText = `
        position: fixed;
        bottom: 100px;
        left: 50%;
        transform: translateX(-50%) translateY(20px);
        background: rgba(17, 24, 39, 0.9);
        color: white;
        padding: 0.875rem 1.5rem;
        border-radius: 12px;
        font-size: 0.9375rem;
        font-weight: 500;
        z-index: 9999;
        opacity: 0;
        transition: all 0.3s ease;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    `;
    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '1';
        toast.style.transform = 'translateX(-50%) translateY(0)';
    }, 10);
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(-50%) translateY(20px)';
        setTimeout(() => toast.remove(), 300);
    }, 2000);
}
