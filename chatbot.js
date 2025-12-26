// 챗봇 FAQ 데이터
const chatbotFAQ = {
    // 인사말 및 기본
    greetings: [
        { keywords: ['안녕', '하이', '헬로', '안녕하세요', '처음'],
          response: '안녕하세요! 삼신할매 AI 도우미입니다. 😊\n\n난임, 임신, 출산 관련 정보를 도와드릴게요.\n\n다음 중 궁금하신 내용을 선택해주세요:\n• 정책 찾기\n• 병원 찾기\n• 지원금 안내\n• 신청 방법' }
    ],

    // 정책 관련
    policies: [
        { keywords: ['정책', '지원', '혜택', '정책찾기', '어떤 정책'],
          response: '💝 주요 지원 정책은 다음과 같습니다:\n\n1. 난임 시술비 지원\n2. 임신·출산 진료비 지원\n3. 출산 축하금\n4. 부모급여\n5. 육아휴직 급여\n\n더 자세한 정보는 "정책찾기" 메뉴에서 확인하실 수 있습니다!' },

        { keywords: ['난임', '시술', '불임', '인공수정', '체외수정'],
          response: '💝 난임 시술비 지원 안내\n\n✅ 지원 대상:\n• 법적 혼인 상태의 부부\n• 의사 난임 진단을 받은 경우\n\n💰 지원 내용:\n• 체외수정: 최대 110만원\n• 인공수정: 최대 50만원\n\n📋 신청 방법:\n보건소 방문 또는 정부24에서 온라인 신청 가능합니다.' },

        { keywords: ['임신', '산모', '임산부', '진료비'],
          response: '🤰 임신·출산 진료비 지원\n\n✅ 지원 대상:\n• 임신 확인서를 제출한 임산부\n\n💰 지원 내용:\n• 단태아: 100만원\n• 다태아: 140만원\n\n📋 신청 방법:\n임신 확인 후 국민행복카드 신청\n병원, 약국 등에서 사용 가능합니다.' },

        { keywords: ['출산', '출산축하금', '축하금', '출산지원금'],
          response: '👶 출산 축하금 안내\n\n💰 지원 금액 (지역별 상이):\n• 첫째: 50~200만원\n• 둘째: 100~300만원\n• 셋째 이상: 200~500만원\n\n📋 신청 방법:\n출생신고 후 주민센터 방문 또는 온라인 신청\n\n※ 지역마다 금액이 다르니 거주지 주민센터에 문의하세요!' },

        { keywords: ['육아', '양육', '보육', '부모급여'],
          response: '🍼 부모급여 및 육아 지원\n\n💰 부모급여:\n• 0세(24년생): 월 100만원\n• 1세(23년생): 월 50만원\n\n💰 양육수당:\n• 0~11개월: 월 20만원\n• 12~23개월: 월 15만원\n• 24개월 이상: 월 10만원\n\n📋 신청 방법:\n출생신고 후 복지로 또는 주민센터에서 신청' }
    ],

    // 병원 관련
    hospitals: [
        { keywords: ['병원', '산부인과', '난임병원', '병원찾기', '어디'],
          response: '🏥 병원 찾기\n\n저희 사이트의 "병원" 메뉴에서 다음 정보를 확인하실 수 있습니다:\n\n• 산부인과\n• 난임 전문 병원\n• 지도로 위치 확인\n• 진료 과목별 검색\n\n메뉴에서 "병원"을 클릭해주세요!' }
    ],

    // 신청 방법
    application: [
        { keywords: ['신청', '신청방법', '어떻게', '절차', '방법'],
          response: '📋 정책 신청 방법\n\n1️⃣ 온라인 신청:\n• 정부24 (www.gov.kr)\n• 복지로 (www.bokjiro.go.kr)\n\n2️⃣ 방문 신청:\n• 주민센터\n• 보건소\n\n3️⃣ 필요 서류:\n• 신분증\n• 주민등록등본\n• 소득증빙서류\n• 진단서(해당 시)\n\n자세한 내용은 정책별로 다를 수 있으니 해당 기관에 문의하세요!' }
    ],

    // 금액 관련
    amount: [
        { keywords: ['금액', '얼마', '비용', '지원금', '돈'],
          response: '💰 주요 지원 금액 안내\n\n• 난임 시술비: 최대 110만원\n• 임신 진료비: 100~140만원\n• 출산 축하금: 지역별 50~500만원\n• 부모급여(0세): 월 100만원\n• 부모급여(1세): 월 50만원\n• 육아휴직 급여: 월 최대 150만원\n\n※ 지역과 조건에 따라 차이가 있을 수 있습니다.' }
    ],

    // 기타
    others: [
        { keywords: ['감사', '고마워', '고맙'],
          response: '천만에요! 😊\n\n더 궁금하신 점이 있으시면 언제든 물어보세요.\n\n행복한 육아 되세요! 💕' },

        { keywords: ['도움', '도와줘', '모르겠어'],
          response: '무엇을 도와드릴까요? 😊\n\n다음 항목을 말씀해주세요:\n• 정책 (난임/임신/출산/육아)\n• 병원 찾기\n• 신청 방법\n• 지원금 금액\n\n구체적으로 질문해주시면 더 정확한 답변을 드릴 수 있어요!' }
    ]
};

