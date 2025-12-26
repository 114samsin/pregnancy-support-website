// 커뮤니티 JavaScript - PC 웹 플랫폼 버전
// arooo Circle > Popular 스타일 (리스트형, 페이지네이션, 사이드바)

// 샘플 게시글 데이터 (content 필드 추가)
const defaultPosts = [
    { id: 1, category: '임신', title: '임신 초기 증상 궁금해요', preview: '임신 5주차인데 입덧이 너무 심해요. 다들 어떻게 극복하셨나요?', content: '임신 5주차인데 입덧이 너무 심해요. 다들 어떻게 극복하셨나요?\n\n아침에 일어나면 속이 너무 메스껍고, 음식 냄새만 맡아도 구역질이 나요. 특히 밥 냄새가 제일 힘들어요.\n\n입덧 극복하신 분들 경험담 공유해주시면 감사하겠습니다!', author: '예비맘', date: '2024-12-16', views: 145, likes: 34, comments: 12 },
    { id: 2, category: '출산', title: '자연분만 vs 제왕절개', preview: '출산 방법을 고민 중이에요. 경험담 공유해주세요!', content: '출산 방법을 고민 중이에요. 경험담 공유해주세요!\n\n첫 출산이라 자연분만과 제왕절개 중 어떤 것이 좋을지 고민이에요.\n\n각각의 장단점과 회복 기간 등 경험하신 분들 조언 부탁드립니다.', author: '곧엄마', date: '2024-12-15', views: 278, likes: 67, comments: 23 },
    { id: 3, category: '난임', title: '난임 시술 경험 공유해요', preview: '체외수정 3번째 시도 중입니다. 함께 힘내요!', content: '체외수정 3번째 시도 중입니다. 함께 힘내요!\n\n2년간 자연임신을 시도했지만 실패하고, 현재 체외수정 3번째 도전 중이에요.\n\n같은 상황이신 분들, 함께 힘내봐요. 좋은 소식 기다리고 있습니다!', author: '희망이', date: '2024-12-14', views: 156, likes: 89, comments: 18 },
    { id: 4, category: '임신', title: '태교 음악 추천해주세요', preview: '태교에 좋은 음악 있을까요? 클래식 말고도 추천해주세요!', content: '태교에 좋은 음악 있을까요? 클래식 말고도 추천해주세요!\n\n클래식은 좀 지루해서 다른 장르도 괜찮은지 궁금해요.\n\n태교에 효과 좋았던 음악이나 플레이리스트 추천 부탁드려요!', author: '음악맘', date: '2024-12-14', views: 92, likes: 28, comments: 15 },
    { id: 5, category: '출산', title: '출산 준비물 리스트 공유', preview: '병원 가방에 꼭 챙겨야 할 것들 정리해봤어요', content: '병원 가방에 꼭 챙겨야 할 것들 정리해봤어요.\n\n- 산모용: 수유브라, 산모패드, 세면도구\n- 아기용: 배냇저고리, 손싸개, 기저귀\n- 기타: 보험서류, 산모수첩\n\n혹시 더 챙겨야 할 것 있으면 알려주세요!', author: '준비맘', date: '2024-12-13', views: 234, likes: 56, comments: 31 },
    { id: 6, category: '일상', title: '임신 중 운동 어떻게 하시나요?', preview: '임신 5개월인데 운동 시작하려고 해요. 요가 괜찮을까요?', content: '임신 5개월인데 운동 시작하려고 해요. 요가 괜찮을까요?\n\n안정기에 접어들어서 가벼운 운동을 하고 싶은데, 임산부 요가가 좋다고 들었어요.\n\n다른 추천 운동이 있으시면 알려주세요!', author: '건강맘', date: '2024-12-13', views: 123, likes: 42, comments: 19 },
    { id: 7, category: '난임', title: '난임 검사 어디서 받으셨나요?', preview: '서울 쪽 난임 검사 잘하는 병원 추천 부탁드려요', content: '서울 쪽 난임 검사 잘하는 병원 추천 부탁드려요.\n\n결혼 1년차인데 아직 소식이 없어서 검사를 받아보려고 해요.\n\n친절하고 실력 좋은 병원 추천해주시면 감사하겠습니다.', author: '준비중', date: '2024-12-12', views: 167, likes: 38, comments: 22 },
    { id: 8, category: '임신', title: '임신 중 피부 관리 팁', preview: '임신선 예방법 궁금해요. 크림 추천 부탁드려요!', content: '임신선 예방법 궁금해요. 크림 추천 부탁드려요!\n\n배가 점점 나오면서 임신선이 생길까봐 걱정이에요.\n\n효과 좋은 크림이나 오일 추천해주세요!', author: '뷰티맘', date: '2024-12-12', views: 189, likes: 51, comments: 27 },
    { id: 9, category: '출산', title: '산후조리원 vs 집 조리', preview: '산후조리원 갈지 집에서 할지 고민이에요', content: '산후조리원 갈지 집에서 할지 고민이에요.\n\n산후조리원 비용이 부담되긴 하지만, 첫 출산이라 전문적인 도움이 필요할 것 같기도 해요.\n\n각각의 장단점 경험담 공유해주세요!', author: '고민맘', date: '2024-12-11', views: 312, likes: 78, comments: 45 },
    { id: 10, category: '일상', title: '육아 휴직 언제 신청하셨나요?', preview: '육아 휴직 타이밍 조언 부탁드려요', content: '육아 휴직 타이밍 조언 부탁드려요.\n\n출산 전에 미리 신청해야 하는지, 출산 후에 해도 되는지 헷갈려요.\n\n직장맘분들 경험 공유해주시면 감사하겠습니다!', author: '직장맘', date: '2024-12-11', views: 201, likes: 63, comments: 29 },
    { id: 11, category: '임신', title: '입덧 극복 방법 공유해요', preview: '입덧이 너무 심해서 일상생활이 힘들어요', content: '입덧이 너무 심해서 일상생활이 힘들어요.\n\n저는 신맛 나는 음식이 좀 도움이 됐어요. 레몬사탕이나 매실도 좋았습니다.\n\n다른 분들은 어떤 방법으로 극복하셨나요?', author: '힘든맘', date: '2024-12-10', views: 178, likes: 45, comments: 21 },
    { id: 12, category: '난임', title: '배란유도제 복용 경험담', preview: '클로미펜 복용 중이신 분들 있나요?', content: '클로미펜 복용 중이신 분들 있나요?\n\n부작용이 있다고 들었는데, 실제로 어떠셨는지 궁금해요.\n\n복용 경험담 공유해주시면 감사하겠습니다.', author: '치료중', date: '2024-12-10', views: 134, likes: 31, comments: 16 },
    { id: 13, category: '출산', title: '제왕절개 후 회복 기간', preview: '제왕절개 후 회복에 얼마나 걸리나요?', content: '제왕절개 후 회복에 얼마나 걸리나요?\n\n제왕절개를 앞두고 있는데 회복 기간이 궁금해요.\n\n일상생활 복귀까지 얼마나 걸렸는지 경험담 부탁드립니다.', author: '회복중', date: '2024-12-09', views: 223, likes: 54, comments: 33 },
    { id: 14, category: '일상', title: '임신 중 직장 생활 팁', preview: '임신하고 일하시는 분들 어떻게 지내시나요?', content: '임신하고 일하시는 분들 어떻게 지내시나요?\n\n출퇴근도 힘들고, 업무 집중도 잘 안되는 것 같아요.\n\n직장맘분들의 꿀팁이 있다면 공유해주세요!', author: '워킹맘', date: '2024-12-09', views: 156, likes: 42, comments: 18 },
    { id: 15, category: '임신', title: '성별 공개 시기 언제가 좋을까요?', preview: '성별 궁금한데 언제쯤 알 수 있나요?', content: '성별 궁금한데 언제쯤 알 수 있나요?\n\n빨리 알고 싶은데, 정확하게 알려면 몇 주차에 확인하는 게 좋을까요?\n\n경험담 공유해주세요!', author: '궁금맘', date: '2024-12-08', views: 198, likes: 38, comments: 25 }
];

