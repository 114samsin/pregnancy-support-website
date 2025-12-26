// 맞춤 정책 추천 JavaScript

// 설문 데이터
const surveyQuestions = [
    {
        id: 1,
        title: '현재 어떤 상황이신가요?',
        description: '해당되는 항목을 선택해주세요',
        type: 'single',
        options: [
            {
                value: 'planning',
                icon: '💑',
                title: '임신 준비 중',
                description: '아이를 계획하고 있어요'
            },
            {
                value: 'infertility',
                icon: '💊',
                title: '난임 치료 중',
                description: '난임 시술을 받고 있어요'
            },
            {
                value: 'pregnant',
                icon: '🤰',
                title: '임신 중',
                description: '현재 임신 상태예요'
            },
            {
                value: 'postpartum',
                icon: '👶',
                title: '출산 후',
                description: '아이를 출산했어요'
            },
            {
                value: 'raising',
                icon: '👨‍👩‍👧',
                title: '양육 중',
                description: '아이를 키우고 있어요'
            }
        ]
    },
    {
        id: 2,
        title: '결혼 상태는 어떻게 되시나요?',
        description: '현재 혼인 상태를 선택해주세요',
        type: 'single',
        options: [
            {
                value: 'married',
                icon: '💒',
                title: '기혼',
                description: '법적으로 결혼한 상태예요'
            },
            {
                value: '예비부부',
                icon: '💍',
                title: '예비부부',
                description: '결혼 예정이에요'
            },
            {
                value: 'single',
                icon: '🙋',
                title: '미혼',
                description: '결혼하지 않은 상태예요'
            }
        ]
    },
    {
        id: 3,
        title: '자녀가 있으신가요?',
        description: '자녀 수를 선택해주세요',
        type: 'single',
        options: [
            {
                value: '0',
                icon: '0️⃣',
                title: '자녀 없음',
                description: '아직 자녀가 없어요'
            },
            {
                value: '1',
                icon: '1️⃣',
                title: '1명',
                description: '자녀가 1명이에요'
            },
            {
                value: '2',
                icon: '2️⃣',
                title: '2명',
                description: '자녀가 2명이에요'
            },
            {
                value: '3+',
                icon: '3️⃣',
                title: '3명 이상',
                description: '자녀가 3명 이상이에요'
            }
        ]
    },
    {
        id: 4,
        title: '거주 지역은 어디인가요?',
        description: '지역별로 다른 지원 정책이 있어요',
        type: 'single',
        options: [
            {
                value: 'seoul',
                icon: '🏢',
                title: '서울',
                description: '서울특별시'
            },
            {
                value: 'gyeonggi',
                icon: '🏘️',
                title: '경기',
                description: '경기도'
            },
            {
                value: 'incheon',
                icon: '⚓',
                title: '인천',
                description: '인천광역시'
            },
            {
                value: 'other',
                icon: '🗺️',
                title: '기타 지역',
                description: '그 외 지역'
            }
        ]
    },
    {
        id: 5,
        title: '관심있는 지원 분야는 무엇인가요?',
        description: '여러 개를 선택할 수 있어요',
        type: 'multiple',
        options: [
            {
                value: 'medical',
                icon: '🏥',
                title: '의료 지원',
                description: '검진, 치료비 등'
            },
            {
                value: 'financial',
                icon: '💰',
                title: '경제적 지원',
                description: '수당, 바우처 등'
            },
            {
                value: 'childcare',
                icon: '🍼',
                title: '육아 지원',
                description: '어린이집, 육아휴직 등'
            },
            {
                value: 'housing',
                icon: '🏠',
                title: '주거 지원',
                description: '주택, 전세자금 등'
            },
            {
                value: 'education',
                icon: '📚',
                title: '교육 지원',
                description: '학비, 교육 프로그램 등'
            }
        ]
    }
];

// 사용자 답변 저장
let userAnswers = {};
let currentQuestion = 0;

// 페이지 로드 시 초기화
document.addEventListener('DOMContentLoaded', () => {
    const updateDate = document.getElementById('updateDate');
    if (updateDate) {
        updateDate.textContent = new Date().toLocaleDateString('ko-KR');
    }

    // 정책 데이터 확인
    console.log('페이지 로드 완료');
    console.log('supportPrograms 존재 여부:', typeof supportPrograms !== 'undefined');
    console.log('정책 데이터 개수:', typeof supportPrograms !== 'undefined' ? supportPrograms.length : 0);
});

