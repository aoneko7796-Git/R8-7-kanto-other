const APP_TITLE = "7月6日実施　関東運輸局（その他の地域）個人タクシー法令試験問題";
const TOTAL_QUESTIONS = 40;
const PASS_RATE = 90;
const STORAGE_KEY = "kanto_other_region_hourei_quiz_20260706_answers_v1";

const trueFalseQuestions = [
  { number: 1, text: "「再発防止対策」は、事業用自動車に係る事故が発生した場合に記録しなければならない事項の１つです。", answer: "〇" },
  { number: 2, text: "個人タクシー事業者が認可を受けている運賃及び料金を変更しようとする場合の認可申請書には、変更を必要とする理由を記載しなければなりません。", answer: "〇" },
  { number: 3, text: "個人タクシー事業者の「輸送実績報告書」は、前年４月１日から３月３１日の１年間の実働日数、走行キロ、運送回数等を報告するものです。", answer: "〇" },
  { number: 4, text: "一般乗用旅客自動車運送事業者が事業を廃止をしたときは、その日から３０日以内に届出をしなければなりません。", answer: "×" },
  { number: 5, text: "個人タクシー事業者は、旅客を運送中に運行を中断したときは、当該旅客を出発地まで送還するなどの適切な処置により旅客を保護しなければなりません。", answer: "〇" },
  { number: 6, text: "自動車事故報告規則に規定する自動車事故報告書の事故の種類区分における「踏切」とは、当該自動車が踏切において、自動車と衝突し、又は接触したときをいいます。", answer: "×" },
  { number: 7, text: "一般乗用旅客自動車運送事業の事業計画には、事故の場合の処置について、明確に定めなければなりません。", answer: "×" },
  { number: 8, text: "道路運送車両法において、旅客自動車運送事業者は、事業用自動車の自動車検査証の写しを営業所に掲示する義務があります。", answer: "×" },
  { number: 9, text: "一般乗用旅客自動車運送事業標準運送約款において、一般乗用旅客自動車運送事業者は、道路の損壊により、輸送の安全の確保のため一時的に運行中止その他の措置をしたとき、これによって旅客が受けた損害を賠償する責任は負うものと定められています。", answer: "×" },
  { number: 10, text: "個人タクシー事業者は、旅客との間に運賃又は料金に関する特約がある場合に限り、旅客に対し、収受した運賃又は料金の割戻しをすることができます。", answer: "×" },
  { number: 11, text: "道路運送法に規定されている一般乗用旅客自動車運送事業の経営許可申請書の事業計画には、自動車車庫の位置及び収容能力等を記載することになっていますが、営業区域については記載する必要はありません。", answer: "×" },
  { number: 12, text: "一般乗用旅客自動車運送事業者は、事業用自動車に運賃及び料金に関する事項を公衆及び事業用自動車を利用する旅客に見やすいように表示しなければなりません。", answer: "〇" },
  { number: 13, text: "個人タクシー事業者が許可期限を更新しようとする場合、当該許可期限の満了後１月以内に更新申請書を提出しなければなりません。", answer: "×" },
  { number: 14, text: "時間距離併用制運賃は、一定速度以下の走行速度になった場合の運送に要した時間を加算距離に換算し、距離制メーターに併算します。", answer: "〇" },
  { number: 15, text: "個人タクシー事業者は、過労防止のため、乗務時間について予め管轄の運輸支局長に報告しなければなりません。", answer: "×" },
  { number: 16, text: "一般乗用旅客自動車運送事業者が道路運送法に基づく命令に違反したときは、許可を取り消されることがあります。", answer: "〇" },
  { number: 17, text: "地理不案内な場所を空車走行する場合、タクシー運転者には、「回送板」の掲出が義務付けられています。", answer: "×" },
  { number: 18, text: "自動車点検基準に規定する日常点検基準においては、タクシーのウィンド・ウォッシャ及びワイパーについては、走行距離、運行時の状態等から判断した適切な時期に行えばよいこととなっています。", answer: "〇" },
  { number: 19, text: "一般旅客自動車運送事業の譲渡及び譲受が終了した場合、その旨を届け出なければなりませんが、個人タクシー事業には適用されません。", answer: "×" },
  { number: 20, text: "旅客自動車運送事業者は、旅客の現在する事業用自動車では、危険物（旅客自動車運送事業運輸規則で規定されているもの）を運搬してはなりません。", answer: "〇" },
  { number: 21, text: "個人タクシー事業者が、１個の契約により営業区域内で乗車した３人の旅客のうち、１人を営業区域内で下車させ、残りの２人を営業区域外の別々の場所で下車させる運送行為は、道路運送法違反ではありません。", answer: "〇" },
  { number: 22, text: "一般旅客自動車運送事業者は、旅客自動車運送事業等報告規則の規定により「事業報告書」及び「輸送実績報告書」を提出しなければなりませんが、個人タクシー事業者は「輸送実績報告書」のみ提出すればよいことになっています。", answer: "×" },
  { number: 23, text: "旅客自動車運送事業者は、事業用自動車に応急修理のために必要な器具及び部品を備えなければ、当該事業用自動車を旅客の運送の用に供してはなりませんが、運送の途中において当該事業用自動車に故障が発生した場合に、これらの器具及び部品を容易に供給することができるときは、当該事業用自動車を旅客の運送の用に供することができます。", answer: "〇" },
  { number: 24, text: "個人タクシー事業者が個人タクシー事業者乗務証を失ったときは、その再交付を受けることができますが、その後、失った個人タクシー事業者乗務証を発見したときには、直ちに本人が破棄しなければなりません。", answer: "×" },
  { number: 25, text: "旅客自動車運送事業者は、旅客の運送中に天災その他の事故により当該旅客に死傷者のあるときは、すみやかに応急手当をした場合、保護する必要はありません。", answer: "×" },
  { number: 26, text: "タクシーの運賃料金メーター器が故障したため新しいメーター器に変更する場合、運賃及び料金の変更認可の手続きは必要ありません。", answer: "〇" },
  { number: 27, text: "一般乗用旅客自動車運送事業の運賃の種類は、距離制運賃、時間制運賃、定額運賃、事前確定運賃とされています。", answer: "〇" },
  { number: 28, text: "道路運送法に規定する一般旅客自動車運送事業の譲渡及び譲受の手続きを行う場合、その申請書には譲渡及び譲受価格の明細書を添付する必要がありません。", answer: "×" },
  { number: 29, text: "個人タクシー事業者は、運行の業務に従事した事業用自動車の走行距離計に表示されている業務の開始時及び終了時における走行距離の積算キロ数を、業務記録に記録しなければなりません。", answer: "〇" },
  { number: 30, text: "道路運送法には運送の引受義務が規定されていますが、個人タクシー事業者は認可を受けている運送約款によらない運送の申込みを受けた場合であっても、当該運送の引受けを拒絶することができません。", answer: "×" },
  { number: 31, text: "事業用自動車の使用者又は当該自動車を運行する者は、一日一回運行開始前に自動車を点検する義務があります。", answer: "〇" },
  { number: 32, text: "個人タクシー事業者は、氏名及び住所を明らかにした者から旅客に対する取扱いその他運輸に関して苦情の申出を受け付けた場合、一定の事項を記録し、かつ、その記録を半年間保存しなければならないことが定められています。", answer: "×" },
  { number: 33, text: "運送約款に定める事項の１つとして、運賃及び料金の収受又は払戻しに関する事項があります。", answer: "〇" },
  { number: 34, text: "運転者が交通状況を確認するために必要な視野が確保できていると考えられる場合であっても、自動車の前面ガラスに貼り付けられるものには制限があります。", answer: "〇" },
  { number: 35, text: "身体障害者補助犬法（平成14年法律第49号）に規定する身体障害者補助犬と同等の能力を有すると認められる犬をタクシー車内に持ち込む旅客に対しては、運送の引受けを拒絶することができます。", answer: "×" }
];

