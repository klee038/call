// =========================================
// 主審コール・カンペ生成 (call.js)
// =========================================

const EN_NUM = ["Love", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen", "Twenty", "Twenty One", "Twenty Two", "Twenty Three", "Twenty Four", "Twenty Five", "Twenty Six", "Twenty Seven", "Twenty Eight", "Twenty Nine", "Thirty"];
const KANA_NUM = ["ラブ", "ワン", "ツー", "スリー", "フォー", "ファイブ", "シックス", "セブン", "エイト", "ナイン", "テン", "イレブン", "トゥエルブ", "サーティーン", "フォーティーン", "フィフティーン", "シックスティーン", "セブンティーン", "エイティーン", "ナインティーン", "トゥエンティ", "トゥエンティ・ワン", "トゥエンティ・ツー", "トゥエンティ・スリー", "トゥエンティ・フォー", "トゥエンティ・ファイブ", "トゥエンティ・シックス", "トゥエンティ・セブン", "トゥエンティ・エイト", "トゥエンティ・ナイン", "サーティ"];

function syncVolumeCallカンペ() {
  if (isSelectingRoles) return; 

  if (isOver) {
      let maxScore = Math.max(sL, sR);
      let minScore = Math.min(sL, sR);
      let leftWonMatch = (gL > gR);
      
      let winnerName = leftWonMatch ? (tL1 === tL2 || !tL2 ? tL1 : `${tL1} / ${tL2}`) : (tR1 === tR2 || !tR2 ? tR1 : `${tR1} / ${tR2}`);
      if (winnerName.trim().length === 0) {
          winnerName = leftWonMatch ? getBannerName(true) : getBannerName(false);
      }
      
      let isL = (gL > gR);
      let matchScoreStr = isL ? `${gL}-${gR}` : `${gR}-${gL}`;
      let isLeftInitialLeft = !flowIsDouble
          ? (nL1 === initialNL1)
          : (nL1 === initialNL1 || nL1 === initialNL2);
      let winnerIsInitialLeft = isL ? isLeftInitialLeft : !isLeftInitialLeft;
      
      let historyStrs = matchScoreHistory.map(game => {
          if (winnerIsInitialLeft) {
              return `${game.a}-${game.b}`;
          } else {
              return `${game.b}-${game.a}`;
          }
      }).join(", ");
      
      let callEn = `${EN_NUM[maxScore]} - ${EN_NUM[minScore]}, Game. <br> Match won by ${winnerName}. <br> ${matchScoreStr} (${historyStrs})`;
      let callKana = `${KANA_NUM[maxScore]}・${KANA_NUM[minScore]}、ゲーム。<br> マッチ、ウォンバイ ${winnerName}。<br> ${matchScoreStr} (${historyStrs})`;
      
      document.getElementById("board-call-en").innerHTML = callEn;
      document.getElementById("board-call-kana").innerHTML = callKana;
      return;
  }

  if (needsOverlay && overlayMsg.includes("WON BY")) {
      let maxScore = Math.max(sL, sR);
      let minScore = Math.min(sL, sR);
      
      let callEn = `${EN_NUM[maxScore]} - ${EN_NUM[minScore]}, Game. <br> `;
      let callKana = `${KANA_NUM[maxScore]}・${KANA_NUM[minScore]}、ゲーム。<br> `;
      
      if (flowHasInterval && flowHasCE) {
          callEn += "Interval, Change Ends. <br> ";
          callKana += "インターバル、チェンジエンズ。<br> ";
      } else if (flowHasInterval && !flowHasCE) {
          callEn += "Interval. <br> ";
          callKana += "インターバル。<br> ";
      } else if (!flowHasInterval && flowHasCE) {
          callEn += "Change Ends. <br> ";
          callKana += "チェンジエンズ。<br> ";
      }

      let gameNumber = gL + gR;
      let nth = (gameNumber === 1) ? "1st" : (gameNumber === 2 ? "2nd" : (gameNumber === 3 ? "3rd" : "4th"));
      let gameKana = (gameNumber === 1) ? "ファースト" : (gameNumber === 2 ? "セカンド" : (gameNumber === 3 ? "サード" : "フォース"));
      
      let leftWon = sL > sR;
      let winnerName = leftWon ? getBannerName(true) : getBannerName(false);
      
      callEn += `${nth} game won by ${winnerName}, ${maxScore}-${minScore}`;
      callKana += `${gameKana}ゲーム、ウォンバイ ${winnerName}、${maxScore}・${minScore}`;

      document.getElementById("board-call-en").innerHTML = callEn;
      document.getElementById("board-call-kana").innerHTML = callKana;
      return;
  }

  if (needsOverlay && (overlayMsg === "INTERVAL" || overlayMsg === "CHANGE ENDS")) {
      let maxScore = Math.max(sL, sR);
      let minScore = Math.min(sL, sR);
      
      let callEn = `${EN_NUM[maxScore]} - ${EN_NUM[minScore]} <br> `;
      let callKana = `${KANA_NUM[maxScore]}・${KANA_NUM[minScore]} <br> `;
      
      if (overlayMsg === "INTERVAL" && ceNotice === "CHANGE ENDS") {
          callEn += "Interval, Change Ends.";
          callKana += "インターバル、チェンジエンズ。";
      } else if (overlayMsg === "INTERVAL") {
          callEn += "Interval.";
          callKana += "インターバル。";
      } else if (overlayMsg === "CHANGE ENDS") {
          callEn += "Change Ends.";
          callKana += "チェンジエンズ。";
      }
      
      document.getElementById("board-call-en").innerHTML = callEn;
      document.getElementById("board-call-kana").innerHTML = callKana;
      return;
  }

  if (sL === 0 && sR === 0 && !isOver && !needsOverlay && !justAfterInterval) {
    let callEn = "";
    let callKana = "";
    let currentGame = gL + gR + 1;
    let isOfficial = (typeof flowIsOfficialCall !== 'undefined' && flowIsOfficialCall);
    
    let gamePrefixEn = "";
    let gamePrefixKana = "";

    if (currentGame === 1) {
        if (!isOfficial && flowMaxGames > 1) {
            gamePrefixEn = "First game, ";
            gamePrefixKana = "ファーストゲーム、";
        }
    } else {
        if (currentGame === flowMaxGames) {
            gamePrefixEn = "Final game, ";
            gamePrefixKana = "ファイナルゲーム、";
        } else if (currentGame === 2) {
            gamePrefixEn = "Second game, ";
            gamePrefixKana = "セカンドゲーム、";
        } else if (currentGame === 3) {
            gamePrefixEn = "Third game, ";
            gamePrefixKana = "サードゲーム、";
        } else if (currentGame === 4) {
            gamePrefixEn = "Fourth game, ";
            gamePrefixKana = "フォースゲーム、";
        }
    }

    if (gamePrefixEn !== "") {
        callEn = `${gamePrefixEn}Love All; Play.`;
        callKana = `${gamePrefixKana}ラブオール；プレイ`;
    } else {
        callEn = "Love All; Play.";
        callKana = "ラブオール；プレイ";
    }

    document.getElementById("board-call-en").innerHTML = callEn;
    document.getElementById("board-call-kana").innerHTML = callKana;
    return;
  }

  let callEn = "";
  let callKana = "";
  
  let isServiceOver = false;
  if (hist.length > 0 && !justAfterInterval) {
    let lastState = hist[hist.length - 1];
    if (lastState.srvL !== srvL && !lastState.isr) {
      isServiceOver = true;
    }
  }

  if (isServiceOver) {
    callEn += "Service Over. <br> ";
    callKana += "サービスオーバー、<br> ";
  }

  let serverScore = srvL ? sL : sR;
  let receiverScore = srvL ? sR : sL;

  let pointLabelEn = "";
  let pointLabelKana = "";
  if (annL !== "") pointLabelEn = annL;
  else if (annR !== "") pointLabelEn = annR;

  if (pointLabelEn === "GAME POINT") pointLabelKana = "ゲームポイント";
  else if (pointLabelEn === "MATCH POINT") pointLabelKana = "マッチポイント";

  if (pointLabelEn !== "") {
    if (serverScore === receiverScore) {
      callEn += `${EN_NUM[serverScore]}, ${pointLabelEn}, All.`;
      callKana += `${KANA_NUM[serverScore]}、${pointLabelKana}、オール`;
    } else {
      callEn += `${EN_NUM[serverScore]}, ${pointLabelEn}, ${EN_NUM[receiverScore]}.`;
      callKana += `${KANA_NUM[serverScore]}、${pointLabelKana}、${KANA_NUM[receiverScore]}`;
    }
  } else {
    if (serverScore === receiverScore) {
      if (sL === 0 && sR === 0) {
         callEn += "Love All.";
         callKana += "ラブ・オール";
      } else {
         callEn += `${EN_NUM[serverScore]} All.`;
         callKana += `${KANA_NUM[serverScore]}・オール`;
      }
    } else {
      callEn += `${EN_NUM[serverScore]} - ${EN_NUM[receiverScore]}.`;
      callKana += `${KANA_NUM[serverScore]}・${KANA_NUM[receiverScore]}`;
    }
  }
  
  if (justAfterInterval) {
      callEn = `${EN_NUM[serverScore]} - ${EN_NUM[receiverScore]}, Play.`;
      callKana = `${KANA_NUM[serverScore]}・${KANA_NUM[receiverScore]}、プレイ`;
  }

  document.getElementById("board-call-en").innerHTML = callEn;
  document.getElementById("board-call-kana").innerHTML = callKana;
}

// =========================================
// 試合開始前のロングコール画面 制御
// =========================================

function buildSideAnnouncement(isDouble, isTeam, p1Name, p2Name, t1Name, t2Name) {
  let resEn = "";
  let resKana = "";

  if (isTeam) {
    let mainTeam = t1Name || t2Name || "";
    if (isDouble) {
      resEn = `'${mainTeam}', represented by '${p1Name}' and '${p2Name}'`;
      resKana = `『${mainTeam}』 リプリゼンティッド バイ 『${p1Name}』 アンド 『${p2Name}』`;
    } else {
      resEn = `'${mainTeam}', represented by '${p1Name}'`;
      resKana = `『${mainTeam}』 リプリゼンティッド バイ 『${p1Name}』`;
    }
  } else {
    if (!isDouble) {
      let tStrEn = t1Name ? `, ${t1Name}` : "";
      let tStrKana = t1Name ? `、${t1Name}` : "";
      resEn = `'${p1Name}'${tStrEn}`;
      resKana = `『${p1Name}』${tStrKana}`;
    } else {
      let hasT1 = (t1Name !== "");
      let hasT2 = (t2Name !== "");
      
      if (hasT1 && hasT2 && t1Name !== t2Name) {
        resEn = `'${p1Name}', ${t1Name} and '${p2Name}', ${t2Name}`;
        resKana = `『${p1Name}』、${t1Name} アンド 『${p2Name}』、${t2Name}`;
      } else if (hasT1 && hasT2 && t1Name === t2Name) {
        resEn = `'${p1Name}' and '${p2Name}', ${t1Name}`;
        resKana = `『${p1Name}』 アンド 『${p2Name}』、${t1Name}`;
      } else if (hasT1 && !hasT2) {
        resEn = `'${p1Name}', ${t1Name} and '${p2Name}'`;
        resKana = `『${p1Name}』、${t1Name} アンド 『${p2Name}』`;
      } else if (!hasT1 && hasT2) {
        resEn = `'${p1Name}' and '${p2Name}', ${t2Name}`;
        resKana = `『${p1Name}』 アンド 『${p2Name}』、${t2Name}`;
      } else {
        resEn = `'${p1Name}' and '${p2Name}'`;
        resKana = `『${p1Name}』 アンド 『${p2Name}』`;
      }
    }
  }
  return { en: resEn, kana: resKana };
}

function showLongCallOverlay() {
  const overlay = document.getElementById("long-call-overlay");
  if (!overlay) return;

  let isTeam = flowIsTeamMatch;

  let rightAnnounce = buildSideAnnouncement(flowIsDouble, isTeam, nR1, nR2, tR1, tR2);
  let leftAnnounce = buildSideAnnouncement(flowIsDouble, isTeam, nL1, nL2, tL1, tL2);

  let serverName = "";
  let receiverName = "";
  if (!flowIsDouble) {
      serverName = srvL ? nL1 : nR1;
      receiverName = srvL ? nR1 : nL1;
  } else {
      let initialLPlayer = matchDefaultRole.initialLeftTeamSelectedPlayer || (pL1IsRight ? nL1 : nL2);
      let initialRPlayer = matchDefaultRole.initialRightTeamSelectedPlayer || (pR1IsRight ? nR1 : nR2);
      if (srvL) {
          serverName = initialLPlayer;
          receiverName = initialRPlayer;
      } else {
          serverName = initialRPlayer;
          receiverName = initialLPlayer;
      }
  }

  let serveCallEn = flowIsDouble ? `'${serverName}' to serve to '${receiverName}'` : `'${serverName}' to serve`;
  let serveCallKana = flowIsDouble ? `『${serverName}』 トゥサーブ トゥ 『${receiverName}』` : `『${serverName}』 トゥサーブ`;

  let callEn = `Ladies and Gentlemen;<br>on my right, ${rightAnnounce.en}; <br>and<br>on my left, ${leftAnnounce.en}.<br>${serveCallEn}; <br>Love All; Play.`;
  let callKana = `レイディーズ アンド ジェントルメン、<br>オンマイライト、${rightAnnounce.kana}、<br>アンド<br>オンマイレフト、${leftAnnounce.kana}。<br>${serveCallKana}、<br>ラブオール；プレイ`;

  document.getElementById("long-call-text-en").innerHTML = callEn;
  document.getElementById("long-call-text-kana").innerHTML = callKana;

  document.getElementById("game-flow-container").style.display = "none";
  document.getElementById("board-ui").style.display = "none";
  
  overlay.style.display = "flex";
}

function closeLongCallOverlay() {
  const overlay = document.getElementById("long-call-overlay");
  if (overlay) overlay.style.display = "none";
  
  if (typeof matchStartTime !== 'undefined' && !matchStartTime) {
    matchStartTime = Date.now();
  }
  document.getElementById("board-ui").style.display = "flex";
  
  if (typeof syncBoardDOM === 'function') syncBoardDOM();
  if (typeof saveActiveBackup === 'function') saveActiveBackup();
}

function backFromLongCallOverlay() {
  const overlay = document.getElementById("long-call-overlay");
  if (overlay) overlay.style.display = "none";
  
  if (flowIsDouble) {
    isSelectingRoles = true;
    document.getElementById("board-ui").style.display = "flex";
    if (typeof initRoleSelectionOverlay === 'function') initRoleSelectionOverlay();
    if (typeof syncBoardDOM === 'function') syncBoardDOM();
  } else {
    document.getElementById("board-ui").style.display = "none";
    document.getElementById("game-flow-container").style.display = "flex";
    flowStep = 3;
    if (typeof renderFlow === 'function') renderFlow();
  }
}

// =========================================
// とっさの審判コール辞典（補助カンペ）
// =========================================

const CALL_REFERENCE_LIST = [
  // 判定・ラリー
  { cat: "rally", en: "Let.", kana: "レット", note: "やり直し（妨害・シャトル破損・サーバー準備前など）" },
  { cat: "rally", en: "Play.", kana: "プレイ", note: "プレー開始・再開" },
  { cat: "rally", en: "Fault.", kana: "フォルト", note: "反則（タッチネット・ドリブル・オーバーネット等）" },
  { cat: "rally", en: "Service fault.", kana: "サービスフォルト", note: "サービスの反則" },
  { cat: "rally", en: "Fault, receiver.", kana: "フォルト、レシーバー", note: "レシーバーの反則（構える前の動き出し等）" },
  { cat: "rally", en: "Service over.", kana: "サービスオーバー", note: "サーブ権交代" },
  { cat: "rally", en: "In.", kana: "イン", note: "ライン上・コート内" },
  { cat: "rally", en: "Out.", kana: "アウト", note: "ライン外" },
  { cat: "rally", en: "Correction, In.", kana: "コレクション、イン", note: "線審判定を主審が「イン」に訂正" },
  { cat: "rally", en: "Correction, Out.", kana: "コレクション、アウト", note: "線審判定を主審が「アウト」に訂正" },
  // 進行・確認
  { cat: "control", en: "Are you ready?", kana: "アーユーレディ？", note: "試合開始・再開前の準備確認" },
  { cat: "control", en: "Wipe the court.", kana: "ワイプ・ザ・コート", note: "コートの汗拭きを指示" },
  { cat: "control", en: "Change shuttle.", kana: "チェンジ・シャトル", note: "シャトル交換の許可" },
  { cat: "control", en: "Test shuttle.", kana: "テスト・シャトル", note: "新しいシャトルの試し打ち" },
  { cat: "control", en: "20 seconds.", kana: "トゥエンティ・セカンズ", note: "インターバル・ゲーム間の残り20秒コール" },
  { cat: "control", en: "Change ends.", kana: "チェンジエンズ", note: "コート交代" },
  { cat: "control", en: "Play is suspended.", kana: "プレイ・イズ・サスペンディッド", note: "怪我・設備トラブル等で試合を一時中断" },
  // 警告・違反・棄権
  { cat: "misconduct", en: "Come here.", kana: "カムヒア", note: "警告等のため選手を主審台へ呼ぶ" },
  { cat: "misconduct", en: "[Name], warning for misconduct.", kana: "（選手名）、ワーニング・フォー・ミスコンダクト", note: "イエローカード（遅延行為・マナー違反の警告）" },
  { cat: "misconduct", en: "[Name], fault for misconduct.", kana: "（選手名）、フォルト・フォー・ミスコンダクト", note: "レッドカード（警告後の再違反等で相手に1点）" },
  { cat: "misconduct", en: "[Name], retired.", kana: "（選手名）、リタイアド", note: "選手の途中棄権を宣告" }
];

let currentCallRefCategory = "all";

function openCallReferenceModal() {
  const overlay = document.getElementById("call-ref-overlay");
  if (!overlay) return;
  overlay.style.display = "flex";
  renderCallReferenceList();
}

function closeCallReferenceModal() {
  const overlay = document.getElementById("call-ref-overlay");
  if (overlay) overlay.style.display = "none";
}

function switchCallRefCategory(cat) {
  currentCallRefCategory = cat;
  const tabs = document.querySelectorAll("#call-ref-tabs .call-ref-tab");
  tabs.forEach(btn => {
    if (btn.getAttribute("data-cat") === cat) {
      btn.classList.add("selected");
    } else {
      btn.classList.remove("selected");
    }
  });
  renderCallReferenceList();
}

function renderCallReferenceList() {
  const listEl = document.getElementById("call-ref-list");
  if (!listEl) return;

  const items = currentCallRefCategory === "all"
    ? CALL_REFERENCE_LIST
    : CALL_REFERENCE_LIST.filter(item => item.cat === currentCallRefCategory);

  listEl.innerHTML = items.map(item => `
    <div class="call-ref-item">
      <div class="call-ref-en">${item.en}</div>
      <div class="call-ref-kana">${item.kana}</div>
      <div class="call-ref-note">${item.note}</div>
    </div>
  `).join("");
}

// =========================================
// インターバル・ゲーム間タイマー (60秒/120秒・省電力設計)
// =========================================

let intervalTimerId = null;
let intervalTimerEndAt = 0;
let intervalTimerRemainingSec = 0;
let intervalTimerPaused = false;
let intervalTimer20sNotified = false;
let intervalTimerLabelBase = "INTERVAL";
let intervalTimerActive = false;

function formatTimerMMSS(sec) {
  let s = Math.max(0, Math.floor(sec));
  let m = Math.floor(s / 60);
  let r = s % 60;
  return `${m}:${('0' + r).slice(-2)}`;
}

function startIntervalTimer(durationSec, labelText) {
  stopIntervalTimer();

  const box = document.getElementById("banner-timer-box");
  if (!box) return;

  intervalTimerActive = true;
  intervalTimerPaused = false;
  intervalTimer20sNotified = false;
  intervalTimerLabelBase = labelText || "INTERVAL";
  intervalTimerRemainingSec = durationSec;
  intervalTimerEndAt = Date.now() + durationSec * 1000;

  box.style.display = "block";
  renderIntervalTimerUI(durationSec);

  intervalTimerId = setInterval(tickIntervalTimer, 1000);
}

function stopIntervalTimer() {
  if (intervalTimerId !== null) {
    clearInterval(intervalTimerId);
    intervalTimerId = null;
  }
  intervalTimerActive = false;
  intervalTimerPaused = false;
  intervalTimer20sNotified = false;
  intervalTimerEndAt = 0;
  intervalTimerRemainingSec = 0;

  const box = document.getElementById("banner-timer-box");
  if (box) box.style.display = "none";
}

function toggleIntervalTimerPause() {
  if (!intervalTimerActive || intervalTimerRemainingSec <= 0) return;

  if (intervalTimerPaused) {
    intervalTimerPaused = false;
    intervalTimerEndAt = Date.now() + intervalTimerRemainingSec * 1000;
    renderIntervalTimerUI(intervalTimerRemainingSec);
    if (intervalTimerId === null) {
      intervalTimerId = setInterval(tickIntervalTimer, 1000);
    }
  } else {
    intervalTimerRemainingSec = Math.max(0, Math.ceil((intervalTimerEndAt - Date.now()) / 1000));
    intervalTimerPaused = true;
    if (intervalTimerId !== null) {
      clearInterval(intervalTimerId);
      intervalTimerId = null;
    }
    renderIntervalTimerUI(intervalTimerRemainingSec);
  }
}

function getTwentySecondsCallText() {
  let courtVal = (typeof matchMeta !== 'undefined' && matchMeta && matchMeta.court) ? String(matchMeta.court).trim() : "";
  if (!courtVal) {
    return { en: "20 seconds.", kana: "トゥエンティ・セカンズ" };
  }
  let num = parseInt(courtVal, 10);
  let courtKana = (!isNaN(num) && String(num) === courtVal && num >= 1 && num < KANA_NUM.length) ? KANA_NUM[num] : courtVal;
  return {
    en: `Court ${courtVal}, 20 seconds.`,
    kana: `コート${courtKana}、トゥエンティ・セカンズ`
  };
}

function tickIntervalTimer() {
  if (!intervalTimerActive || intervalTimerPaused) return;

  const remaining = Math.max(0, Math.ceil((intervalTimerEndAt - Date.now()) / 1000));
  intervalTimerRemainingSec = remaining;
  renderIntervalTimerUI(remaining);

  if (remaining <= 20 && !intervalTimer20sNotified) {
    intervalTimer20sNotified = true;
    const call20 = getTwentySecondsCallText();
    const enEl = document.getElementById("board-call-en");
    const kanaEl = document.getElementById("board-call-kana");
    if (enEl) enEl.innerHTML = call20.en;
    if (kanaEl) kanaEl.innerHTML = call20.kana;
  }

  if (remaining <= 0) {
    if (intervalTimerId !== null) {
      clearInterval(intervalTimerId);
      intervalTimerId = null;
    }
  }
}

function renderIntervalTimerUI(sec) {
  const labelEl = document.getElementById("banner-timer-label");
  const valEl = document.getElementById("banner-timer-val");
  const callEl = document.getElementById("banner-timer-call");
  if (!labelEl || !valEl || !callEl) return;

  labelEl.innerText = intervalTimerPaused ? `${intervalTimerLabelBase} (PAUSED)` : intervalTimerLabelBase;
  valEl.innerText = formatTimerMMSS(sec);

  if (sec <= 20) {
    valEl.classList.add("urgent");
  } else {
    valEl.classList.remove("urgent");
  }

  if (sec <= 0) {
    callEl.innerText = "TIME — NEXTで再開";
  } else if (sec <= 20) {
    const call20 = getTwentySecondsCallText();
    callEl.innerText = `${call20.en}（${call20.kana}）`;
  } else if (intervalTimerPaused) {
    callEl.innerText = "タップで再開";
  } else {
    callEl.innerText = "タップで一時停止";
  }
}

document.addEventListener('visibilitychange', function() {
  if (!document.hidden && intervalTimerActive && !intervalTimerPaused) {
    tickIntervalTimer();
  }
});