// localStorage에서 가져오거나 기본값 사용
let posts = JSON.parse(localStorage.getItem('communityPosts')) || defaultPosts;

// content가 없는 기존 데이터 마이그레이션
posts = posts.map(post => {
    if (!post.content) {
        const defaultPost = defaultPosts.find(d => d.id === post.id);
        return { ...post, content: defaultPost?.content || post.preview || '' };
    }
    return post;
});
localStorage.setItem('communityPosts', JSON.stringify(posts));

// 페이지네이션 설정
let currentPage = 1;
const postsPerPage = 10;
let currentFilter = 'all';
let currentSort = 'latest';

// 페이지 로드 시 초기화
document.addEventListener('DOMContentLoaded', () => {
    const updateDate = document.getElementById('updateDate');
    if (updateDate) {
        updateDate.textContent = new Date().toLocaleDateString('ko-KR');
    }

    if (document.getElementById('postsList')) {
        initCommunityPage();
    }
});

// 커뮤니티 페이지 초기화
function initCommunityPage() {
    setupCategoryFilters();
    setupSortFilter();
    displayPosts();
    displaySidebar();
}

// 카테고리 필터 설정
function setupCategoryFilters() {
    const categoryFilters = document.querySelectorAll('.category-filter');
    categoryFilters.forEach(filter => {
        filter.addEventListener('click', () => {
            categoryFilters.forEach(f => f.classList.remove('active'));
            filter.classList.add('active');
            currentFilter = filter.dataset.category;
            currentPage = 1;
            displayPosts();
        });
    });
}

