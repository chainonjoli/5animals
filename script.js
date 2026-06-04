// --- 1. Basic Data Structures & Constants ---
const GAN = ["甲", "乙", "丙", "丁", "戊", "己", "庚", "辛", "壬", "癸"];
const ZHI = ["子", "丑", "寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥"];

const GANZHI = [];
for (let i = 1; i <= 60; i++) {
    GANZHI.push(GAN[(i - 1) % 10] + ZHI[(i - 1) % 12]);
}

const ANIMAL_DATA = {
    1: { name: "オオカミ", keywords: ["独立独歩", "オンリーワン", "個性的", "マイペース"], description: "独自のこだわりと価値観を持ち、一人の時間を愛する独立独歩の性質。" },
    2: { name: "こじか", keywords: ["愛されキャラ", "純粋無垢", "人見知り", "甘え上手"], description: "純粋で繊細、誰からも愛される魅力を持ちながら、警戒心も併せ持つ繊細な性質。" },
    3: { name: "さる", keywords: ["活動的", "知性的", "ユーモア", "器用"], description: "頭の回転が速く、好奇心旺盛で何事も器用にこなす、無邪気でスマートな性質。" },
    4: { name: "チーター", keywords: ["超高速決断", "フットワーク", "チャレンジャー", "ポジティブ"], description: "瞬発力と行動力に優れ、目標に向かって迷わずスタートを切るポジティブな性質。" },
    5: { name: "黒ひょう", keywords: ["スマート", "おしゃれ", "正義感", "プライド"], description: "時代の先端を行くスマートさを好み、美意識が高く常にスマートでありたい性質。" },
    6: { name: "ライオン", keywords: ["完璧主義", "威厳", "プロ意識", "統率力"], description: "自分にも他人にも妥協を許さず、圧倒的なカリスマ性と高いプライドを持つ完璧主義。" },
    7: { name: "トラ", keywords: ["バランス感覚", "博愛主義", "堂々とした風格", "親分肌"], description: "どんな状況でも冷静沈着で安定感があり、周囲のバランスを整える堂々とした性質。" },
    8: { name: "たぬき", keywords: ["適応力", "愛嬌", "大器晩成", "補佐役"], description: "どのような環境や相手にも自然と合わせることができ、誰からも親しまれる愛嬌を持つ性質。" },
    9: { name: "コアラ", keywords: ["合理的", "ロマンチスト", "慎重派", "リフレッシュ重視"], description: "高い計算高さと合理性を持ちながら、夢想家な一面も持つ、オン・オフ의 切り替えの達人。" },
    10: { name: "ゾウ", keywords: ["黙々努力", "プロフェッショナル", "揺るぎない意志", "職人気質"], description: "何事も途中で投げ出さず、驚異的な粘り強さと集中力で最後までやり遂げる努力家。" },
    11: { name: "ひつじ", keywords: ["協調性", "客観的視点", "本音を隠す", "情報収集"], description: "和を尊び、周囲への配慮を怠らない一方で、鋭い観察眼と客観的な判断力を持つ性質。" },
    12: { name: "ペガサス", keywords: ["自由奔放", "天才的直感", "束縛を嫌う", "ミステリアス"], description: "枠にはまらないインスピレーションとカリスマ性を持ち、束縛を嫌う唯一無二の自由人。" }
};

const TSUUHOU_NAMES = {
    1: "比肩", 2: "劫財", 3: "食神", 4: "傷官", 5: "偏財",
    6: "正財", 7: "偏官", 8: "正官", 9: "偏印", 10: "印綬"
};

const JUUNI_UN_NAMES = {
    1: "胎", 2: "養", 3: "長生", 4: "沐浴", 5: "冠帯", 6: "建禄",
    7: "帝旺", 8: "衰", 9: "病", 10: "死", 11: "墓", 12: "絶"
};

