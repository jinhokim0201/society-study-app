// 난이도별 모의고사 문제 (상/중/하)
export const problems = [
    // 중1 - 세계의 다양한 기후
    {
        id: "p001",
        topicId: "m1-ch1-t1",
        difficulty: "하",
        type: "multiple",
        question: "기후를 구성하는 요소가 아닌 것은?",
        options: [
            "기온",
            "강수량",
            "위도",
            "바람"
        ],
        answer: 2,
        explanation: "위도는 기후 '인자'이며, 기후에 영향을 미치는 요인입니다. 기후 '요소'는 기온, 강수량, 바람 등 기후를 직접 구성하는 것입니다."
    },
    {
        id: "p002",
        topicId: "m1-ch1-t1",
        difficulty: "중",
        question: "쾨펜의 기후 구분에서 최한월 평균 기온이 18°C 이상인 기후는?",
        options: [
            "열대 기후",
            "온대 기후",
            "냉대 기후",
            "건조 기후"
        ],
        answer: 0,
        explanation: "쾨펜의 기후 구분에서 A(열대 기후)는 최한월 평균 기온이 18°C 이상인 지역입니다."
    },
    {
        id: "p003",
        topicId: "m1-ch1-t1",
        difficulty: "상",
        question: "다음 중 대륙성 기후의 특징으로 옳은 것을 모두 고른 것은?\n\nㄱ. 연교차가 크다\nㄴ. 연교차가 작다\nㄷ. 강수량이 적은 편이다\nㄹ. 강수량이 많은 편이다",
        options: [
            "ㄱ, ㄷ",
            "ㄱ, ㄹ",
            "ㄴ, ㄷ",
            "ㄴ, ㄹ"
        ],
        answer: 0,
        explanation: "대륙성 기후는 해양의 영향을 적게 받아 연교차가 크고, 강수량이 적은 특징이 있습니다. 반대로 해양성 기후는 연교차가 작고 강수량이 많습니다."
    },

    // 중1 - 인권의 의미와 변화
    {
        id: "p004",
        topicId: "m1-ch2-t1",
        difficulty: "하",
        question: "인권의 특성 중 '인간이라면 누구나 태어나면서부터 당연히 가지는 권리'를 의미하는 것은?",
        options: [
            "보편성",
            "천부성",
            "불가침성",
            "항구성"
        ],
        answer: 1,
        explanation: "천부성은 인권이 태어나면서부터 자연적으로 부여되는 권리임을 의미합니다."
    },
    {
        id: "p005",
        topicId: "m1-ch2-t1",
        difficulty: "중",
        question: "다음 중 2세대 인권에 해당하는 것은?",
        options: [
            "언론의 자유",
            "교육받을 권리",
            "신체의 자유",
            "참정권"
        ],
        answer: 1,
        explanation: "2세대 인권은 사회권(경제적·사회적·문화적 권리)을 의미하며, 교육받을 권리, 근로의 권리 등이 포함됩니다. 1번, 3번, 4번은 1세대 인권(자유권)에 해당합니다."
    },
    {
        id: "p006",
        topicId: "m1-ch2-t1",
        difficulty: "상",
        question: "다음 인권 문서를 시대순으로 올바르게 나열한 것은?\n\nㄱ. 세계 인권 선언\nㄴ. 권리 장전\nㄷ. 인간과 시민의 권리 선언\nㄹ. 독립 선언서",
        options: [
            "ㄴ→ㄹ→ㄷ→ㄱ",
            "ㄴ→ㄷ→ㄹ→ㄱ",
            "ㄹ→ㄴ→ㄷ→ㄱ",
            "ㄷ→ㄴ→ㄹ→ㄱ"
        ],
        answer: 0,
        explanation: "권리 장전(1689) → 독립 선언서(1776) → 인간과 시민의 권리 선언(1789) → 세계 인권 선언(1948) 순입니다."
    },

    // 고1 - 행복의 의미와 기준
    {
        id: "p007",
        topicId: "h1-ch1-t1",
        difficulty: "하",
        question: "부탄에서 제시한 정신적·물질적 행복을 종합한 지표는?",
        options: [
            "GDP",
            "HDI",
            "GNH",
            "GNI"
        ],
        answer: 2,
        explanation: "GNH(Gross National Happiness, 국민 총행복)는 부탄에서 제시한 정신적·물질적 행복을 종합적으로 측정하는 지표입니다."
    },
    {
        id: "p008",
        topicId: "h1-ch1-t1",
        difficulty: "중",
        question: "다음 중 행복의 '주관적 기준'에 해당하는 것은?",
        options: [
            "1인당 GDP",
            "평균 수명",
            "개인이 느끼는 만족감",
            "교육 수준"
        ],
        answer: 2,
        explanation: "주관적 기준은 개인이 느끼는 만족감과 즐거움을 의미합니다. 나머지는 모두 객관적으로 측정 가능한 지표입니다."
    },
    {
        id: "p009",
        topicId: "h1-ch1-t1",
        difficulty: "상",
        question: "다음 설명에 해당하는 행복관은?\n\n'자신의 잠재력을 최대한 발휘하고 실현하는 것이 진정한 행복이다.'",
        options: [
            "쾌락주의",
            "금욕주의",
            "자아실현론",
            "공리주의"
        ],
        answer: 2,
        explanation: "매슬로우의 자아실현론은 인간이 자신의 잠재력을 최대한 발휘할 때 진정한 행복을 느낀다고 봅니다."
    },

    // 중2 - 우리나라의 위치와 영역
    {
        id: "p010",
        topicId: "m2-ch1-t1",
        difficulty: "하",
        question: "우리나라의 영역에 포함되지 않는 것은?",
        options: [
            "영토",
            "영해",
            "영공",
            "배타적 경제 수역"
        ],
        answer: 3,
        explanation: "영역은 영토, 영해, 영공으로 구성되며, 배타적 경제 수역(EEZ)은 영역이 아니라 주권적 권리를 행사할 수 있는 수역입니다."
    },
    {
        id: "p011",
        topicId: "m2-ch1-t1",
        difficulty: "중",
        question: "우리나라 영해의 범위는 기선으로부터 몇 해리까지인가?",
        options: [
            "3해리",
            "12해리",
            "24해리",
            "200해리"
        ],
        answer: 1,
        explanation: "우리나라의 영해는 기선으로부터 12해리까지입니다. 200해리는 배타적 경제 수역의 범위입니다."
    },
    {
        id: "p012",
        topicId: "m2-ch1-t1",
        difficulty: "상",
        question: "다음 중 우리나라의 '수리적 위치'에 대한 설명으로 옳지 않은 것은?",
        options: [
            "북위 33°~43° 사이에 위치한다",
            "동경 124°~132° 사이에 위치한다",
            "온대 기후 지역에 속한다",
            "중위도 지역에 위치한다"
        ],
        answer: 0,
        explanation: "우리나라는 북위 33°~43°가 아니라 대략 북위 33°~38° 사이에 위치합니다."
    },

    // 고2 - 시장 경제의 원리
    {
        id: "p013",
        topicId: "h2-ch2-t1",
        difficulty: "하",
        question: "시장 경제 체제에서 자원 배분의 기본 원리는?",
        options: [
            "정부의 계획",
            "수요와 공급",
            "전통과 관습",
            "중앙 집권"
        ],
        answer: 1,
        explanation: "시장 경제 체제에서는 수요와 공급의 원리에 따라 가격이 결정되고, 이를 통해 자원이 배분됩니다."
    },
    {
        id: "p014",
        topicId: "h2-ch2-t1",
        difficulty: "중",
        question: "시장 실패의 원인이 아닌 것은?",
        options: [
            "독과점",
            "외부 효과",
            "공공재",
            "완전 경쟁"
        ],
        answer: 3,
        explanation: "완전 경쟁은 이상적인 시장 상태로, 시장 실패의 원인이 아닙니다. 독과점, 외부 효과, 공공재 등은 시장 실패의 주요 원인입니다."
    },
    {
        id: "p015",
        topicId: "h2-ch2-t1",
        difficulty: "상",
        question: "다음 중 '보이지 않는 손'에 대한 설명으로 옳은 것은?",
        options: [
            "정부의 시장 개입을 의미한다",
            "가격 기구를 통한 자원의 효율적 배분을 의미한다",
            "시장 실패를 해결하는 방법이다",
            "계획 경제의 핵심 원리이다"
        ],
        answer: 1,
        explanation: "아담 스미스의 '보이지 않는 손'은 시장의 가격 기구가 개인의 이기심을 사회 전체의 이익으로 연결시켜 자원을 효율적으로 배분한다는 개념입니다."
    }
];