// 설문 시작
function startSurvey() {
    document.getElementById('startScreen').classList.remove('active');
    document.getElementById('surveyScreen').classList.add('active');

    currentQuestion = 0;
    userAnswers = {};

    showQuestion(currentQuestion);
}

// 질문 표시
function showQuestion(index) {
    const question = surveyQuestions[index];

    // 진행바 업데이트
    const progress = ((index + 1) / surveyQuestions.length) * 100;
    document.getElementById('progressBar').style.width = progress + '%';
    document.getElementById('currentStep').textContent = index + 1;
    document.getElementById('totalSteps').textContent = surveyQuestions.length;

    // 질문 내용 업데이트
    document.getElementById('questionNumber').textContent = `Q${index + 1}`;
    document.getElementById('questionTitle').textContent = question.title;
    document.getElementById('questionDescription').textContent = question.description;

    // 답변 옵션 생성
    const optionsContainer = document.getElementById('answerOptions');
    optionsContainer.innerHTML = question.options.map(option => `
        <div class="answer-option ${isSelected(question.id, option.value) ? 'selected' : ''}"
             onclick="selectOption(${question.id}, '${option.value}', '${question.type}')">
            <div class="option-icon">${option.icon}</div>
            <div class="option-content">
                <div class="option-title">${option.title}</div>
                <div class="option-description">${option.description}</div>
            </div>
            <div class="option-check"></div>
        </div>
    `).join('');

    // 네비게이션 버튼 업데이트
    updateNavButtons();
}

// 옵션 선택 확인
function isSelected(questionId, value) {
    if (!userAnswers[questionId]) return false;
    if (Array.isArray(userAnswers[questionId])) {
        return userAnswers[questionId].includes(value);
    }
    return userAnswers[questionId] === value;
}

// 옵션 선택
function selectOption(questionId, value, type) {
    if (type === 'single') {
        // 단일 선택
        userAnswers[questionId] = value;

        // UI 업데이트
        document.querySelectorAll('.answer-option').forEach(opt => {
            opt.classList.remove('selected');
        });
        event.currentTarget.classList.add('selected');
    } else {
        // 다중 선택
        if (!userAnswers[questionId]) {
            userAnswers[questionId] = [];
        }

        const index = userAnswers[questionId].indexOf(value);
        if (index > -1) {
            userAnswers[questionId].splice(index, 1);
            event.currentTarget.classList.remove('selected');
        } else {
            userAnswers[questionId].push(value);
            event.currentTarget.classList.add('selected');
        }
    }

    updateNavButtons();
}

// 네비게이션 버튼 업데이트
function updateNavButtons() {
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');

    // 이전 버튼
    prevBtn.style.display = currentQuestion > 0 ? 'block' : 'none';

    // 다음 버튼
    const currentQuestionData = surveyQuestions[currentQuestion];
    const hasAnswer = userAnswers[currentQuestionData.id] &&
                     (Array.isArray(userAnswers[currentQuestionData.id])
                         ? userAnswers[currentQuestionData.id].length > 0
                         : true);

    nextBtn.disabled = !hasAnswer;

    // 마지막 질문이면 버튼 텍스트 변경
    if (currentQuestion === surveyQuestions.length - 1) {
        nextBtn.textContent = '결과 보기 ✨';
    } else {
        nextBtn.textContent = '다음 →';
    }
}

// 이전 질문
function prevQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        showQuestion(currentQuestion);
    }
}

// 다음 질문
function nextQuestion() {
    if (currentQuestion < surveyQuestions.length - 1) {
        currentQuestion++;
        showQuestion(currentQuestion);
    } else {
        // 마지막 질문이면 결과 표시
        showResult();
    }
}

// 결과 표시
function showResult() {
    document.getElementById('surveyScreen').classList.remove('active');
    document.getElementById('resultScreen').classList.add('active');

    // 사용자 프로필 요약 생성
    generateProfileSummary();

    // 추천 정책 생성
    generateRecommendedPolicies();
}

// 사용자 프로필 요약 생성
function generateProfileSummary() {
    const summaryContainer = document.getElementById('userProfileSummary');

    const tags = [];

    // 상황
    const situation = surveyQuestions[0].options.find(opt => opt.value === userAnswers[1]);
    if (situation) tags.push(situation.title);

    // 결혼 상태
    const marriage = surveyQuestions[1].options.find(opt => opt.value === userAnswers[2]);
    if (marriage) tags.push(marriage.title);

    // 자녀 수
    const children = surveyQuestions[2].options.find(opt => opt.value === userAnswers[3]);
    if (children) tags.push(children.title);

    // 지역
    const region = surveyQuestions[3].options.find(opt => opt.value === userAnswers[4]);
    if (region) tags.push(region.title);

    summaryContainer.innerHTML = `
        <div class="profile-title">회원님의 선택</div>
        <div class="profile-tags">
            ${tags.map(tag => `<div class="profile-tag">${tag}</div>`).join('')}
        </div>
    `;
}