const JUUNI_UN_MAP = {
    1: {1:4, 2:5, 3:6, 4:7, 5:8, 6:9, 7:10, 8:11, 9:12, 10:1, 11:2, 12:3},
    2: {1:9, 2:8, 3:7, 4:6, 5:5, 6:4, 7:3, 8:2, 9:1, 10:12, 11:11, 12:10},
    3: {1:1, 2:2, 3:3, 4:4, 5:5, 6:6, 7:7, 8:8, 9:9, 10:10, 11:11, 12:12},
    4: {1:12, 2:11, 3:10, 4:9, 5:8, 6:7, 7:6, 8:5, 9:4, 10:3, 11:2, 12:1},
    5: {1:1, 2:2, 3:3, 4:4, 5:5, 6:6, 7:7, 8:8, 9:9, 10:10, 11:11, 12:12},
    6: {1:12, 2:11, 3:10, 4:9, 5:8, 6:7, 7:6, 8:5, 9:4, 10:3, 11:2, 12:1},
    7: {1:10, 2:11, 3:12, 4:1, 5:2, 6:3, 7:4, 8:5, 9:6, 10:7, 11:8, 12:9},
    8: {1:3, 2:2, 3:1, 4:12, 5:11, 6:10, 7:9, 8:8, 9:7, 10:6, 11:5, 12:4},
    9: {1:7, 2:8, 3:9, 4:10, 5:11, 6:12, 7:1, 8:2, 9:3, 10:4, 11:5, 12:6},
    10: {1:6, 2:5, 3:4, 4:3, 5:2, 6:1, 7:12, 8:11, 9:10, 10:9, 11:8, 12:7}
};

// --- 2. Calculation Engine (Ported from main.py) ---

function getSetsuiriDay(year, month) {
    const calcYear = (month === 1 || month === 2) ? year - 1 : year;
    const constants = {
        1: [6.3811, 0.242778],  // 小寒
        2: [4.8693, 0.242713],  // 立春
        3: [6.3968, 0.242512],  // 啓蟄
        4: [5.6280, 0.242231],  // 清明
        5: [6.3771, 0.241945],  // 立夏
        6: [6.5733, 0.241731],  // 芒種
        7: [8.0091, 0.241642],  // 小暑
        8: [8.4102, 0.241703],  // 立秋
        9: [8.5186, 0.241898],  // 白露
        10: [9.1414, 0.242179], // 寒露
        11: [8.2396, 0.242469], // 立冬
        12: [7.9152, 0.242689]  // 大雪
    };
    const [D, A] = constants[month];
    const yearDiff = calcYear - 1900;
    return Math.floor(D + A * yearDiff - Math.floor(yearDiff / 4));
}

const BASE_DATE = new Date(2000, 0, 1); // Jan 1, 2000 (0-indexed month)
const BASE_IDX = 55; // 戊午

function getDayGanzhiIdx(year, month, day) {
    const targetDate = new Date(year, month - 1, day);
    const diffTime = targetDate - BASE_DATE;
    const deltaDays = Math.round(diffTime / (1000 * 60 * 60 * 24));
    let idx = (BASE_IDX - 1 + deltaDays) % 60;
    if (idx < 0) idx += 60;
    return idx + 1;
}

function getYearMonthGanzhiIdx(year, month, day) {
    const setsuDay = getSetsuiriDay(year, month);
    let calcMonth = month;
    let calcYear = year;
    
    if (day < setsuDay) {
        calcMonth = month - 1;
        if (calcMonth === 0) {
            calcMonth = 12;
            calcYear = year - 1;
        }
    }
    
    const ySetsu = (calcMonth === 1) ? calcYear - 1 : calcYear;
    const yearIdx = ((ySetsu - 4) % 60 + 60) % 60 + 1;
    
    const yearGanIdx = (yearIdx - 1) % 10 + 1;
    const startIdx = ((yearGanIdx - 1) % 5) * 12 + 3;
    const mOffset = (calcMonth - 2) % 12;
    const monthIdx = (startIdx - 1 + mOffset) % 60 + 1;
    
    return [yearIdx, monthIdx];
}

function getHourGanzhiIdx(dayGanzhiIdx, hour) {
    const hZhiIdx = Math.floor((hour + 1) / 2) % 12 + 1;
    const dayGanIdx = (dayGanzhiIdx - 1) % 10 + 1;
    const startIdx = ((dayGanIdx - 1) % 5) * 12 + 1;
    const hourIdx = (startIdx - 1 + (hZhiIdx - 1)) % 60 + 1;
    return hourIdx;
}

function getJuuniUn(ganIdx, zhiIdx) {
    return JUUNI_UN_MAP[ganIdx][zhiIdx];
}