// 난이도별 문제 필터링 함수
export const getProblemsByDifficulty = (difficulty) => {
    return problems.filter(p => p.difficulty === difficulty);
};

// 특정 토픽의 문제 가져오기
export const getProblemsByTopic = (topicId) => {
    return problems.filter(p => p.topicId === topicId);
};

// 랜덤 문제 가져오기
export const getRandomProblems = (count, topicId = null, difficulty = null) => {
    let filteredProblems = [...problems];

    if (topicId) {
        filteredProblems = filteredProblems.filter(p => p.topicId === topicId);
    }

    if (difficulty) {
        filteredProblems = filteredProblems.filter(p => p.difficulty === difficulty);
    }

    // Fisher-Yates shuffle
    const shuffled = filteredProblems.sort(() => 0.5 - Math.random());
    return shuffled.slice(0, Math.min(count, shuffled.length));
};

// 문제 결과 저장
export const quizResultsStorage = {
    get: () => {
        const data = localStorage.getItem('society_quiz_results');
        return data ? JSON.parse(data) : [];
    },

    add: (result) => {
        const results = quizResultsStorage.get();
        results.push({
            ...result,
            timestamp: new Date().toISOString()
        });
        localStorage.setItem('society_quiz_results', JSON.stringify(results));
    },

    getByTopic: (topicId) => {
        return quizResultsStorage.get().filter(r => r.topicId === topicId);
    },

    clear: () => {
        localStorage.removeItem('society_quiz_results');
    }
};