// 추천 정책 생성
function generateRecommendedPolicies() {
    // data.js에서 정책 데이터 가져오기
    const allPolicies = typeof supportPrograms !== 'undefined' ? supportPrograms : [];

    console.log('전체 정책 수:', allPolicies.length);
    console.log('사용자 답변:', userAnswers);

    // 상황에 따른 카테고리 매핑
    const situationToCategory = {
        'planning': '난임',
        'infertility': '난임',
        'pregnant': '임신',
        'postpartum': '출산',
        'raising': '육아'
    };

    const situation = userAnswers[1];
    const targetCategory = situationToCategory[situation] || '난임';

    // 사용자 답변에 따라 정책 필터링 및 점수 계산
    const scoredPolicies = allPolicies.map(policy => {
        let score = 0;
        const category = policy.category || '';
        const serviceName = (policy.title || policy.서비스명 || '').toLowerCase();
        const target = (policy.eligibility || policy.지원대상 || '').toLowerCase();
        const content = (policy.supportDetails || policy.지원내용 || '').toLowerCase();
        const description = (policy.description || '').toLowerCase();
        const allText = serviceName + ' ' + target + ' ' + content + ' ' + description;

        // ★ 1. 카테고리 정확 매칭 (가장 중요 - 50점)
        if (category === targetCategory) {
            score += 50;
        }

        // ★ 2. 상황별 키워드 매칭 (30점)
        if (situation === 'planning' || situation === 'infertility') {
            if (allText.includes('난임') || allText.includes('불임') ||
                allText.includes('시험관') || allText.includes('체외수정') ||
                allText.includes('인공수정')) {
                score += 30;
            }
        }
        if (situation === 'pregnant') {
            if (allText.includes('임신') || allText.includes('임산부') ||
                allText.includes('산모') || allText.includes('산전') ||
                allText.includes('태아') || allText.includes('고위험')) {
                score += 30;
            }
        }
        if (situation === 'postpartum') {
            if (allText.includes('출산') || allText.includes('신생아') ||
                allText.includes('산후') || allText.includes('분만') ||
                allText.includes('첫만남')) {
                score += 30;
            }
        }
        if (situation === 'raising') {
            if (allText.includes('육아') || allText.includes('영유아') ||
                allText.includes('보육') || allText.includes('어린이집') ||
                allText.includes('아이돌봄') || allText.includes('양육')) {
                score += 30;
            }
        }

        // 3. 결혼 상태에 따른 점수 (10점)
        const marriage = userAnswers[2];
        if (marriage === '예비부부' && (allText.includes('신혼') || allText.includes('예비'))) score += 10;
        if (marriage === 'single' && (allText.includes('미혼모') || allText.includes('미혼부') || allText.includes('한부모'))) score += 15;

        // 4. 자녀 수에 따른 점수 (10점)
        const children = userAnswers[3];
        if (children === '0') {
            if (allText.includes('첫째') || allText.includes('첫 자녀') || allText.includes('출생')) score += 10;
        } else if (children === '1') {
            if (allText.includes('둘째') || allText.includes('다자녀')) score += 10;
        } else if (children === '2' || children === '3+') {
            if (allText.includes('셋째') || allText.includes('다자녀') || allText.includes('세 자녀')) score += 15;
        }

        // 5. 지역에 따른 점수 (10점)
        const region = userAnswers[4];
        const location = (policy.region || '').toLowerCase();
        if (region === 'seoul' && location.includes('서울')) score += 10;
        else if (region === 'gyeonggi' && location.includes('경기')) score += 10;
        else if (region === 'incheon' && location.includes('인천')) score += 10;
        else if (location === '전국') score += 5;

        // 6. 관심 분야에 따른 점수 (각 10점)
        const interests = userAnswers[5] || [];
        if (interests.includes('medical') && (allText.includes('의료') || allText.includes('검진') || allText.includes('치료'))) score += 10;
        if (interests.includes('financial') && (allText.includes('수당') || allText.includes('바우처') || allText.includes('지원금'))) score += 10;
        if (interests.includes('childcare') && (allText.includes('보육') || allText.includes('어린이집') || allText.includes('돌봄'))) score += 10;
        if (interests.includes('housing') && (allText.includes('주택') || allText.includes('주거') || allText.includes('전세'))) score += 10;
        if (interests.includes('education') && (allText.includes('교육') || allText.includes('학습') || allText.includes('학비'))) score += 10;

        // 점수를 100점 만점으로 정규화 (최대 150점 기준)
        const normalizedScore = Math.min(Math.round((score / 150) * 100), 100);

        return { ...policy, score, match: normalizedScore };
    });

    // ★ 점수 40점 이상 + 카테고리 매칭 또는 키워드 매칭된 정책만 필터링
    const recommendedPolicies = scoredPolicies
        .filter(p => p.score >= 40)
        .sort((a, b) => b.score - a.score)
        .slice(0, 10);

    console.log('추천된 정책 수:', recommendedPolicies.length);
    console.log('추천 정책:', recommendedPolicies.map(p => ({ name: p.서비스명, score: p.score, match: p.match })));

    // 결과 카운트 업데이트
    document.getElementById('resultCount').textContent = recommendedPolicies.length;

    // 정책 카드 생성
    const policiesContainer = document.getElementById('resultPolicies');

    if (recommendedPolicies.length === 0) {
        policiesContainer.innerHTML = `
            <div style="text-align: center; padding: 3rem; color: var(--text-secondary);">
                <p style="font-size: 1.125rem; margin-bottom: 1rem;">매칭되는 정책을 찾지 못했습니다.</p>
                <p>전체 정책 페이지에서 더 많은 정책을 확인해보세요.</p>
            </div>
        `;
        return;
    }

    policiesContainer.innerHTML = recommendedPolicies.map(policy => {
        const matchPercent = policy.match;
        const policyTitle = policy.title || policy.서비스명 || '정책명 없음';
        const categoryIcon = getCategoryIcon(policyTitle);

        return `
            <div class="result-policy-card" onclick="openPolicyDetail('${policy.id}')">
                <div class="policy-card-header">
                    <div class="policy-badge">${categoryIcon} ${getCategory(policyTitle)}</div>
                    <div class="policy-match">${matchPercent}% 일치</div>
                </div>
                <h4 class="policy-card-title">${policyTitle}</h4>
                <p class="policy-card-description">${policy.description || policy.서비스목적 || policy.supportDetails || policy.지원내용 || '정책 내용을 확인해보세요'}</p>
                <div class="policy-card-info">
                    <div class="policy-info-item">
                        <span>📍</span>
                        <span>${policy.organization || policy.department || policy.소관기관명 || '정부'}</span>
                    </div>
                    ${(policy.eligibility || policy.지원대상) ? `
                        <div class="policy-info-item">
                            <span>👥</span>
                            <span>${(policy.eligibility || policy.지원대상).substring(0, 20)}${(policy.eligibility || policy.지원대상).length > 20 ? '...' : ''}</span>
                        </div>
                    ` : ''}
                </div>
            </div>
        `;
    }).join('');
}