function getTsuuhouIdx(dayGanIdx, targetGanIdx) {
    const fDay = Math.floor((dayGanIdx - 1) / 2);
    const yDay = (dayGanIdx - 1) % 2;
    
    const fTarget = Math.floor((targetGanIdx - 1) / 2);
    const yTarget = (targetGanIdx - 1) % 2;
    
    const diffF = (fTarget - fDay + 5) % 5;
    const sameYinYang = (yDay === yTarget);
    
    if (diffF === 0) {
        return sameYinYang ? 1 : 2;
    } else if (diffF === 1) {
        return sameYinYang ? 3 : 4;
    } else if (diffF === 2) {
        return sameYinYang ? 5 : 6;
    } else if (diffF === 3) {
        return sameYinYang ? 7 : 8;
    } else if (diffF === 4) {
        return sameYinYang ? 9 : 10;
    }
}

// Main diagnose handler replacing backend API call
function calculateDiagnosis(year, month, day, hour, minute, isTimeUnknown) {
    const calcHour = isTimeUnknown ? 12 : hour;
    
    const dayIdx = getDayGanzhiIdx(year, month, day);
    const [yearIdx, monthIdx] = getYearMonthGanzhiIdx(year, month, day);
    const hourIdx = getHourGanzhiIdx(dayIdx, calcHour);
    
    const yGanIdx = (yearIdx - 1) % 10 + 1;
    const yZhiIdx = (yearIdx - 1) % 12 + 1;
    
    const mGanIdx = (monthIdx - 1) % 10 + 1;
    const mZhiIdx = (monthIdx - 1) % 12 + 1;
    
    const dGanIdx = (dayIdx - 1) % 10 + 1;
    const dZhiIdx = (dayIdx - 1) % 12 + 1;
    
    const hGanIdx = (hourIdx - 1) % 10 + 1;
    const hZhiIdx = (hourIdx - 1) % 12 + 1;
    
    const yUn = getJuuniUn(dGanIdx, yZhiIdx);
    const mUn = getJuuniUn(dGanIdx, mZhiIdx);
    const dUn = getJuuniUn(dGanIdx, dZhiIdx);
    const hUn = getJuuniUn(dGanIdx, hZhiIdx);
    
    const hopeUn = getJuuniUn(mGanIdx, mZhiIdx); // Month-based
    
    const yTsuuhou = TSUUHOU_NAMES[getTsuuhouIdx(dGanIdx, yGanIdx)];
    const mTsuuhou = TSUUHOU_NAMES[getTsuuhouIdx(dGanIdx, mGanIdx)];
    const dTsuuhou = "比肩";
    const hTsuuhou = TSUUHOU_NAMES[getTsuuhouIdx(dGanIdx, hGanIdx)];
    
    // Mappings:
    // - 本質: 日柱十二運星 (dUn)
    // - 表面: 月柱十二運星 (mUn)
    // - 意思: 年柱十二運星 (yUn)
    // - 希望: 時柱十二運星 (hUn)
    // - 隠れ: 月柱本来の十二運星 (hopeUn)
    const roles = {
        honshitsu: ["本質", dUn, "日柱・十二運星"],
        hyoumen: ["表面", mUn, "月柱・十二運星"],
        ishi: ["意思", yUn, "年柱・十二運星"],
        kibou: ["希望", hUn, "時柱・十二運星"],
        kakure: ["隠れ", hopeUn, "月柱・月干基準の十二運星"]
    };
    
    const animalsRes = {};
    Object.keys(roles).forEach(key => {
        const [roleName, unVal, starSrc] = roles[key];
        const data = ANIMAL_DATA[unVal];
        const starStr = `${starSrc}「${JUUNI_UN_NAMES[unVal]}」`;
        animalsRes[key] = {
            role: roleName,
            animal_id: unVal,
            name: data.name,
            keywords: data.keywords,
            description: data.description,
            star_name: starStr
        };
    });
    
    const timeStr = isTimeUnknown ? "不明" : `${calcHour.toString().padStart(2, '0')}:${(minute || 0).toString().padStart(2, '0')}`;
    
    return {
        input_date: `${year}年${month}月${day}日`,
        input_time: timeStr,
        pillars: {
            year: { gan: GAN[yGanIdx - 1], zhi: ZHI[yZhiIdx - 1], ganzhi: GANZHI[yearIdx - 1], tsuuhou: yTsuuhou, juuni_un: JUUNI_UN_NAMES[yUn] },
            month: { gan: GAN[mGanIdx - 1], zhi: ZHI[mZhiIdx - 1], ganzhi: GANZHI[monthIdx - 1], tsuuhou: mTsuuhou, juuni_un: JUUNI_UN_NAMES[mUn] },
            day: { gan: GAN[dGanIdx - 1], zhi: ZHI[dZhiIdx - 1], ganzhi: GANZHI[dayIdx - 1], tsuuhou: dTsuuhou, juuni_un: JUUNI_UN_NAMES[dUn] },
            hour: { gan: GAN[hGanIdx - 1], zhi: ZHI[hZhiIdx - 1], ganzhi: GANZHI[hourIdx - 1], tsuuhou: hTsuuhou, juuni_un: JUUNI_UN_NAMES[hUn] }
        },
        animals: animalsRes
    };
}

