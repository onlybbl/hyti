// 题目数据
const questions = [
    // 第一组：内向/外向
    {
        id: 1,
        group: 'IE',
        question: '卡卡西正在看亲热天堂，凯老师想和他一起看，你更倾向于',
        optionA: 'A 独自观看，拒绝凯',
        optionB: 'B 愿意和凯一同分享观看'
    },
    {
        id: 2,
        group: 'IE',
        question: '你是和鸣人佐助同一代的女忍者，你更欣赏',
        optionA: 'A 被全村孤立的鸣人',
        optionB: 'B 人见人爱的佐助'
    },
    {
        id: 3,
        group: 'IE',
        question: '宇智波兄弟同时追求你，你选择',
        optionA: 'A 宇智波鼬',
        optionB: 'B 宇智波佐助'
    },
    {
        id: 4,
        group: 'IE',
        question: '你要去雨隐村探查情报',
        optionA: 'A 独自前去',
        optionB: 'B 带上卡卡西'
    },
    {
        id: 5,
        group: 'IE',
        question: '【鸣人】圣诞节你想和谁一起度过？',
        optionA: 'A 雏田一人',
        optionB: 'B 众多伙伴们'
    },
    // 第二组：理想抽象/现实当下
    {
        id: 6,
        group: 'NS',
        question: '琳死了，你会',
        optionA: 'A 打造一个只有琳的世界',
        optionB: 'B 忘记伤痛，在村子里平凡生活'
    },
    {
        id: 7,
        group: 'NS',
        question: '你是一名天赋异禀的忍者，斑和柱间同时想收你为徒',
        optionA: 'A 宇智波斑',
        optionB: 'B 千手柱间'
    },
    {
        id: 8,
        group: 'NS',
        question: '你中了无限月读，你被小樱，纲手，小南，玖辛奈，琳，夕日红，笕堇，雏田，宇智波光，千代婆婆包围了',
        optionA: 'A 燃尽了',
        optionB: 'B 赶紧醒来，同伴们还在水深火热之中'
    },
    {
        id: 9,
        group: 'NS',
        question: '误入平行时空，发现桃式变成了…',
        image: '桃式.jpg',
        optionA: 'A 欣然接受',
        optionB: 'B 赶紧回去'
    },
    {
        id: 10,
        group: 'NS',
        question: '你正在和好兄弟斑一起在战场上厮杀，突然两眼一黑，醒来发现穿越回了古代，成了宇智波光的青梅竹马，这时候她还未开眼',
        optionA: 'A 留下来保护她',
        optionB: 'B 回战场救兄弟'
    },
    // 第三组：理性/感性
    {
        id: 11,
        group: 'TF',
        question: '你的女儿想让你帮帮博人，你会',
        optionA: 'A 守好自己的小家庭',
        optionB: 'B 再次成为叛忍'
    },
    {
        id: 12,
        group: 'TF',
        question: '你现在只能杀死其中一个',
        optionA: 'A 十罗',
        optionB: 'B 艾达'
    },
    {
        id: 13,
        group: 'TF',
        question: '你是一名普通忍者，当你得知了无限月读的真相后',
        optionA: 'A 反对',
        optionB: 'B 支持'
    },
    {
        id: 14,
        group: 'TF',
        question: '你的1号位总是打不过对面的1号位',
        optionA: 'A 通灵留给后面的反败为胜',
        optionB: 'B 双通灵强吃'
    },
    {
        id: 15,
        group: 'TF',
        question: '【博人】历练归来，你成为最强忍者',
        optionA: 'A 杀了那些愚昧的村民',
        optionB: 'B 想办法让真相大白'
    },
    // 第四组：规划果断/随性灵活
    {
        id: 16,
        group: 'JP',
        question: '执行无限月读的计划，你更认同',
        optionA: 'A 像斑一样步步筹谋',
        optionB: 'B 像带土一样随心行动'
    },
    {
        id: 17,
        group: 'JP',
        question: '面对一个目标，你可以选择一个人帮你计划',
        optionA: 'A 老谋深算的团藏',
        optionB: 'B 愣头青佐助'
    },
    {
        id: 18,
        group: 'JP',
        question: '即将发起忍界大战开战，战前部署战术你会',
        optionA: 'A 提前敲定全盘计划，严格按方案推进',
        optionB: 'B 临场随机应变，根据战况自由调整'
    },
    {
        id: 19,
        group: 'JP',
        question: '即将潜入敌村执行机密任务，整理忍具道具',
        optionA: 'A 逐项检查补齐，规划好每种道具用途',
        optionB: 'B 随手装好常用忍具，临场随缘发挥'
    },
    {
        id: 20,
        group: 'JP',
        question: '想成为一名影，天赋平平的你选择',
        optionA: 'A 没有天赋，那就反复练习',
        optionB: 'B 外出修行，通过随机遇到的试炼变强'
    }
];