const wordBank = [
  { code: "ア", word: "輸送の安全" },
  { code: "イ", word: "変更" },
  { code: "ウ", word: "旅客" },
  { code: "エ", word: "公衆の利便" },
  { code: "オ", word: "経営" },
  { code: "カ", word: "健全な発達" },
  { code: "キ", word: "是正" },
  { code: "ク", word: "運転者" },
  { code: "ケ", word: "公共の福祉" },
  { code: "コ", word: "競争" }
];

const fillQuestions = [
  { number: 36, answer: "エ" },
  { number: 37, answer: "カ" },
  { number: 38, answer: "コ" },
  { number: 39, answer: "ウ" },
  { number: 40, answer: "イ" }
];

const articleHtml = `
  <p class="law-name">（道路運送法）</p>
  <p>第三十条　一般旅客自動車運送事業者は、旅客に対し、不当な運送条件によることを求め、その他 <span id="blank-36"></span> を阻害する行為をしてはならない。</p>
  <p>２　一般旅客自動車運送事業者は、一般旅客自動車運送事業の <span id="blank-37"></span> を阻害する結果を生ずるような <span id="blank-38"></span> をしてはならない。</p>
  <p>３　一般旅客自動車運送事業者は、特定の <span id="blank-39"></span> に対し、不当な差別的取扱いをしてはならない。</p>
  <p>４　国土交通大臣は、前三項に規定する行為があるときは、一般旅客自動車運送事業者に対し、当該行為の停止又は <span id="blank-40"></span> を命ずることができる。</p>
`;