// --- 3. Frontend UI Controller ---

document.addEventListener("DOMContentLoaded", () => {
    lucide.createIcons();

    // DOM Elements
    const diagnoseForm = document.getElementById("diagnose-form");
    const birthDateInput = document.getElementById("birth-date");
    const birthHourSelect = document.getElementById("birth-hour");
    const birthMinuteSelect = document.getElementById("birth-minute");
    const timeUnknownCheckbox = document.getElementById("time-unknown");
    const timePickerWrapper = document.getElementById("time-picker-wrapper");
    const timeHint = document.getElementById("time-hint");

    const heroSection = document.getElementById("hero-section");
    const inputSection = document.getElementById("input-section");
    const resultSection = document.getElementById("result-section");
    const resultSubtitle = document.getElementById("result-subtitle");
    const animalCardsContainer = document.getElementById("animal-cards-container");
    const pillarTableBody = document.getElementById("pillar-table-body");
    const resetBtn = document.getElementById("reset-btn");

    // Toggle Birth Time inputs based on checkbox
    timeUnknownCheckbox.addEventListener("change", (e) => {
        const isChecked = e.target.checked;
        birthHourSelect.disabled = isChecked;
        birthMinuteSelect.disabled = isChecked;
        
        if (isChecked) {
            timePickerWrapper.classList.add("opacity-30", "pointer-events-none");
            birthHourSelect.removeAttribute("required");
            birthMinuteSelect.removeAttribute("required");
            timeHint.textContent = "※ 「隠れ」の算出に正午（12:00 午の刻）を基準として使用します。";
        } else {
            timePickerWrapper.classList.remove("opacity-30", "pointer-events-none");
            timeHint.textContent = "※ 出生時間が不明な場合は「隠れ」の算出に標準的な正午（12:00）を用います。";
        }
    });

    // Form Submission
    diagnoseForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const dateValue = birthDateInput.value;
        if (!dateValue) return;

        const [year, month, day] = dateValue.split("-").map(Number);
        const isTimeUnknown = timeUnknownCheckbox.checked;

        let hour = null;
        let minute = null;

        if (!isTimeUnknown) {
            hour = birthHourSelect.value !== "" ? Number(birthHourSelect.value) : null;
            minute = birthMinuteSelect.value !== "" ? Number(birthMinuteSelect.value) : null;
            
            if (hour === null || minute === null) {
                alert("出生時間を選択するか、「出生時間を伏せる」にチェックを入れてください。");
                return;
            }
        }

        // Show loading state
        const submitBtn = diagnoseForm.querySelector("button[type='submit']");
        const originalBtnText = submitBtn.textContent;
        submitBtn.textContent = "解析中...";
        submitBtn.disabled = true;

        // Perform calculation instantly on client-side
        setTimeout(() => {
            try {
                const result = calculateDiagnosis(year, month, day, hour, minute, isTimeUnknown);
                renderResults(result);

                // Hide Input, Show Results
                heroSection.classList.add("hidden");
                inputSection.classList.add("hidden");
                resultSection.classList.remove("hidden");
                
                window.scrollTo({ top: 0, behavior: 'smooth' });

            } catch (err) {
                alert("解析中にエラーが発生しました: " + err.message);
                console.error(err);
            } finally {
                submitBtn.textContent = originalBtnText;
                submitBtn.disabled = false;
            }
        }, 300); // Small delay for visual loading effect
    });

    // Reset button
    resetBtn.addEventListener("click", () => {
        diagnoseForm.reset();
        timeUnknownCheckbox.checked = false;
        timeUnknownCheckbox.dispatchEvent(new Event("change"));
        
        resultSection.classList.add("hidden");
        heroSection.classList.remove("hidden");
        inputSection.classList.remove("hidden");
        
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    function renderResults(data) {
        resultSubtitle.textContent = `生年月日: ${data.input_date}  時刻: ${data.input_time}`;

        const roleAccentClasses = {
            honshitsu: { titleBg: "text-gold bg-gold/5 border-gold/20", starText: "text-gold-light", cardBorder: "hover:border-gold/30" },
            hyoumen: { titleBg: "text-blue-300 bg-blue-500/5 border-blue-500/10", starText: "text-blue-300", cardBorder: "hover:border-blue-500/20" },
            ishi: { titleBg: "text-amber-400 bg-amber-500/5 border-amber-500/10", starText: "text-amber-300", cardBorder: "hover:border-amber-500/20" },
            kibou: { titleBg: "text-teal-300 bg-teal-500/5 border-teal-500/10", starText: "text-teal-200", cardBorder: "hover:border-teal-500/20" },
            kakure: { titleBg: "text-purple-300 bg-purple-500/5 border-purple-500/10", starText: "text-purple-200", cardBorder: "hover:border-purple-500/20" }
        };

        animalCardsContainer.innerHTML = "";
        const roleKeys = ["honshitsu", "hyoumen", "ishi", "kibou", "kakure"];
        
        roleKeys.forEach((key) => {
            const animal = data.animals[key];
            const accents = roleAccentClasses[key];
            const keywordBadges = animal.keywords.map(kw => 
                `<span class="text-[10px] border border-white/5 bg-white/[0.02] text-white/60 px-2 py-0.5 rounded">${kw}</span>`
            ).join("");

            const cardHtml = `
                <div class="stagger-card glass-panel luxury-glow rounded-xl p-6 flex flex-col justify-between space-y-6 transition-all duration-500 ${accents.cardBorder}">
                    <div class="space-y-4">
                        <div class="flex justify-between items-center">
                            <span class="text-xs tracking-widest font-serif border px-3 py-1 rounded-full ${accents.titleBg}">
                                【${animal.role}】
                            </span>
                        </div>
                        <div class="space-y-1">
                            <h4 class="font-serif text-2xl font-light text-slate-100 tracking-wider">${animal.name}</h4>
                            <p class="text-[10px] ${accents.starText} font-light">${animal.star_name}</p>
                        </div>
                        <p class="text-xs text-white/50 leading-relaxed font-light">
                            ${animal.description}
                        </p>
                    </div>
                    <div class="flex flex-wrap gap-1.5 pt-3 border-t border-white/5">
                        ${keywordBadges}
                    </div>
                </div>
            `;
            animalCardsContainer.insertAdjacentHTML("beforeend", cardHtml);
        });

        // Render Four Pillars Table
        pillarTableBody.innerHTML = "";
        const pillars = ["year", "month", "day", "hour"];
        const rows = [
            { label: "天干 <span class='block text-[9px] text-white/30'>（精神・対外）</span>", key: "gan", class: "text-gold font-normal" },
            { label: "地支 <span class='block text-[9px] text-white/30'>（行動・現実）</span>", key: "zhi", class: "text-gold font-normal" },
            { label: "干支 <span class='block text-[9px] text-white/30'>（60分類）</span>", key: "ganzhi", class: "text-slate-200" },
            { label: "通変星 <span class='block text-[9px] text-white/30'>（才能・本能）</span>", key: "tsuuhou", class: "text-amber-200" },
            { label: "十二運星 <span class='block text-[9px] text-white/30'>（エネルギー）</span>", key: "juuni_un", class: "text-teal-200" }
        ];

        rows.forEach(row => {
            let rowHtml = `<tr class="hover:bg-white/[0.01] transition-colors"><td class="py-4 px-4 text-left text-xs text-white/60 font-light border-r border-white/5">${row.label}</td>`;
            
            pillars.forEach(p => {
                const pInfo = data.pillars[p];
                let val = pInfo[row.key] || "—";
                
                if (p === "hour" && data.input_time === "不明" && (row.key === "tsuuhou" || row.key === "ganzhi" || row.key === "gan" || row.key === "zhi")) {
                    val = "—";
                }
                
                rowHtml += `<td class="py-4 px-4 ${row.class} text-sm font-light">${val}</td>`;
            });
            
            rowHtml += `</tr>`;
            pillarTableBody.insertAdjacentHTML("beforeend", rowHtml);
        });

        lucide.createIcons();
    }
});
