// 0. 필요한 요소 가져오기

const root = document.documentElement;
const header = document.querySelector('.header');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('a[href^="#"]');
const themeToggle = document.querySelector('.theme-toggle');
const scrollTopBtn = document.querySelector('.scroll-top');
const revealSections = document.querySelectorAll('.reveal');
const form = document.querySelector('.contact-form');
const successMessage = document.querySelector('.success-message');
const projectList = document.querySelector('.project-list');

// 기준값 설정

const SCROLL_TOP_POINT = 300;
const NAV_CHANGE_POINT = 60;
const GITHUB_USER = 'dreamb-lab';
// 1. 햄버거 메뉴
hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// 2. 부드러운 스크롤
navLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
        event.preventDefault();

        const targetId = link.getAttribute('href');
        const target = document.querySelector(targetId);

        target.scrollIntoView({ behavior: 'smooth' });

        navMenu.classList.remove('active');
    });
});
// 3. 스크롤에 따라 바뀌는 기능
window.addEventListener('scroll', () => {
    const y = window.scrollY;

    scrollTopBtn.classList.toggle('show', y > SCROLL_TOP_POINT);
    header.classList.toggle('scrolled', y > NAV_CHANGE_POINT);
});

// 4. 맨 위로 이동
scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});
// 5. 다크 모드

// 저장된 테마 가져오기
let theme = localStorage.getItem('theme') || 'light';

// 테마에 따라 화면 변경
const renderTheme = () => {
    root.dataset.theme = theme;

    themeToggle.textContent =
        theme === 'dark' ? '라이트 모드' : '다크 모드';
};

// 처음 화면을 열었을 때 테마 적용
renderTheme();

// 버튼 클릭 이벤트
themeToggle.addEventListener('click', () => {
    theme = theme === 'dark' ? 'light' : 'dark';

    localStorage.setItem('theme', theme);

    renderTheme();
});
// 6. 스크롤 애니메이션

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.2 });

// 애니메이션 적용할 구역 감시
revealSections.forEach((section) => observer.observe(section));
// 7. 폼 유효성 검사

// 이메일 형식 검사
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// 입력 항목별 검사 규칙
const rules = {
    name: (value) => (value.trim() === '' ? '이름을 입력해 주세요.' : ''),

    email: (value) => {
        if (value.trim() === '') return '이메일을 입력해 주세요.';
        if (!EMAIL_PATTERN.test(value)) return '이메일 형식이 맞지 않아요. 예) hello@example.com';
        return '';
    },

    message: (value) => (value.trim() === '' ? '메시지를 입력해 주세요.' : ''),
};

// 입력 항목 하나씩 검사
const checkField = (input) => {
    const errorText = rules[input.name](input.value);
    const group = input.closest('.form-group');

    group.querySelector('.error-message').textContent = errorText;
    group.classList.toggle('invalid', errorText !== '');

    return errorText === '';
};

// 입력할 때마다 검사
form.addEventListener('input', (event) => {
    checkField(event.target);
    successMessage.textContent = '';
});

// 제출할 때 검사
form.addEventListener('submit', (event) => {
    event.preventDefault();

    const { name, email, message } = form.elements;

    const results = [name, email, message].map(checkField);

    if (!results.every((ok) => ok)) return;

    successMessage.textContent = `${name.value}님, 메시지가 잘 전송되었어요!`;

    form.reset();
});
// 8. GitHub 프로젝트 불러오기

// 프로젝트 상태
let projectState = {
    status: 'loading',
    repos: []
};

// 상태 변경 및 화면 업데이트
const setProjectState = (newState) => {
    projectState = { ...projectState, ...newState };
    renderProjects();
};

// 프로젝트 카드 만들기
const createCard = ({ name, description, language, html_url }) => `
    <article class="card">
        <h3>${name}</h3>
        <p>${description ?? '아직 설명이 없어요.'}</p>
        <span class="card-lang">${language ?? '기타'}</span>
        <a href="${html_url}" target="_blank" rel="noopener noreferrer">
            GitHub에서 보기 →
        </a>
    </article>
`;

// 프로젝트 상태에 따라 화면 표시
const renderProjects = () => {
    const { status, repos } = projectState;

    if (status === 'loading') {
        projectList.innerHTML = `
            <div class="status">
                <div class="spinner"></div>
                <p>프로젝트를 불러오는 중이에요...</p>
            </div>`;
    } else if (status === 'error') {
        projectList.innerHTML = `
            <div class="status">
                <p>프로젝트를 불러올 수 없습니다.</p>
                <button type="button" class="btn retry-btn">다시 시도</button>
            </div>`;
    } else if (status === 'empty') {
        projectList.innerHTML = `
            <p class="status">표시할 프로젝트가 없습니다.</p>`;
    } else {
        projectList.innerHTML = repos.map(createCard).join('');
    }
};

// GitHub 데이터 가져오기
const fetchProjects = async () => {
    setProjectState({ status: 'loading' });

    try {
        const url = `https://api.github.com/users/${GITHUB_USER}/repos?sort=updated`;

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`요청 실패: ${response.status}`);
        }

        const data = await response.json();

        const repos = data.filter((repo) => !repo.fork);

        setProjectState({
            status: repos.length === 0 ? 'empty' : 'success',
            repos
        });

    } catch (error) {
        console.error(error);
        setProjectState({ status: 'error' });
    }
};

// 다시 시도 버튼
projectList.addEventListener('click', (event) => {
    if (event.target.classList.contains('retry-btn')) {
        fetchProjects();
    }
});

// 처음 실행할 때 프로젝트 불러오기
fetchProjects();