// 정렬 필터 설정
function setupSortFilter() {
    const sortSelect = document.getElementById('sortSelect');
    if (sortSelect) {
        sortSelect.addEventListener('change', (e) => {
            currentSort = e.target.value;
            displayPosts();
        });
    }
}

// 게시글 필터링 및 정렬
function getFilteredAndSortedPosts() {
    let filteredPosts = posts;

    // 카테고리 필터
    if (currentFilter !== 'all') {
        filteredPosts = filteredPosts.filter(post => post.category === currentFilter);
    }

    // 정렬
    if (currentSort === 'latest') {
        filteredPosts.sort((a, b) => new Date(b.date) - new Date(a.date));
    } else if (currentSort === 'popular') {
        filteredPosts.sort((a, b) => (b.likes + b.comments) - (a.likes + a.comments));
    }

    return filteredPosts;
}

// 게시글 표시 (리스트형)
function displayPosts() {
    const postsList = document.getElementById('postsList');
    const postsCount = document.getElementById('postsCount');
    const noPosts = document.getElementById('noPosts');

    const filteredPosts = getFilteredAndSortedPosts();
    const totalPosts = filteredPosts.length;

    // 게시글 개수 업데이트
    if (postsCount) {
        postsCount.textContent = `전체 게시글 ${totalPosts}개`;
    }

    // 빈 상태 처리
    if (totalPosts === 0) {
        if (postsList) postsList.innerHTML = '';
        if (noPosts) noPosts.style.display = 'block';
        return;
    } else {
        if (noPosts) noPosts.style.display = 'none';
    }

    // 페이지네이션 계산
    const totalPages = Math.ceil(totalPosts / postsPerPage);
    const startIndex = (currentPage - 1) * postsPerPage;
    const endIndex = startIndex + postsPerPage;
    const currentPosts = filteredPosts.slice(startIndex, endIndex);

    // 게시글 리스트 렌더링 (리스트형 - 카드 아님!)
    const postsHTML = currentPosts.map(post => `
        <div class="post-item" onclick="viewPost(${post.id})">
            <div class="post-header">
                <span class="post-category-badge">${getCategoryIcon(post.category)} ${post.category}</span>
            </div>
            <h3 class="post-title">${post.title}</h3>
            <p class="post-preview">${post.preview}</p>
            <div class="post-meta">
                <span class="post-author">${post.author}</span>
                <span>·</span>
                <span class="post-date">${post.date}</span>
                <div class="post-stats">
                    <span>👁 ${post.views}</span>
                    <span>❤️ ${post.likes}</span>
                    <span>💬 ${post.comments}</span>
                </div>
            </div>
        </div>
    `).join('');

    if (postsList) {
        postsList.innerHTML = postsHTML;
    }

    // 페이지네이션 렌더링
    displayPagination(totalPages);
}

// 카테고리 아이콘
function getCategoryIcon(category) {
    const icons = {
        '난임': '💊',
        '임신': '🤰',
        '출산': '👶',
        '일상': '☕'
    };
    return icons[category] || '📝';
}

