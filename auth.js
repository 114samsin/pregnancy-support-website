// Firebase 인증 기능

import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged,
    GoogleAuthProvider,
    signInWithPopup,
    updateProfile
} from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js';

const auth = window.firebaseAuth;

// 현재 사용자
let currentUser = null;

// 모달 함수는 modal.js에서 전역으로 로드됨

// localStorage에서 캐시된 인증 상태 즉시 로드 (깜빡임 방지)
const cachedAuthState = localStorage.getItem('authState');
if (cachedAuthState) {
    try {
        const authData = JSON.parse(cachedAuthState);
        // 캐시된 데이터로 즉시 UI 업데이트
        updateUI(authData);
    } catch (e) {
        console.error('캐시된 인증 상태 로드 실패:', e);
    }
}

// 회원가입 처리
document.getElementById('signupForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    const passwordConfirm = document.getElementById('signupPasswordConfirm').value;

    // 비밀번호 확인
    if (password !== passwordConfirm) {
        alert('비밀번호가 일치하지 않습니다.');
        return;
    }

    if (password.length < 6) {
        alert('비밀번호는 6자 이상이어야 합니다.');
        return;
    }

    try {
        // Firebase 회원가입
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);

        // 사용자 프로필 업데이트 (이름)
        await updateProfile(userCredential.user, {
            displayName: name
        });

        alert('회원가입이 완료되었습니다!');
        closeModal('signupModal');

        // 폼 초기화
        document.getElementById('signupForm').reset();

        // 통계 추적 (관리자 페이지용)
        if (typeof window.trackNewUser === 'function') {
            window.trackNewUser();
        }

    } catch (error) {
        console.error('회원가입 오류:', error);
        let errorMessage = '회원가입 중 오류가 발생했습니다.';

        if (error.code === 'auth/email-already-in-use') {
            errorMessage = '이미 사용 중인 이메일입니다.';
        } else if (error.code === 'auth/invalid-email') {
            errorMessage = '유효하지 않은 이메일 형식입니다.';
        } else if (error.code === 'auth/weak-password') {
            errorMessage = '비밀번호가 너무 약합니다.';
        }

        alert(errorMessage);
    }
});

// localStorage 기반 로그인 함수
function loginWithLocalStorage(email, password) {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
        // 로그인 성공 - localStorage에 인증 상태 저장
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('user', JSON.stringify(user));
        localStorage.setItem('userStatus', JSON.stringify({
            status: user.status,
            region: user.region,
            district: user.district
        }));
        localStorage.setItem('authState', JSON.stringify({
            displayName: user.name || user.nickname,
            email: user.email,
            isLoggedIn: true
        }));
        return { success: true, user };
    }

    // 이메일은 있지만 비밀번호가 틀린 경우
    const userExists = users.find(u => u.email === email);
    if (userExists) {
        return { success: false, error: '비밀번호가 일치하지 않습니다.' };
    }

    return { success: false, error: '존재하지 않는 계정입니다.' };
}

// 로그인 처리
document.getElementById('loginForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();

    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    // 먼저 localStorage에서 로그인 시도
    const localResult = loginWithLocalStorage(email, password);
    if (localResult.success) {
        alert('로그인되었습니다!');
        closeModal('loginModal');
        document.getElementById('loginForm').reset();
        // UI 업데이트
        updateUI(localResult.user);
        return;
    }

    // localStorage에 없으면 Firebase로 시도
    try {
        await signInWithEmailAndPassword(auth, email, password);
        alert('로그인되었습니다!');
        closeModal('loginModal');

        // 폼 초기화
        document.getElementById('loginForm').reset();

    } catch (error) {
        console.error('로그인 오류:', error);

        // Firebase도 실패하면 localStorage 에러 메시지 표시
        alert(localResult.error || '로그인 중 오류가 발생했습니다.');
    }
});

// 이메일 로그인 (window에 노출)
window.loginWithEmail = async function(email, password) {
    // 먼저 localStorage에서 로그인 시도
    const localResult = loginWithLocalStorage(email, password);
    if (localResult.success) {
        updateUI(localResult.user);
        return { success: true };
    }

    // localStorage에 없으면 Firebase로 시도
    try {
        await signInWithEmailAndPassword(auth, email, password);
        return { success: true };
    } catch (error) {
        console.error('로그인 오류:', error);

        // localStorage 에러가 있으면 그것을 반환
        if (localResult.error) {
            return { success: false, error: localResult.error };
        }

        let errorMessage = '로그인 중 오류가 발생했습니다.';

        if (error.code === 'auth/user-not-found') {
            errorMessage = '존재하지 않는 계정입니다.';
        } else if (error.code === 'auth/wrong-password') {
            errorMessage = '비밀번호가 일치하지 않습니다.';
        } else if (error.code === 'auth/invalid-email') {
            errorMessage = '유효하지 않은 이메일 형식입니다.';
        } else if (error.code === 'auth/invalid-credential') {
            errorMessage = '이메일 또는 비밀번호가 올바르지 않습니다.';
        }

        return { success: false, error: errorMessage };
    }
}