// 角色数据
const characters = {
    INTJ: {
        name: '宇智波佐助',
        image: '宇智波佐助.jpg',
        video: '宇智波佐助.mp4',
        description: '宇智波灭族幸存者，前期一心复仇，得知真相后内心矛盾，最终与鸣人和解独自游历。做事只遵从自己的目标，不爱与人相处，习惯独自规划一切，冷淡且洞察力强。'
    },
    INTP: {
        name: '旗木卡卡西',
        image: '旗木卡卡西.jpg',
        video: '旗木卡卡西.mp4',
        description: '四代目弟子，亲友离世留下心理创伤，担任七班导师，后来成为六代火影。头脑擅长分析战术，平时懒散佛系，不追逐名利，只有遇到危机才会认真。'
    },
    ENTJ: {
        name: '宇智波斑',
        image: '宇智波斑.jpg',
        video: '宇智波斑.mp4',
        description: '和柱间一同建立木叶，理念不合后离开，计划无限月读想要消除战争。野心强大有领袖气场，行事果断强势，坚信自己的想法才是正确的，不愿妥协。'
    },
    ENTP: {
        name: '大蛇丸',
        image: '大蛇丸.jpg',
        video: '大蛇丸.mp4',
        description: '原木叶三忍，沉迷研究永生和各类禁术，被村子驱逐后四处收集特殊血脉。不在乎世俗道德，好奇心极强，喜欢试探别人，思维灵活没有固定善恶观。'
    },
    INFJ: {
        name: '小南',
        image: '小南.jpg',
        video: '小南.mp4',
        description: '雨隐战争孤儿，和长门、弥彦一同跟随自来也，弥彦死后辅佐长门追寻和平，为保护长门独自对抗带土。外表安静冷淡，内心共情力强，愿意牺牲自己坚守理想。'
    },
    INFP: {
        name: '长门',
        image: '长门.jpg',
        video: '长门.mp4',
        description: '拥有轮回眼的战争孤儿，弥彦的死亡让他想用暴力换来和平，最后被鸣人感化牺牲自己复活村民。内心柔软敏感，能感知所有人的痛苦，内心创伤很重，本质厌恶战争。'
    },
    ENFJ: {
        name: '波风水门',
        image: '波风水门.jpg',
        video: '波风水门.mp4',
        description: '四代火影，掌握飞雷神，九尾之乱为保护村子和妻儿牺牲。性格温柔，很会照顾他人情绪，受人信赖，愿意独自扛起守护大家的责任。'
    },
    ENFP: {
        name: '漩涡鸣人',
        image: '漩涡鸣人.jpg',
        video: '漩涡鸣人.mp4',
        description: '从小被村子孤立，一直追逐佐助，靠真诚化解诸多矛盾，最后成为七代火影。乐观外向，能理解他人的孤独，不受死板规则束缚，主动结交他人建立羁绊。'
    },
    ISTJ: {
        name: '千手扉间',
        image: '千手扉间.jpg',
        video: '千手扉间.mp4',
        description: '柱间的弟弟，二代火影，开发大量忍术，搭建木叶整套管理制度。看重规矩与村落安稳，行事严谨理性，不擅长流露温情，凡事以大局为重。'
    },
    ISFJ: {
        name: '日向雏田',
        image: '日向雏田.jpg',
        video: '日向雏田.mp4',
        description: '日向分家女孩，性格胆小自卑，一直爱慕鸣人，多次挺身而出保护鸣人。心思细腻温柔，习惯顾及他人感受，默默为在意的人付出。'
    },
    ESTJ: {
        name: '手鞠',
        image: '手鞠.jpg',
        video: '手鞠.mp4',
        description: '我爱罗的姐姐，砂隐优秀忍者，行事成熟，负责管束弟弟，后期联姻维系砂隐与木叶和平。做事有条理，讲究规则，责任感强，干脆利落。'
    },
    ESFJ: {
        name: '春野樱',
        image: '春野樱.jpg',
        video: '春野樱.mp4',
        description: '第七班成员，前期性格冲动，跟随纲手习得高超医疗忍术，始终陪伴鸣人佐助。在意身边同伴，擅长照顾他人情绪，很看重集体与伙伴羁绊。'
    },
    ISTP: {
        name: '漩涡川木',
        image: '漩涡川木.jpg',
        video: '漩涡川木.mp4',
        description: '鸣人收养的孩子，从小经历残酷改造，性格孤僻不善表达，擅长机械与战斗。动手能力极强，不爱多说废话，做事随性，只在意少数亲近之人。'
    },
    ESTP: {
        name: '纲手',
        image: '纲手.jpg',
        video: '纲手.mp4',
        description: '木叶三忍之一，五代火影，拥有怪力与顶尖医术，因亲人离世一度逃避责任。活在当下，性格豪爽直接，敢爱敢恨，危难时会挺身守护村子。'
    },
    ESFP: {
        name: '漩涡玖辛奈',
        image: '玖辛奈.jpg',
        video: '玖辛奈.mp4',
        description: '前任九尾人柱力，水门妻子，性格热情开朗，待人直白鲜活。享受当下生活，情绪直白外露，十分珍视家人，富有感染力。'
    },
    ISFP: {
        name: '重吾',
        image: '重吾.jpg',
        video: '重吾.mp4',
        description: '天生拥有狂暴咒印体质，内心本性善良，跟随佐助四处漂泊。敏感心软，讨厌争斗，做事遵从自己内心感受，不喜拘束，共情能力强。'
    }
};