// 챗봇 상태
let chatbotOpen = false;
let messageHistory = [];

// 챗봇 초기화
function initChatbot() {
    // 챗봇 버튼 생성
    const chatbotButton = document.createElement('button');
    chatbotButton.id = 'chatbotButton';
    chatbotButton.className = 'chatbot-button';
    chatbotButton.innerHTML = '💬';
    chatbotButton.onclick = toggleChatbot;
    document.body.appendChild(chatbotButton);

    // 챗봇 컨테이너 생성
    const chatbotContainer = document.createElement('div');
    chatbotContainer.id = 'chatbot';
    chatbotContainer.className = 'chatbot-container';
    chatbotContainer.innerHTML = `
        <div class="chatbot-header">
            <div class="chatbot-header-content">
                <div class="chatbot-avatar">🤰</div>
                <div class="chatbot-title">
                    <h3>삼신할매 도우미</h3>
                    <p class="chatbot-status">온라인</p>
                </div>
            </div>
            <button class="chatbot-close" onclick="toggleChatbot()">✕</button>
        </div>
        <div class="chatbot-messages" id="chatbotMessages">
            <div class="chatbot-message bot-message">
                <div class="message-content">
                    안녕하세요! 삼신할매 AI 도우미입니다. 😊<br><br>
                    난임, 임신, 출산 관련 궁금하신 점을 물어보세요!
                </div>
            </div>
        </div>
        <div class="chatbot-quick-replies" id="quickReplies">
            <button class="quick-reply-btn" onclick="sendQuickReply('정책 찾기')">💝 정책 찾기</button>
            <button class="quick-reply-btn" onclick="sendQuickReply('병원 찾기')">🏥 병원 찾기</button>
            <button class="quick-reply-btn" onclick="sendQuickReply('지원금 안내')">💰 지원금 안내</button>
            <button class="quick-reply-btn" onclick="sendQuickReply('신청 방법')">📋 신청 방법</button>
        </div>
        <div class="chatbot-input-container">
            <input type="text" id="chatbotInput" class="chatbot-input" placeholder="메시지를 입력하세요..." onkeypress="handleChatbotKeypress(event)">
            <button class="chatbot-send-btn" onclick="sendMessage()">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/>
                </svg>
            </button>
        </div>
    `;
    document.body.appendChild(chatbotContainer);
}

// 챗봇 토글
function toggleChatbot() {
    chatbotOpen = !chatbotOpen;
    const chatbot = document.getElementById('chatbot');
    const button = document.getElementById('chatbotButton');

    if (chatbotOpen) {
        chatbot.classList.add('active');
        button.classList.add('hidden');
        document.getElementById('chatbotInput').focus();
    } else {
        chatbot.classList.remove('active');
        button.classList.remove('hidden');
    }
}