let answers = {};
let graded = false;

const app = document.getElementById("app");
const resultArea = document.getElementById("resultArea");

function loadAnswers() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    answers = raw ? JSON.parse(raw) : {};
  } catch (error) {
    answers = {};
  }
}

function saveAnswers() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(answers));
}

function getWord(code) {
  const item = wordBank.find((entry) => entry.code === code);
  return item ? `${item.code}　${item.word}` : code;
}

function setAnswer(number, value) {
  answers[number] = value;
  saveAnswers();
  graded = false;
  render();
}

function render() {
  app.innerHTML = "";
  resultArea.innerHTML = "";

  const title = document.getElementById("pageTitle");
  if (title) title.textContent = APP_TITLE;

  const q1Section = document.createElement("section");
  q1Section.className = "section-card";
  q1Section.innerHTML = `
    <h2>Ⅰ　〇×問題</h2>
    <p class="section-lead">次の１から３５までの文章で正しいものには〇印を、誤っているものには×印を選んでください。</p>
  `;

  trueFalseQuestions.forEach((question) => {
    const selected = answers[question.number] || "";
    const questionEl = document.createElement("article");
    questionEl.className = "question-card";
    questionEl.innerHTML = `
      <div class="question-head"><span class="number">${question.number}</span></div>
      <p class="question-text">${escapeHtml(question.text)}</p>
      <div class="choice-row" role="group" aria-label="第${question.number}問の回答">
        ${renderTFButton(question, "〇", selected)}
        ${renderTFButton(question, "×", selected)}
      </div>
      <div class="answer-note" id="note-${question.number}"></div>
    `;
    q1Section.appendChild(questionEl);
  });

  const q2Section = document.createElement("section");
  q2Section.className = "section-card";
  q2Section.innerHTML = `
    <h2>Ⅱ　語群選択問題</h2>
    <p class="section-lead">次の条文の３６から４０までの（　）内に入る正しい字句を下欄から選び、その記号を選んでください。</p>
    <div class="article-box">${articleHtml}</div>
    <div class="word-bank">
      ${wordBank.map((item) => `<div><strong>${item.code}</strong>　${item.word}</div>`).join("")}
    </div>
    <div class="answer-note" id="fillNotes"></div>
  `;

  app.appendChild(q1Section);
  app.appendChild(q2Section);

  fillQuestions.forEach((question) => {
    const target = document.getElementById(`blank-${question.number}`);
    if (target) {
      target.appendChild(createSelect(question));
    }
  });

  const controlSection = document.createElement("section");
  controlSection.className = "bottom-actions";
  controlSection.innerHTML = `
    <button type="button" class="primary-button" id="gradeButton">採点する</button>
    <button type="button" class="secondary-button" id="resetButton">やり直す</button>
  `;
  app.appendChild(controlSection);

  bindEvents();
  if (graded) showResults();
}