// 카테고리 아이콘 가져오기
function getCategoryIcon(serviceName) {
    if (serviceName.includes('난임')) return '💊';
    if (serviceName.includes('임신')) return '🤰';
    if (serviceName.includes('출산')) return '👶';
    if (serviceName.includes('양육') || serviceName.includes('육아')) return '🍼';
    if (serviceName.includes('의료') || serviceName.includes('검진')) return '🏥';
    if (serviceName.includes('수당') || serviceName.includes('바우처')) return '💰';
    if (serviceName.includes('주택')) return '🏠';
    if (serviceName.includes('교육')) return '📚';
    return '📋';
}

// 카테고리 이름 가져오기
function getCategory(serviceName) {
    if (serviceName.includes('난임')) return '난임 지원';
    if (serviceName.includes('임신')) return '임신 지원';
    if (serviceName.includes('출산')) return '출산 지원';
    if (serviceName.includes('양육') || serviceName.includes('육아')) return '육아 지원';
    if (serviceName.includes('의료') || serviceName.includes('검진')) return '의료 지원';
    if (serviceName.includes('수당') || serviceName.includes('바우처')) return '경제 지원';
    if (serviceName.includes('주택')) return '주거 지원';
    if (serviceName.includes('교육')) return '교육 지원';
    return '정부 정책';
}

// 정책 상세보기
function openPolicyDetail(policyId) {
    window.location.href = `policies.html?id=${policyId}`;
}

// 다시 추천받기
function restartSurvey() {
    userAnswers = {};
    currentQuestion = 0;

    document.getElementById('resultScreen').classList.remove('active');
    document.getElementById('startScreen').classList.add('active');
}

// 전체 정책 보기
function goToPolicies() {
    window.location.href = 'policies.html';
}
