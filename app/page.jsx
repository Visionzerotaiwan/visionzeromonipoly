"use client";

import React, { useMemo, useState } from "react";

const questionCards = [
  {
    "id": 1,
    "type": "是非題",
    "title": "Q1",
    "question": "車禍都是無法避免的「意外」。\n\n○ 對　╳ 錯",
    "answer": "答案：錯\n\n重點：很多車禍可以預防。\n\n小提醒：很多車禍可以透過道路設計、降低車速和改善駕駛行為來預防。\n\n答對 +2 分；答錯不扣分，停留原地。",
    "points": "+2分"
  },
  {
    "id": 2,
    "type": "是非題",
    "title": "Q2",
    "question": "交通零死亡願景，就是要禁止所有人開車。\n\n○ 對　╳ 錯",
    "answer": "答案：錯\n\n重點：目標是零重傷、零死亡。\n\n小提醒：交通零死亡願景的目標，是讓每個人使用道路時都不會重傷或死亡。\n\n答對 +2 分；答錯不扣分，停留原地。",
    "points": "+2分"
  },
  {
    "id": 3,
    "type": "是非題",
    "title": "Q3",
    "question": "再厲害的司機，也可能會犯錯。\n\n○ 對　╳ 錯",
    "answer": "答案：對\n\n重點：人會犯錯，設計要能保護人。\n\n小提醒：道路設計應該降低人為錯誤造成的傷害，不能只靠駕駛小心。\n\n答對 +2 分；答錯不扣分，停留原地。",
    "points": "+2分"
  },
  {
    "id": 4,
    "type": "是非題",
    "title": "Q4",
    "question": "學校附近只要畫上「30」，車子就一定會變慢。\n\n○ 對　╳ 錯",
    "answer": "答案：錯\n\n重點：只靠標字效果有限。\n\n小提醒：還需要縮窄車道、減速平台、行人優先區等設計，讓車輛自然放慢。\n\n答對 +2 分；答錯不扣分，停留原地。",
    "points": "+2分"
  },
  {
    "id": 5,
    "type": "是非題",
    "title": "Q5",
    "question": "馬路越寬，通常會讓車開得更慢。\n\n○ 對　╳ 錯",
    "answer": "答案：錯\n\n重點：太寬的道路容易讓車變快。\n\n小提醒：道路太寬時，駕駛容易不自覺加速。\n\n答對 +2 分；答錯不扣分，停留原地。",
    "points": "+2分"
  },
  {
    "id": 6,
    "type": "是非題",
    "title": "Q6",
    "question": "真正的交通平權，也包含讓不開車的人安全移動。\n\n○ 對　╳ 錯",
    "answer": "答案：對\n\n重點：不開車的人也有移動權。\n\n小提醒：每個人都可能是行人，道路不應只服務汽機車。\n\n答對 +2 分；答錯不扣分，停留原地。",
    "points": "+2分"
  },
  {
    "id": 7,
    "type": "是非題",
    "title": "Q7",
    "question": "彎曲的車道設計，可以讓車輛自然減速。\n\n○ 對　╳ 錯",
    "answer": "答案：對\n\n重點：道路形狀會影響車速。\n\n小提醒：減速彎會讓駕駛放慢速度，提升行人安全。\n\n答對 +2 分；答錯不扣分，停留原地。",
    "points": "+2分"
  },
  {
    "id": 8,
    "type": "是非題",
    "title": "Q8",
    "question": "減少車禍，也能減少醫療、警消和救護資源的負擔。\n\n○ 對　╳ 錯",
    "answer": "答案：對\n\n重點：交通安全也能降低社會成本。\n\n小提醒：車禍會消耗醫療、警察、消防與救護資源。\n\n答對 +2 分；答錯不扣分，停留原地。",
    "points": "+2分"
  },
  {
    "id": 9,
    "type": "是非題",
    "title": "Q9",
    "question": "在行人優先的街道，車速可以降到很慢，例如時速 15 公里。\n\n○ 對　╳ 錯",
    "answer": "答案：對\n\n重點：行人優先區可以讓車輛慢行。\n\n小提醒：在共享街道或兒童友善街道，低速能讓人更安心活動。\n\n答對 +2 分；答錯不扣分，停留原地。",
    "points": "+2分"
  },
  {
    "id": 10,
    "type": "是非題",
    "title": "Q10",
    "question": "把部分車道空間改成樹蔭和人行道，可以讓走路更涼快。\n\n○ 對　╳ 錯",
    "answer": "答案：對\n\n重點：道路空間也會影響城市溫度。\n\n小提醒：樹蔭能降溫，也能讓街道更適合步行。\n\n答對 +2 分；答錯不扣分，停留原地。",
    "points": "+2分"
  },
  {
    "id": 11,
    "type": "是非題",
    "title": "Q11",
    "question": "一直拓寬馬路，可以永久解決塞車。\n\n○ 對　╳ 錯",
    "answer": "答案：錯\n\n重點：路越寬，不一定越順。\n\n小提醒：路變寬可能吸引更多人開車，最後又塞回來，這叫誘發需求。\n\n答對 +2 分；答錯不扣分，停留原地。",
    "points": "+2分"
  },
  {
    "id": 12,
    "type": "是非題",
    "title": "Q12",
    "question": "高齡者過馬路危險，只要多處罰他們就能解決。\n\n○ 對　╳ 錯",
    "answer": "答案：錯\n\n重點：改善道路設計更重要。\n\n小提醒：更需要改善綠燈秒數、路口大小、庇護島和視線設計。\n\n答對 +2 分；答錯不扣分，停留原地。",
    "points": "+2分"
  },
  {
    "id": 13,
    "type": "選擇題",
    "title": "Q13",
    "question": "交通零死亡願景的目標是什麼？\n\nA. 讓車子越開越快\nB. 沒有人因道路而重傷或死亡\nC. 大家都不要出門",
    "answer": "答案：B\n\n重點：道路應該保護生命。\n\n小提醒：交通零死亡願景重視的是生命安全，讓每個人都能安全使用道路。\n\n答對 +3 分；答錯不扣分，停留原地。",
    "points": "+3分"
  },
  {
    "id": 14,
    "type": "選擇題",
    "title": "Q14",
    "question": "保護行人時，常見的市區安全速限目標是多少？\n\nA. 30 公里\nB. 60 公里\nC. 100 公里",
    "answer": "答案：A\n\n重點：車速越低，傷害通常越小。\n\n小提醒：車速越低，行人被撞時的傷害通常越小。\n\n答對 +3 分；答錯不扣分，停留原地。",
    "points": "+3分"
  },
  {
    "id": 15,
    "type": "選擇題",
    "title": "Q15",
    "question": "誰是路上最需要被保護的脆弱用路人？\n\nA. 大卡車駕駛\nB. 跑車駕駛\nC. 兒童、長輩、輪椅使用者",
    "answer": "答案：C\n\n重點：脆弱用路人需要更多保護。\n\n小提醒：這些人在路上更容易受到傷害，道路設計必須考慮他們的需求。\n\n答對 +3 分；答錯不扣分，停留原地。",
    "points": "+3分"
  },
  {
    "id": 16,
    "type": "選擇題",
    "title": "Q16",
    "question": "市區車速降低，可能帶來什麼好處？\n\nA. 街道更安全、更安靜\nB. 空氣一定變更糟\nC. 大家一定會遲到",
    "answer": "答案：A\n\n重點：慢一點，街道更適合生活。\n\n小提醒：車速降低能減少事故嚴重性，也能讓街道更適合生活。\n\n答對 +3 分；答錯不扣分，停留原地。",
    "points": "+3分"
  },
  {
    "id": 17,
    "type": "選擇題",
    "title": "Q17",
    "question": "人本交通最重視什麼？\n\nA. 車子好不好開\nB. 人的安全和需求\nC. 馬路蓋得多不多",
    "answer": "答案：B\n\n重點：道路要優先考量人。\n\n小提醒：道路是人生活的一部分，應該優先考量人的安全。\n\n答對 +3 分；答錯不扣分，停留原地。",
    "points": "+3分"
  },
  {
    "id": 18,
    "type": "選擇題",
    "title": "Q18",
    "question": "斑馬線做得跟人行道一樣高，主要是為了什麼？\n\nA. 讓路看起來比較酷\nB. 讓車輛經過時減速\nC. 讓車子飛起來",
    "answer": "答案：B\n\n重點：抬升行穿線能讓車自然減速。\n\n小提醒：這種設計叫抬升行穿線，可以讓車輛自然放慢速度。\n\n答對 +3 分；答錯不扣分，停留原地。",
    "points": "+3分"
  },
  {
    "id": 19,
    "type": "選擇題",
    "title": "Q19",
    "question": "為什麼路口附近不該停車？\n\nA. 車子會太累\nB. 會擋住視線，看不到行人\nC. 讓警察沒地方站",
    "answer": "答案：B\n\n重點：路口需要互相看得見。\n\n小提醒：路口淨空能讓駕駛和行人互相看見，對小朋友尤其重要。\n\n答對 +3 分；答錯不扣分，停留原地。",
    "points": "+3分"
  },
  {
    "id": 20,
    "type": "選擇題",
    "title": "Q20",
    "question": "哪一種設計最不友善高齡者？\n\nA. 斑馬線退縮\nB. 行人庇護島\nC. 把紅綠燈字變小",
    "answer": "答案：C\n\n重點：標示要更清楚，不能更難看。\n\n小提醒：高齡友善設計應該讓標示更清楚、穿越距離更短。\n\n答對 +3 分；答錯不扣分，停留原地。",
    "points": "+3分"
  },
  {
    "id": 21,
    "type": "選擇題",
    "title": "Q21",
    "question": "減少交通碳排，最根本的方法是什麼？\n\nA. 只換電動車，繼續蓋高速公路\nB. 讓步行、單車和大眾運輸更方便\nC. 每天只能出門一次",
    "answer": "答案：B\n\n重點：改變移動方式才是關鍵。\n\n小提醒：讓步行、單車與大眾運輸更方便，能同時減少碳排、塞車和道路空間壓力。\n\n答對 +3 分；答錯不扣分，停留原地。",
    "points": "+3分"
  },
  {
    "id": 22,
    "type": "選擇題",
    "title": "Q22",
    "question": "為什麼很多街道車道很寬，人行道卻很窄？\n\nA. 法律說車比較尊貴\nB. 過去規劃太重視車流\nC. 喜歡走路的人很少",
    "answer": "答案：B\n\n重點：城市曾經太重視車流效率。\n\n小提醒：過去城市常以車流效率為主，現在需要重新分配道路空間。\n\n答對 +3 分；答錯不扣分，停留原地。",
    "points": "+3分"
  },
  {
    "id": 23,
    "type": "選擇題",
    "title": "Q23",
    "question": "晚上走在沒有路燈、沒有人行道的路邊，最根本的改善是什麼？\n\nA. 規定大家只能穿亮色衣服\nB. 建安全明亮的人行道\nC. 天黑後禁止行人出門",
    "answer": "答案：B\n\n重點：行人需要安全通行空間。\n\n小提醒：行人需要安全通行空間，不能只把責任推給行人自己。\n\n答對 +3 分；答錯不扣分，停留原地。",
    "points": "+3分"
  },
  {
    "id": 24,
    "type": "選擇題",
    "title": "Q24",
    "question": "街道除了讓車通過，也應該是什麼？\n\nA. 免費停車場\nB. 人們生活交流的公共空間\nC. 賽車練習場",
    "answer": "答案：B\n\n重點：街道也是公共生活空間。\n\n小提醒：街道也是城市生活的一部分，可以散步、買東西、和鄰居互動。\n\n答對 +3 分；答錯不扣分，停留原地。",
    "points": "+3分"
  },
  {
    "id": 25,
    "type": "選擇題",
    "title": "Q25",
    "question": "看到騎樓被機車或雜物擋住，會影響誰？\n\nA. 所有需要通過這裡的人\nB. 只有開車的人\nC. 沒有人會受影響",
    "answer": "答案：A\n\n重點：障礙會影響所有通行者。\n\n小提醒：騎樓和人行道如果被占用，所有行人都會被迫繞路；對輪椅使用者、推嬰兒車者、高齡者來說，影響會更嚴重，甚至可能完全無法通過。\n\n答對 +3 分；答錯不扣分，停留原地。",
    "points": "+3分"
  }
];
const fateCards = [
  {
    "id": 101,
    "type": "命運卡",
    "title": "命運 1",
    "question": "過馬路被闖紅燈的駕駛撞到",
    "answer": "扣 2 分。\n\n提醒：駕駛闖紅燈會嚴重威脅行人安全。",
    "points": "-2分"
  },
  {
    "id": 102,
    "type": "命運卡",
    "title": "命運 2",
    "question": "開車闖紅燈違規",
    "answer": "扣 3 分。\n\n提醒：闖紅燈是高風險違規行為。",
    "points": "-3分"
  },
  {
    "id": 103,
    "type": "命運卡",
    "title": "命運 3",
    "question": "開車沒有停讓行人",
    "answer": "扣 3 分。\n\n提醒：行人穿越時，車輛應停讓。",
    "points": "-3分"
  },
  {
    "id": 104,
    "type": "命運卡",
    "title": "命運 4",
    "question": "違停在人行道上",
    "answer": "扣 3 分。\n\n提醒：違停會迫使行人走到車道上，增加危險。",
    "points": "-3分"
  },
  {
    "id": 105,
    "type": "命運卡",
    "title": "命運 5",
    "question": "為了趕快回家，在一般道路超速行駛",
    "answer": "扣 4 分。\n\n提醒：速度越快，事故造成重傷或死亡的風險越高。",
    "points": "-4分"
  },
  {
    "id": 106,
    "type": "命運卡",
    "title": "命運 6",
    "question": "跟朋友晚上喝酒後開車回家，酒駕危險駕駛",
    "answer": "扣 5 分。\n\n提醒：酒駕是嚴重危險駕駛行為，絕對不可發生。",
    "points": "-5分"
  }
];