// 빠른 답장 전송
function sendQuickReply(text) {
    document.getElementById('chatbotInput').value = text;
    sendMessage();
}

// 메시지 전송
async function sendMessage() {
    const input = document.getElementById('chatbotInput');
    const message = input.value.trim();

    if (!message) return;

    // 사용자 메시지 표시
    addMessage(message, 'user');
    input.value = '';

    // 로딩 메시지 표시
    const loadingId = addMessage('💭 답변을 생성하고 있습니다...', 'bot');

    // Web LLM AI 사용 (브라우저 로컬 AI)
    if (typeof callWebLLM !== 'undefined') {
        try {
            const response = await callWebLLM(message);
            removeMessage(loadingId);
            addMessage(response, 'bot');
        } catch (error) {
            console.log('Web LLM 실패, FAQ로 대체:', error.message);
            removeMessage(loadingId);

            // 모델 로딩 중이면 특별 메시지 표시
            if (error.message.includes('로딩')) {
                addMessage('🔄 AI 모델을 처음 로딩하고 있습니다.\n잠시만 기다려주세요! (1-2분 소요)\n\n그 동안 기본 답변을 드릴게요:\n\n' + getBotResponse(message), 'bot');
            } else {
                const fallbackResponse = getBotResponse(message);
                addMessage(fallbackResponse, 'bot');
            }
        }
    } else {
        // Web LLM이 없으면 기존 FAQ 방식 사용
        setTimeout(() => {
            removeMessage(loadingId);
            const response = getBotResponse(message);
            addMessage(response, 'bot');
        }, 500);
    }
}

// 메시지 추가
function addMessage(text, sender) {
    const messagesContainer = document.getElementById('chatbotMessages');
    const messageDiv = document.createElement('div');
    const messageId = 'msg-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);
    messageDiv.id = messageId;
    messageDiv.className = `chatbot-message ${sender}-message`;

    messageDiv.innerHTML = `
        <div class="message-content">${text.replace(/\n/g, '<br>')}</div>
    `;

    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;

    messageHistory.push({ text, sender, timestamp: new Date() });

    return messageId;
}

// 메시지 삭제
function removeMessage(messageId) {
    const messageDiv = document.getElementById(messageId);
    if (messageDiv) {
        messageDiv.remove();
    }
}

// 봇 응답 생성
function getBotResponse(message) {
    const lowerMessage = message.toLowerCase();

    // 모든 카테고리 검색
    const allCategories = [
        ...chatbotFAQ.greetings,
        ...chatbotFAQ.policies,
        ...chatbotFAQ.hospitals,
        ...chatbotFAQ.application,
        ...chatbotFAQ.amount,
        ...chatbotFAQ.others
    ];

    // 키워드 매칭
    for (const item of allCategories) {
        for (const keyword of item.keywords) {
            if (lowerMessage.includes(keyword)) {
                return item.response;
            }
        }
    }

    // 매칭되는 키워드가 없을 경우
    return `죄송합니다. 정확히 이해하지 못했어요. 😅\n\n다음과 같이 질문해보세요:\n• "난임 지원 정책 알려줘"\n• "출산 축하금 얼마야?"\n• "병원 어디 가야해?"\n• "신청 방법 알려줘"\n\n또는 아래 버튼을 클릭해주세요!`;
}

// 키 입력 처리
function handleChatbotKeypress(event) {
    if (event.key === 'Enter') {
        sendMessage();
    }
}

// 페이지 로드 시 챗봇 초기화
document.addEventListener('DOMContentLoaded', function() {
    initChatbot();

    // 환영 메시지 (5초 후 버튼 흔들기)
    setTimeout(() => {
        const button = document.getElementById('chatbotButton');
        if (button && !chatbotOpen) {
            button.classList.add('shake');
            setTimeout(() => button.classList.remove('shake'), 1000);
        }
    }, 5000);
});
