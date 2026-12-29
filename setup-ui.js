// =========================================
// 試合準備画面のUI描画処理 (setup-ui.js)
// =========================================

function updateBoardFormatInfo() {
  const infoEl = document.getElementById("board-format-info");
  if (!infoEl) return;
  
  let typeStr = flowIsDouble ? "DOUBLES" : "SINGLES";
  let gameStr = `${flowMaxGames}G`;
  let ptStr = `${flowMaxPoints}pt`;
  let deuceLimit = (flowMaxPoints === 21) ? 30 : ((flowMaxPoints === 15) ? 21 : 15);
  let settingStr = flowHasSetting ? `デュースあり (${deuceLimit})` : "デュースなし";

  let prefixParts = [];
  if (typeof matchMeta !== 'undefined' && matchMeta) {
    if (matchMeta.court) prefixParts.push(`C${matchMeta.court}`);
    if (matchMeta.matchNo) prefixParts.push(`#${matchMeta.matchNo}`);
  }
  let prefix = prefixParts.length > 0 ? `${prefixParts.join(' ')} / ` : "";
  
  infoEl.innerText = `${prefix}${typeStr} / ${gameStr} / ${ptStr} / ${settingStr}`;
}

function renderFlow() {
  const contentArea = document.getElementById("flow-content-area");
  const backBar = document.getElementById("back-nav-bar");
  if (!contentArea) return;
  
  if (flowStep > 1) { if (backBar) backBar.style.display = "block"; } else { if (backBar) backBar.style.display = "none"; }

  updateBoardFormatInfo();

  const scanSvg = `<svg viewBox="0 0 24 24"><path d="M4 4h4v2H6v2H4V4zm16 0h-4v2h2v2h2V4zM4 20h4v-2H6v-2H4v4zm16 0h-4v-2h2v-2h2v4zM9 9h6v6H9V9z"/></svg>`;
  const qrGenSvg = `<svg viewBox="0 0 24 24"><path d="M3 3h8v8H3V3zm2 2v4h4V5H5zm8-2h8v8h-8V3zm2 2v4h4V5h-4zM3 13h8v8H3v-8zm2 2v4h4v-4H5zm13-2h3v2h-3v-2zm-3 0h2v2h-2v-2zm3 3h3v2h-3v-2zm-3 0h2v4h-2v-4zm3 3h3v2h-3v-2z"/></svg>`;
  const rosterOpenSvg = `<svg viewBox="0 0 24 24"><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/></svg>`;
  const rosterSaveSvg = `<svg viewBox="0 0 24 24"><path d="M15 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm-9-2V7H4v3H1v2h3v3h2v-3h3v-2H6zm9 4c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>`;

  let leftHeaderActions = `
    <div style="display: flex; gap: 15px; align-items: center;">
      <button class="setting-icon-btn" onclick="openQRScannerModal()" title="QRスキャン" aria-label="QRスキャン">
        ${scanSvg}
      </button>
      <button class="setting-icon-btn" onclick="openRosterModal()" title="名簿を開く" aria-label="名簿を開く">
        ${rosterOpenSvg}
      </button>
    </div>
  `;

  let rightHeaderActions = `
    <div style="display: flex; gap: 15px;">
      <button class="setting-icon-btn" onclick="openHistoryModal()" title="試合履歴" aria-label="試合履歴">
        <svg viewBox="0 0 24 24"><path d="M13 3c-4.97 0-9 4.03-9 9H1l3.89 3.89.07.14L9 12H6c0-3.87 3.13-7 7-7s7 3.13 7 7-3.13 7-7 7c-1.93 0-3.68-.79-4.94-2.06l-1.42 1.42C8.27 19.99 10.51 21 13 21c4.97 0 9-4.03 9-9s-4.03-9-9-9zm-1 5v5l4.28 2.54.72-1.21-3.5-2.08V8H12z"/></svg>
      </button>
      <button class="setting-icon-btn" onclick="openSettingModal()" title="設定" aria-label="設定">
        <svg viewBox="0 0 24 24"><path d="M19.14,12.94c0.04-0.3,0.06-0.61,0.06-0.94c0-0.32-0.02-0.64-0.06-0.94l2.03-1.58c0.18-0.14,0.23-0.41,0.12-0.61 l-1.92-3.32c-0.12-0.22-0.37-0.29-0.59-0.22l-2.39,0.96c-0.5-0.38-1.03-0.7-1.62-0.94L14.4,2.81c-0.04-0.24-0.24-0.41-0.48-0.41 h-3.84c-0.24,0-0.43,0.17-0.47,0.41L9.25,5.35C8.66,5.59,8.12,5.92,7.63,6.29L5.24,5.33c-0.22-0.08-0.47,0-0.59,0.22L2.73,8.87 C2.62,9.08,2.66,9.34,2.86,9.48l2.03,1.58C4.84,11.36,4.8,11.69,4.8,12s0.02,0.64,0.06,0.94l-2.03,1.58 c-0.18,0.14-0.23,0.41-0.12,0.61l1.92,3.32c0.12,0.22,0.37,0.29,0.59,0.22l2.39-0.96c0.5,0.38,1.03,0.7,1.62,0.94l0.36,2.54 c0.05,0.24,0.24,0.41,0.48,0.41h3.84c0.24,0,0.44-0.17,0.47-0.41l0.36-2.54c0.59-0.24,1.13-0.56,1.62-0.94l2.39,0.96 c0.22,0.08,0.47,0,0.59-0.22l1.92-3.32c0.12-0.22,0.07-0.49-0.12-0.61L19.14,12.94z M12,15.6c-1.98,0-3.6-1.62-3.6-3.6 s1.62-3.6,3.6-3.6s3.6,1.62,3.6,3.6S13.98,15.6,12,15.6z"/></svg>
      </button>
    </div>
  `;

  if (flowStep === 2) {
    leftHeaderActions = `
      <div style="display: flex; gap: 15px; align-items: center;">
        <button class="setting-icon-btn" onclick="openQRScannerModal()" title="QRスキャン" aria-label="QRスキャン">
          ${scanSvg}
        </button>
        <button class="setting-icon-btn" onclick="openRosterModal()" title="名簿を開く" aria-label="名簿を開く">
          ${rosterOpenSvg}
        </button>
        <button class="setting-icon-btn" onclick="saveCurrentPlayersToRoster()" title="入力中の選手を名簿に登録" aria-label="入力中の選手を名簿に登録">
          ${rosterSaveSvg}
        </button>
        ${!flowHasCourtSelect ? `
        <button class="swap-sides-btn" onclick="swapPlayersSides()">
          <svg viewBox="0 0 24 24"><path d="M6.99 11L3 15l3.99 4v-3H14v-2H6.99v-3zM21 9l-3.99-4v3H10v2h7.01v3L21 9z"/></svg>
          入替
        </button>
        ` : ''}
      </div>
    `;

    rightHeaderActions = `
      <div style="display: flex; gap: 15px;">
        <button class="setting-icon-btn" onclick="previewAndGenerateStartQR()" title="開始QRを発行" aria-label="開始QRを発行">
          ${qrGenSvg}
        </button>
        <button class="setting-icon-btn" onclick="openHistoryModal()" title="試合履歴" aria-label="試合履歴">
          <svg viewBox="0 0 24 24"><path d="M13 3c-4.97 0-9 4.03-9 9H1l3.89 3.89.07.14L9 12H6c0-3.87 3.13-7 7-7s7 3.13 7 7-3.13 7-7 7c-1.93 0-3.68-.79-4.94-2.06l-1.42 1.42C8.27 19.99 10.51 21 13 21c4.97 0 9-4.03 9-9s-4.03-9-9-9zm-1 5v5l4.28 2.54.72-1.21-3.5-2.08V8H12z"/></svg>
        </button>
        <button class="setting-icon-btn" onclick="openSettingModal()" title="設定" aria-label="設定">
          <svg viewBox="0 0 24 24"><path d="M19.14,12.94c0.04-0.3,0.06-0.61,0.06-0.94c0-0.32-0.02-0.64-0.06-0.94l2.03-1.58c0.18-0.14,0.23-0.41,0.12-0.61 l-1.92-3.32c-0.12-0.22-0.37-0.29-0.59-0.22l-2.39,0.96c-0.5-0.38-1.03-0.7-1.62-0.94L14.4,2.81c-0.04-0.24-0.24-0.41-0.48-0.41 h-3.84c-0.24,0-0.43,0.17-0.47,0.41L9.25,5.35C8.66,5.59,8.12,5.92,7.63,6.29L5.24,5.33c-0.22-0.08-0.47,0-0.59,0.22L2.73,8.87 C2.62,9.08,2.66,9.34,2.86,9.48l2.03,1.58C4.84,11.36,4.8,11.69,4.8,12s0.02,0.64,0.06,0.94l-2.03,1.58 c-0.18,0.14-0.23,0.41-0.12,0.61l1.92,3.32c0.12,0.22,0.37,0.29,0.59,0.22l2.39-0.96c0.5,0.38,1.03,0.7,1.62,0.94l0.36,2.54 c0.05,0.24,0.24,0.41,0.48,0.41h3.84c0.24,0,0.44-0.17,0.47-0.41l0.36-2.54c0.59-0.24,1.13-0.56,1.62-0.94l2.39,0.96 c0.22,0.08,0.47,0,0.59-0.22l1.92-3.32c0.12-0.22,0.07-0.49-0.12-0.61L19.14,12.94z M12,15.6c-1.98,0-3.6-1.62-3.6-3.6 s1.62-3.6,3.6-3.6s3.6,1.62,3.6,3.6S13.98,15.6,12,15.6z"/></svg>
        </button>
      </div>
    `;
  }

  const headerActionsHtml = `
    <div class="flow-header-actions">
      ${leftHeaderActions}
      ${rightHeaderActions}
    </div>
  `;

  if (flowStep === 1) {
    contentArea.innerHTML = `
      <div class="flow-title">MATCH FORMAT</div>
      ${headerActionsHtml}
      <div class="setting-row">
        <div class="setting-label">大会種別</div>
        <div class="toggle-group">
          <button class="toggle-item ${!flowIsTeamMatch ? 'selected' : ''}" onclick="setTeamMatch(false)">個人戦</button>
          <button class="toggle-item ${flowIsTeamMatch ? 'selected' : ''}" onclick="setTeamMatch(true)">団体戦</button>
        </div>
      </div>
      <div class="setting-row">
        <div class="setting-label">種目</div>
        <div class="toggle-group">
          <button class="toggle-item ${!flowIsDouble ? 'selected' : ''}" onclick="setDouble(false)">SINGLES</button>
          <button class="toggle-item ${flowIsDouble ? 'selected' : ''}" onclick="setDouble(true)">DOUBLES</button>
        </div>
      </div>
      <div class="setting-row">
        <div class="setting-label">ゲーム数</div>
        <div class="toggle-group">
          <button class="toggle-item ${flowMaxGames === 1 ? 'selected' : ''}" onclick="setMaxGames(1)">1G</button>
          <button class="toggle-item ${flowMaxGames === 3 ? 'selected' : ''}" onclick="setMaxGames(3)">3G</button>
          <button class="toggle-item ${flowMaxGames === 5 ? 'selected' : ''}" onclick="setMaxGames(5)">5G</button>
        </div>
      </div>
      <div class="setting-row">
        <div class="setting-label">点数</div>
        <div class="toggle-group">
          <button class="toggle-item ${flowMaxPoints === 11 ? 'selected' : ''}" onclick="setMaxPoints(11)">11pt</button>
          <button class="toggle-item ${flowMaxPoints === 15 ? 'selected' : ''}" onclick="setMaxPoints(15)">15pt</button>
          <button class="toggle-item ${flowMaxPoints === 21 ? 'selected' : ''}" onclick="setMaxPoints(21)">21pt</button>
        </div>
      </div>
      <div class="setting-row">
        <div class="setting-label">デュース</div>
        <div class="toggle-group">
          <button class="toggle-item ${!flowHasSetting ? 'selected' : ''}" onclick="setSettingOpt(false)">なし</button>
          <button class="toggle-item ${flowHasSetting ? 'selected' : ''}" onclick="setSettingOpt(true)">あり</button>
        </div>
      </div>
      <div class="setting-row">
        <div class="setting-label">チェンジエンズ</div>
        <div class="toggle-group">
          <button class="toggle-item ${!flowHasCE ? 'selected' : ''}" onclick="setCE(false)">なし</button>
          <button class="toggle-item ${flowHasCE ? 'selected' : ''}" onclick="setCE(true)">あり</button>
        </div>
      </div>
      <div class="setting-row">
        <div class="setting-label">インターバル</div>
        <div class="toggle-group">
          <button class="toggle-item ${!flowHasInterval ? 'selected' : ''}" onclick="setIntervalOption(false)">なし</button>
          <button class="toggle-item ${flowHasInterval ? 'selected' : ''}" onclick="setIntervalOption(true)">あり</button>
        </div>
      </div>
      <div class="setting-row">
        <div class="setting-label">コート選択</div>
        <div class="toggle-group">
          <button class="toggle-item ${!flowHasCourtSelect ? 'selected' : ''}" onclick="setCourtSelect(false)">なし</button>
          <button class="toggle-item ${flowHasCourtSelect ? 'selected' : ''}" onclick="setCourtSelect(true)">あり</button>
        </div>
      </div>
      <div class="setting-row">
        <div class="setting-label">開始コール</div>
        <div class="toggle-group">
          <button class="toggle-item ${!flowIsOfficialCall ? 'selected' : ''}" onclick="setOfficialCall(false)">なし</button>
          <button class="toggle-item ${flowIsOfficialCall ? 'selected' : ''}" onclick="setOfficialCall(true)">あり</button>
        </div>
      </div>
      <button class="action-btn" onclick="flowNext()">NEXT</button>
    `;
  } 
  else if (flowStep === 2) {
    const selectIconSvg = `<svg viewBox="0 0 24 24"><path d="M4 6h16v2H4zm0 5h16v2H4zm0 5h16v2H4z"/></svg>`;

    let dispPL1 = (txtPL1 === "PlayerA1") ? "" : txtPL1;
    let dispPR1 = (txtPR1 === "PlayerB1") ? "" : txtPR1;
    let dispPL2 = (txtPL2 === "PlayerA2") ? "" : txtPL2;
    let dispPR2 = (txtPR2 === "PlayerB2") ? "" : txtPR2;

    contentArea.innerHTML = `
      <div class="flow-title">PLAYERS</div>
      ${headerActionsHtml}
      <div class="names-container">
        <div class="names-column">
          <div class="column-title" style="color: #FFFFFF;">LEFT</div>
          <div class="input-field-group">
            <label>Team 1</label>
            <input type="text" class="smart-field" id="input-tl1" value="${txtTL1}" placeholder="チーム名" onchange="autoCopyTeam('L')">
            <button class="select-icon-btn" onclick="openTeamSelectModal('input-tl1')">${selectIconSvg}</button>
          </div>
          <div class="input-field-group">
            <label>Player 1</label>
            <input type="text" class="smart-field" id="input-pl1" value="${dispPL1}" placeholder="PlayerA1">
            <button class="select-icon-btn" onclick="openPlayerSelectModal('input-pl1')">${selectIconSvg}</button>
          </div>
          ${flowIsDouble ? `
          <div class="input-field-group">
            <label>Team 2</label>
            <input type="text" class="smart-field" id="input-tl2" value="${txtTL2}" placeholder="チーム名 (混成時)">
            <button class="select-icon-btn" onclick="openTeamSelectModal('input-tl2')">${selectIconSvg}</button>
          </div>
          <div class="input-field-group">
            <label>Player 2</label>
            <input type="text" class="smart-field" id="input-pl2" value="${dispPL2}" placeholder="PlayerA2">
            <button class="select-icon-btn" onclick="openPlayerSelectModal('input-pl2')">${selectIconSvg}</button>
          </div>` : ''}
        </div>
        <div class="names-column">
          <div class="column-title" style="color: #FFFFFF;">RIGHT</div>
          <div class="input-field-group">
            <label>Team 1</label>
            <input type="text" class="smart-field" id="input-tr1" value="${txtTR1}" placeholder="チーム名" onchange="autoCopyTeam('R')">
            <button class="select-icon-btn" onclick="openTeamSelectModal('input-tr1')">${selectIconSvg}</button>
          </div>
          <div class="input-field-group">
            <label>Player 1</label>
            <input type="text" class="smart-field" id="input-pr1" value="${dispPR1}" placeholder="PlayerB1">
            <button class="select-icon-btn" onclick="openPlayerSelectModal('input-pr1')">${selectIconSvg}</button>
          </div>
          ${flowIsDouble ? `
          <div class="input-field-group">
            <label>Team 2</label>
            <input type="text" class="smart-field" id="input-tr2" value="${txtTR2}" placeholder="チーム名 (混成時)">
            <button class="select-icon-btn" onclick="openTeamSelectModal('input-tr2')">${selectIconSvg}</button>
          </div>
          <div class="input-field-group">
            <label>Player 2</label>
            <input type="text" class="smart-field" id="input-pr2" value="${dispPR2}" placeholder="PlayerB2">
            <button class="select-icon-btn" onclick="openPlayerSelectModal('input-pr2')">${selectIconSvg}</button>
          </div>` : ''}
        </div>
      </div>
      
      <button class="action-btn" onclick="flowNext()">NEXT</button>
    `;
  } 
  else if (flowStep === 3) {
    let nameL = getTossName(txtTL1, txtTL2, txtPL1, txtPL2);
    let nameR = getTossName(txtTR1, txtTR2, txtPR1, txtPR2);

    let html = `
      <div class="flow-title">TOSS</div>
      <div class="flow-title step3">TOSS WINNER</div>
      <div class="toss-row">
        <button class="toss-btn ${tossWinner === 'L' ? 'selected' : ''}" onclick="setTossWinner('L')">${nameL}</button>
        <button class="toss-btn ${tossWinner === 'R' ? 'selected' : ''}" onclick="setTossWinner('R')">${nameR}</button>
      </div>
    `;

    if (tossWinner !== null) {
      let actualWinnerName = (tossWinner === 'L') ? nameL : nameR;
      
      html += `
        <div class="flow-title step3">WINNER CHOOSES</div>
        <div class="toss-name-label">${actualWinnerName}</div>
        <div class="choice-box">
          <div class="choice-grid">
            <button class="choice-btn ${winnerChoice === 'SERVICE' ? 'selected' : ''}" onclick="setWinnerChoice('SERVICE')">SERVICE</button>
            <button class="choice-btn ${winnerChoice === 'RECEIVE' ? 'selected' : ''}" onclick="setWinnerChoice('RECEIVE')">RECEIVE</button>
          </div>
      `;
      if (flowHasCourtSelect) {
        html += `
          <div class="choice-grid">
            <button class="choice-btn ${winnerChoice === 'LEFT' ? 'selected' : ''}" onclick="setWinnerChoice('LEFT')">LEFT</button>
            <button class="choice-btn ${winnerChoice === 'RIGHT' ? 'selected' : ''}" onclick="setWinnerChoice('RIGHT')">RIGHT</button>
          </div>
        `;
      }
      html += `</div>`;
    }

    if (winnerChoice !== null) {
      const buildSummaryHtml = () => {
        let shortL = ((txtTL1 === txtTL2 || !txtTL2) ? txtTL1 : `${txtTL1} / ${txtTL2}`).trim();
        if (!shortL) shortL = flowIsDouble ? `${txtPL1} / ${txtPL2}` : txtPL1;
        let shortR = ((txtTR1 === txtTR2 || !txtTR2) ? txtTR1 : `${txtTR1} / ${txtTR2}`).trim();
        if (!shortR) shortR = flowIsDouble ? `${txtPR1} / ${txtPR2}` : txtPR1;

        let swapCourts = (tossWinner === 'L' && (winnerChoice === 'RIGHT' || loserChoice === 'LEFT')) ||
                         (tossWinner === 'R' && (winnerChoice === 'LEFT' || loserChoice === 'RIGHT'));
        let origLeftServes = (tossWinner === 'L' && (winnerChoice === 'SERVICE' || loserChoice === 'RECEIVE')) ||
                             (tossWinner === 'R' && (winnerChoice === 'RECEIVE' || loserChoice === 'SERVICE'));
        let previewSrvL = swapCourts ? !origLeftServes : origLeftServes;

        let leftDisp = swapCourts ? shortR : shortL;
        let rightDisp = swapCourts ? shortL : shortR;

        return `
          <div class="toss-confirm-summary">
            <div class="toss-summary-side">
              <span class="toss-summary-dir">L</span>
              <span class="toss-summary-name">${leftDisp}</span>
              <span class="toss-summary-badge ${previewSrvL ? 'srv' : 'rcv'}">${previewSrvL ? 'S' : 'R'}</span>
            </div>
            <div class="toss-summary-divider">/</div>
            <div class="toss-summary-side">
              <span class="toss-summary-dir">R</span>
              <span class="toss-summary-name">${rightDisp}</span>
              <span class="toss-summary-badge ${!previewSrvL ? 'srv' : 'rcv'}">${!previewSrvL ? 'S' : 'R'}</span>
            </div>
          </div>
        `;
      };

      if (!flowHasCourtSelect) {
        html += buildSummaryHtml();
        html += `<button class="action-btn" onclick="finalizeAndStart()">START MATCH</button>`;
      } else {
        let actualLoserName = (tossWinner === 'L') ? nameR : nameL;
        
        html += `
          <div class="flow-title step3">LOSER CHOOSES</div>
          <div class="toss-name-label">${actualLoserName}</div>
          <div class="choice-box">
        `;
        if (winnerChoice === 'SERVICE' || winnerChoice === 'RECEIVE') {
          html += `
            <div class="choice-grid">
              <button class="choice-btn ${loserChoice === 'LEFT' ? 'selected' : ''}" onclick="setLoserChoice('LEFT')">LEFT</button>
              <button class="choice-btn ${loserChoice === 'RIGHT' ? 'selected' : ''}" onclick="setLoserChoice('RIGHT')">RIGHT</button>
            </div>
          `;
        } else {
          html += `
            <div class="choice-grid">
              <button class="choice-btn ${loserChoice === 'SERVICE' ? 'selected' : ''}" onclick="setLoserChoice('SERVICE')">SERVICE</button>
              <button class="choice-btn ${loserChoice === 'RECEIVE' ? 'selected' : ''}" onclick="setLoserChoice('RECEIVE')">RECEIVE</button>
            </div>
          `;
        }
        html += `</div>`;
        
        if (loserChoice !== null) {
          html += buildSummaryHtml();
          html += `<button class="action-btn" onclick="finalizeAndStart()">START MATCH</button>`;
        }
      }
    }

    contentArea.innerHTML = html;
  }
}