function pickRandomCard(cards, excludeId) {
  const pool = cards.filter((card) => card.id !== excludeId);
  if (pool.length === 0) return cards[0];
  return pool[Math.floor(Math.random() * pool.length)];
}

function getPointValue(card) {
  const matched = card.points.match(/-?\d+/);
  return matched ? Number(matched[0]) : 0;
}

function MiniCard({ card }) {
  return (
    <div className="miniCard">
      <div>
        <strong>{card.title}</strong>
        <small>{card.type}</small>
      </div>
      <span>{card.points}</span>
    </div>
  );
}

export default function Page() {
  const [currentCard, setCurrentCard] = useState(questionCards[0]);
  const [showAnswer, setShowAnswer] = useState(false);
  const [drawCount, setDrawCount] = useState(0);
  const [totalScore, setTotalScore] = useState(0);
  const [hasScoredCurrentCard, setHasScoredCurrentCard] = useState(false);
  const [history, setHistory] = useState([]);

  const currentPointValue = useMemo(() => getPointValue(currentCard), [currentCard]);
  const isFateCard = currentCard.type === "命運卡";

  const drawCard = (cards) => {
    const nextCard = pickRandomCard(cards, currentCard.id);
    setCurrentCard(nextCard);
    setShowAnswer(false);
    setHasScoredCurrentCard(false);
    setDrawCount((count) => count + 1);
    setHistory((items) => [nextCard, ...items].slice(0, 6));
  };

  const addCurrentScore = () => {
    if (hasScoredCurrentCard) return;
    setTotalScore((score) => score + currentPointValue);
    setHasScoredCurrentCard(true);
  };

  const resetGame = () => {
    setCurrentCard(questionCards[0]);
    setShowAnswer(false);
    setDrawCount(0);
    setTotalScore(0);
    setHasScoredCurrentCard(false);
    setHistory([]);
  };

  return (
    <main className="page">
      <div className="backgroundShape topGradient" />
      <div className="backgroundCircle" />
      <div className="backgroundStripe" />

      <div className="container">
        <header className="header">
          <img src="/VZT_logo_std_a2.png" alt="Vision Zero Taiwan 還路於民" className="brandLogo" />
          <div className="titleBlock">
            <p>第三屆縣市串連散步節—台北場</p>
            <h1>還路於民大富翁</h1>
            <span>交通零死亡 × 淨零碳排</span>
          </div>
          <div className="scoreBox">
            <small>TOTAL SCORE</small>
            <strong>{totalScore}</strong>
            <span>目前總分</span>
          </div>
        </header>

        <section className="layout">
          <aside className="sidePanel">
            <div className="location">
              <strong>LOCATION</strong>
              <span>大稻埕碼頭廣場</span>
            </div>
            <div className="howTo">
              <strong>HOW TO PLAY</strong>
              <ol>
                <li><b>1</b> 骰骰子，依照格子移動。</li>
                <li><b>2</b> 踩到題目格，按「抽題目卡」。</li>
                <li><b>3</b> 踩到命運格，按「抽命運卡」。</li>
                <li><b>4</b> 題目答對加分；命運卡依結果扣分。</li>
              </ol>
            </div>
            <div className="smallScore">
              <small>CURRENT</small>
              <strong>{totalScore}</strong>
              <span>目前總分</span>
            </div>
          </aside>

          <section className={`cardArea ${isFateCard ? "fateMode" : ""}`}>
            <div className="cardMeta">
              <span className={`pill ${isFateCard ? "fate" : "dark"}`}>
                {isFateCard ? "🎲 命運卡" : "🎓 題目卡"}
              </span>
              <span className={`pill ${isFateCard ? "minus" : "lime"}`}>{currentCard.points}</span>
            </div>

            <div className="questionCard">
              <div className="questionHeader">
                <div className={`questionNumber ${isFateCard ? "fateNumber" : ""}`}>
                  {isFateCard ? "命運" : currentCard.title}
                </div>
                <div>
                  <small>{isFateCard ? "FATE CARD" : "TRAFFIC CHALLENGE CARD"}</small>
                  <strong>{currentCard.type}｜{currentCard.points}</strong>
                </div>
              </div>
              <p>{currentCard.question}</p>
            </div>

            {showAnswer && (
              <div className="answerBox">
                <strong>{isFateCard ? "🎲 命運結果" : "🏆 參考答案／工作人員提示"}</strong>
                <p>{currentCard.answer}</p>
              </div>
            )}
          </section>

          <aside className="controlPanel">
            <button className="primaryButton" onClick={() => drawCard(questionCards)}>🎓 抽題目卡</button>
            <button className="fateButton" onClick={() => drawCard(fateCards)}>🎲 抽命運卡</button>
            <button className="outlineButton" onClick={() => setShowAnswer((value) => !value)}>
              {showAnswer ? "🙈 隱藏內容" : isFateCard ? "👀 顯示結果" : "👀 顯示答案"}
            </button>
            <button className="scoreButton" onClick={addCurrentScore} disabled={hasScoredCurrentCard}>
              {hasScoredCurrentCard ? "本卡已計分" : isFateCard ? `➖ 扣 ${Math.abs(currentPointValue)} 分` : `➕ 答對加 ${currentPointValue} 分`}
            </button>
            <button className="darkButton" onClick={resetGame}>↻ 重新開始</button>

            <div className="historyBox">
              <div className="historyTitle">
                <strong>最近抽過</strong>
                <button onClick={() => setHistory([])}>清除</button>
              </div>
              {history.length === 0 ? (
                <p className="empty">尚未開始抽卡</p>
              ) : (
                <div className="historyList">
                  {history.map((card, index) => <MiniCard key={`${card.id}-${index}`} card={card} />)}
                </div>
              )}
            </div>

            <div className="tipBox">
              <strong>現場使用建議</strong>
              <p>玩家骰到題目格時按「抽題目卡」；骰到命運格時按「抽命運卡」。工作人員顯示答案或結果後，再按計分按鈕，系統會自動累計總分。</p>
            </div>
          </aside>
        </section>
      </div>
    </main>
  );
}
