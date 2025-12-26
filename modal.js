// 모달 관련 함수 (전역)

// 모달 열기
window.openModal = function(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');

        // 회원가입 모달인 경우 초기화
        if (modalId === 'signupModal' && typeof resetSignupModal === 'function') {
            resetSignupModal();
        }
    }
}

// 모달 닫기
window.closeModal = function(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
    }
}

// 로그인/회원가입 전환
window.switchToSignup = function() {
    closeModal('loginModal');
    openModal('signupModal'); // openModal에서 resetSignupModal 호출됨
}

window.switchToLogin = function() {
    closeModal('signupModal');
    openModal('loginModal');
}

// 모달 외부 클릭 시 닫기
window.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal')) {
        closeModal('loginModal');
        closeModal('signupModal');
    }
});

console.log('Modal functions loaded');