// 페이지네이션 표시
function displayPagination(totalPages) {
    const paginationEl = document.getElementById('pagination');
    if (!paginationEl || totalPages <= 1) {
        if (paginationEl) paginationEl.innerHTML = '';
        return;
    }

    let paginationHTML = '';

    // 이전 버튼
    paginationHTML += `
        <button class="page-btn" onclick="goToPage(${currentPage - 1})" ${currentPage === 1 ? 'disabled' : ''}>
            ‹ 이전
        </button>
    `;

    // 페이지 번호 (최대 5개 표시)
    const maxPages = 5;
    let startPage = Math.max(1, currentPage - Math.floor(maxPages / 2));
    let endPage = Math.min(totalPages, startPage + maxPages - 1);

    if (endPage - startPage < maxPages - 1) {
        startPage = Math.max(1, endPage - maxPages + 1);
    }

    for (let i = startPage; i <= endPage; i++) {
        paginationHTML += `
            <button class="page-btn ${i === currentPage ? 'active' : ''}" onclick="goToPage(${i})">
                ${i}
            </button>
        `;
    }

    // 다음 버튼
    paginationHTML += `
        <button class="page-btn" onclick="goToPage(${currentPage + 1})" ${currentPage === totalPages ? 'disabled' : ''}>
            다음 ›
        </button>
    `;

    paginationEl.innerHTML = paginationHTML;
}

// 페이지 이동
function goToPage(page) {
    const totalPages = Math.ceil(getFilteredAndSortedPosts().length / postsPerPage);
    if (page < 1 || page > totalPages) return;
    currentPage = page;
    displayPosts();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// 게시글 상세 보기
function viewPost(postId) {
    window.location.href = `post-detail.html?id=${postId}`;
}

// posts 데이터를 전역으로 노출 (post-detail.html에서 사용)
window.posts = posts;

// 사이드바 표시
function displaySidebar() {
    displayPopularPosts();
    displayStagePosts();
}

// 인기 게시글 TOP 5
function displayPopularPosts() {
    const popularPostsEl = document.getElementById('popularPosts');
    if (!popularPostsEl) return;

    const popularPosts = [...posts]
        .sort((a, b) => (b.likes + b.comments) - (a.likes + a.comments))
        .slice(0, 5);

    const html = popularPosts.map((post, index) => `
        <div class="sidebar-post-item" onclick="viewPost(${post.id})">
            <span class="sidebar-post-rank">${index + 1}</span>
            <div>
                <h4 class="sidebar-post-title">${post.title}</h4>
                <p class="sidebar-post-meta">❤️ ${post.likes} · 💬 ${post.comments}</p>
            </div>
        </div>
    `).join('');

    popularPostsEl.innerHTML = html;
}

// 지금 이 단계에서 많이 보는 글
function displayStagePosts() {
    const stagePostsEl = document.getElementById('stagePosts');
    if (!stagePostsEl) return;

    const user = JSON.parse(localStorage.getItem('user') || 'null');
    const userStage = user?.status || '준비';

    // 단계 매핑
    const categoryMap = {
        '준비': '난임',
        '임신': '임신',
        '출산': '출산'
    };
    const targetCategory = categoryMap[userStage] || '임신';

    const stagePosts = posts
        .filter(post => post.category === targetCategory)
        .sort((a, b) => b.views - a.views)
        .slice(0, 5);

    if (stagePosts.length === 0) {
        stagePostsEl.innerHTML = '<p style="color: #6B7280; font-size: 0.875rem; padding: 1rem 0;">해당 단계의 게시글이 없습니다.</p>';
        return;
    }

    const html = stagePosts.map(post => `
        <div class="sidebar-post-item" onclick="viewPost(${post.id})">
            <div>
                <h4 class="sidebar-post-title">${post.title}</h4>
                <p class="sidebar-post-meta">👁 ${post.views} · ${post.date}</p>
            </div>
        </div>
    `).join('');

    stagePostsEl.innerHTML = html;
}

// 글쓰기 페이지로 이동
function goToWrite() {
    // 로그인 확인
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    if (!isLoggedIn) {
        alert('로그인이 필요합니다.');
        if (typeof openModal === 'function') {
            openModal('loginModal');
        }
        return;
    }

    // 글쓰기 페이지로 이동
    window.location.href = 'post-write.html';
}

// "ㅎㅇ" 제목의 게시글 삭제
function removeTestPosts() {
    posts = posts.filter(post => post.title !== 'ㅎㅇ' && post.title.trim() !== 'ㅎㅇ');
    localStorage.setItem('communityPosts', JSON.stringify(posts));
    if (document.getElementById('postsList')) {
        displayPosts();
        displaySidebar();
    }
}

// 페이지 로드 시 테스트 게시글 자동 삭제
if (typeof window !== 'undefined') {
    removeTestPosts();
}