// 用户答案
let userAnswers = {};

// DOM元素
const coverPage = document.getElementById('cover');
const testPage = document.getElementById('test');
const resultPage = document.getElementById('result');
const questionContainer = document.getElementById('questionContainer');
const currentQuestionSpan = document.getElementById('currentQuestion');
const totalQuestionsSpan = document.getElementById('totalQuestions');
const testProgress = document.getElementById('testProgress');
const resultTitle = document.getElementById('resultTitle');
const resultDescription = document.getElementById('resultDescription');
const resultAvatar = document.getElementById('resultAvatar');

// 初始化
function init() {
    renderQuestions();
    totalQuestionsSpan.textContent = questions.length;
}

// 渲染题目
function renderQuestions() {
    questionContainer.innerHTML = '';
    
    questions.forEach((q, index) => {
        const questionCard = document.createElement('div');
        questionCard.className = 'question-card';
        
        let imageHtml = '';
        if (q.image) {
            imageHtml = `<img src="${q.image}" alt="题目图片" class="question-image">`;
        }
        
        questionCard.innerHTML = `
            <div class="question-number">第 ${index + 1} 题</div>
            <p class="question-text">${q.question}</p>
            ${imageHtml}
            <div class="question-options">
                <button class="option-button" onclick="selectOption(${q.id}, 'A')">${q.optionA}</button>
                <button class="option-button" onclick="selectOption(${q.id}, 'B')">${q.optionB}</button>
            </div>
        `;
        questionContainer.appendChild(questionCard);
    });
}

// 选择选项
function selectOption(questionId, option) {
    userAnswers[questionId] = option;
    
    // 更新UI
    const optionButtons = document.querySelectorAll(`.question-card:nth-child(${questionId}) .option-button`);
    optionButtons.forEach(btn => btn.classList.remove('selected'));
    
    const selectedBtn = document.querySelector(`.question-card:nth-child(${questionId}) .option-button:nth-child(${option === 'A' ? 1 : 2})`);
    if (selectedBtn) {
        selectedBtn.classList.add('selected');
    }
    
    updateProgress();
}

// 更新进度
function updateProgress() {
    const answeredCount = Object.keys(userAnswers).length;
    const progress = (answeredCount / questions.length) * 100;
    testProgress.style.width = `${progress}%`;
    currentQuestionSpan.textContent = answeredCount;
}

// 开始测试
function startTest() {
    coverPage.classList.remove('active');
    testPage.classList.add('active');
}

// 检查并提交
function checkAndSubmit() {
    if (Object.keys(userAnswers).length < questions.length) {
        alert('请回答所有问题！');
        return;
    }
    calculateResult();
}

// 计算结果
function calculateResult() {
    let IE_A = 0, IE_B = 0;
    let NS_A = 0, NS_B = 0;
    let TF_A = 0, TF_B = 0;
    let JP_A = 0, JP_B = 0;
    
    questions.forEach(q => {
        const answer = userAnswers[q.id];
        if (q.group === 'IE') {
            answer === 'A' ? IE_A++ : IE_B++;
        } else if (q.group === 'NS') {
            answer === 'A' ? NS_A++ : NS_B++;
        } else if (q.group === 'TF') {
            answer === 'A' ? TF_A++ : TF_B++;
        } else if (q.group === 'JP') {
            answer === 'A' ? JP_A++ : JP_B++;
        }
    });
    
    const I = IE_A > IE_B ? 'I' : 'E';
    const N = NS_A > NS_B ? 'N' : 'S';
    const T = TF_A > TF_B ? 'T' : 'F';
    const J = JP_A > JP_B ? 'J' : 'P';
    
    const personality = I + N + T + J;
    showResult(personality);
}

// 显示结果
function showResult(personality) {
    const character = characters[personality] || characters.ENFP;
    
    resultAvatar.src = character.image;
    resultTitle.textContent = character.name;
    resultDescription.textContent = character.description;
    
    testPage.classList.remove('active');
    resultPage.classList.add('active');
}

// 重新测试
function restartTest() {
    userAnswers = {};
    testProgress.style.width = '0%';
    currentQuestionSpan.textContent = '0';
    renderQuestions();
    
    resultPage.classList.remove('active');
    coverPage.classList.add('active');
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', init);