// Google 로그인
window.loginWithGoogle = async function() {
    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({
        prompt: 'select_account'
    });

    try {
        const result = await signInWithPopup(auth, provider);
        const user = result.user;

        // 신규 가입자인지 확인 (처음 로그인한 경우)
        const isNewUser = result._tokenResponse?.isNewUser;

        if (isNewUser && typeof window.trackNewUser === 'function') {
            window.trackNewUser();
        }

        alert('Google 로그인되었습니다!');
        closeModal('loginModal');
        closeModal('signupModal');

        // 페이지 새로고침하여 checkLoginAndLoad 호출
        window.location.reload();

    } catch (error) {
        console.error('Google 로그인 오류:', error);

        let errorMessage = 'Google 로그인 중 오류가 발생했습니다.';

        if (error.code === 'auth/popup-closed-by-user') {
            errorMessage = '로그인 창이 닫혔습니다.';
        } else if (error.code === 'auth/popup-blocked') {
            errorMessage = '팝업이 차단되었습니다. 브라우저 설정에서 팝업을 허용해주세요.';
        } else if (error.code === 'auth/unauthorized-domain') {
            errorMessage = '이 도메인은 Google 로그인이 허용되지 않았습니다.';
        }

        alert(errorMessage);
    }
}

// 로그아웃
window.logout = async function() {
    try {
        console.log('[auth.logout] Before - userStatus:', localStorage.getItem('userStatus'));
        // localStorage 상태 정리 (userStatus는 유지 - 사용자 정보는 로그아웃해도 보존)
        localStorage.removeItem('authState');
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('user');
        // userStatus는 삭제하지 않음 - 재로그인 시 설문 다시 안 받기 위해
        console.log('[auth.logout] After remove - userStatus:', localStorage.getItem('userStatus'));

        // Firebase 로그아웃 시도 (Firebase 사용자인 경우)
        try {
            await signOut(auth);
        } catch (firebaseError) {
            // Firebase 로그아웃 실패해도 localStorage는 이미 정리됨
            console.log('Firebase 로그아웃:', firebaseError.message);
        }

        console.log('[auth.logout] After signOut - userStatus:', localStorage.getItem('userStatus'));
        // UI 업데이트
        updateUI(null);
        alert('로그아웃되었습니다.');
    } catch (error) {
        console.error('로그아웃 오류:', error);
        alert('로그아웃 중 오류가 발생했습니다.');
    }
}

// 인증 상태 변경 감지
onAuthStateChanged(auth, (user) => {
    currentUser = user;

    // localStorage에 인증 상태 캐시 (다음 페이지 로드 시 즉시 복원)
    if (user) {
        const authData = {
            displayName: user.displayName,
            email: user.email,
            isLoggedIn: true
        };
        localStorage.setItem('authState', JSON.stringify(authData));

        // 호환성을 위해 isLoggedIn, user도 별도 저장
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('user', JSON.stringify({
            name: user.displayName,
            email: user.email
        }));

        // 로그인 상태 유지 (리다이렉트 불필요 - index.html이 메인 페이지)
    } else {
        localStorage.removeItem('authState');
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('user');
        // 비로그인 상태에서도 index.html 유지 (로그인/회원가입 버튼 표시)
    }

    updateUI(user);
});

// UI 업데이트
function updateUI(user) {
    const authButtons = document.querySelector('.auth-buttons');

    if (!authButtons) return;

    // user가 캐시된 데이터 객체인지 Firebase user 객체인지 localStorage 사용자인지 확인
    const isLoggedIn = user && (user.isLoggedIn || user.uid || user.email);

    if (isLoggedIn) {
        // 로그인 상태 - localStorage 사용자도 name 필드 지원
        const displayName = user.displayName || user.name || user.nickname || (user.email ? user.email.split('@')[0] : '사용자');
        const initial = displayName.charAt(0).toUpperCase();

        authButtons.innerHTML = `
            <div class="user-dropdown">
                <button class="user-menu-btn" onclick="toggleUserDropdown()">
                    <div class="user-avatar">${initial}</div>
                    <span class="user-name">${displayName}</span>
                    <span class="dropdown-arrow">▼</span>
                </button>
                <div class="user-dropdown-menu" id="userDropdownMenu">
                    <a href="mypage.html" class="user-dropdown-item" onclick="event.preventDefault(); alert('마이페이지 준비중입니다.')">
                        👤 마이페이지
                    </a>
                    <a href="favorites.html" class="user-dropdown-item">
                        ❤️ 찜한 정책
                    </a>
                    <a href="#" class="user-dropdown-item logout" onclick="event.preventDefault(); logout()">
                        🚪 로그아웃
                    </a>
                </div>
            </div>
        `;
    } else {
        // 로그아웃 상태
        authButtons.innerHTML = `
            <button class="login-btn" onclick="openModal('loginModal')">로그인</button>
            <button class="signup-btn" onclick="openModal('signupModal')">회원가입</button>
        `;
    }
}

// 사용자 드롭다운 토글
window.toggleUserDropdown = function() {
    const dropdown = document.querySelector('.user-dropdown');
    dropdown.classList.toggle('active');
}

// 드롭다운 외부 클릭시 닫기
document.addEventListener('click', function(event) {
    const dropdown = document.querySelector('.user-dropdown');
    if (dropdown && !dropdown.contains(event.target)) {
        dropdown.classList.remove('active');
    }
});

console.log('Auth module loaded successfully!');