function renderTFButton(question, value, selected) {
  const isSelected = selected === value;
  let className = "choice-button";
  if (isSelected) className += " selected";
  if (graded) {
    if (value === question.answer) className += " correct-choice";
    if (isSelected && selected !== question.answer) className += " wrong-choice";
  }
  return `<button type="button" class="${className}" data-number="${question.number}" data-value="${value}" aria-pressed="${isSelected}">${value}</button>`;
}

function createSelect(question) {
  const select = document.createElement("select");
  select.className = "blank-select";
  select.dataset.number = String(question.number);
  select.ariaLabel = `第${question.number}問`;

  const placeholder = document.createElement("option");
  placeholder.value = "";
  placeholder.textContent = "選択してください";
  select.appendChild(placeholder);

  wordBank.forEach((item) => {
    const option = document.createElement("option");
    option.value = item.code;
    option.textContent = `${item.code}　${item.word}`;
    select.appendChild(option);
  });

  select.value = answers[question.number] || "";

  if (graded) {
    if (answers[question.number] === question.answer) {
      select.classList.add("select-correct");
    } else if (answers[question.number]) {
      select.classList.add("select-wrong");
    }
  }

  return select;
}

function bindEvents() {
  document.querySelectorAll(".choice-button").forEach((button) => {
    button.addEventListener("click", () => {
      setAnswer(button.dataset.number, button.dataset.value);
    });
  });

  document.querySelectorAll(".blank-select").forEach((select) => {
    select.addEventListener("change", () => {
      setAnswer(select.dataset.number, select.value);
    });
  });

  const gradeButton = document.getElementById("gradeButton");
  if (gradeButton) {
    gradeButton.addEventListener("click", () => {
      graded = true;
      render();
      window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
    });
  }

  const resetButton = document.getElementById("resetButton");
  if (resetButton) {
    resetButton.addEventListener("click", resetQuiz);
  }
}

function showResults() {
  let correctCount = 0;
  const allQuestions = [...trueFalseQuestions, ...fillQuestions];

  allQuestions.forEach((question) => {
    if (answers[question.number] === question.answer) correctCount += 1;
  });

  const rate = Math.round((correctCount / TOTAL_QUESTIONS) * 1000) / 10;
  let message = "さらなる努力を！";
  let resultClass = "result-fail";
  if (correctCount === TOTAL_QUESTIONS) {
    message = "完璧です！　満点おめでとうございます！";
    resultClass = "result-perfect";
  } else if (rate >= PASS_RATE) {
    message = "合格圏内です！　満点めざしてがんばりましょう！";
    resultClass = "result-pass";
  }

  resultArea.innerHTML = `
    <section class="result-card ${resultClass}">
      <h2>採点結果</h2>
      <p class="score">${correctCount} / ${TOTAL_QUESTIONS}問正解　正答率 ${rate}%</p>
      <p class="result-message">${message}</p>
    </section>
  `;

  trueFalseQuestions.forEach((question) => {
    const note = document.getElementById(`note-${question.number}`);
    if (!note) return;
    const userAnswer = answers[question.number] || "未回答";
    const ok = userAnswer === question.answer;
    note.innerHTML = `<span class="${ok ? "note-ok" : "note-ng"}">${ok ? "正解" : "不正解"}</span>　あなたの回答：${userAnswer}　正答：${question.answer}`;
  });

  const fillNotes = document.getElementById("fillNotes");
  if (fillNotes) {
    fillNotes.innerHTML = fillQuestions.map((question) => {
      const userAnswer = answers[question.number] || "未回答";
      const ok = userAnswer === question.answer;
      return `<div><span class="${ok ? "note-ok" : "note-ng"}">${question.number}　${ok ? "正解" : "不正解"}</span>　あなたの回答：${userAnswer === "未回答" ? userAnswer : getWord(userAnswer)}　正答：${getWord(question.answer)}</div>`;
    }).join("");
  }
}

function resetQuiz() {
  answers = {};
  graded = false;
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    // localStorageが使えない環境でも画面上のリセットを優先します。
  }
  resultArea.innerHTML = "";
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function escapeHtml(str) {
  return str.replace(/[&<>"]/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;"
  }[char]));
}

loadAnswers();
render();

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js").catch(() => {
      // GitHub Pages以外のローカル確認などで登録できない場合は無視します。
    });
  });
}
