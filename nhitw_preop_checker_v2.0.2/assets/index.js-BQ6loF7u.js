(function(){function e(e){if(document.getElementById(`preop-checker-btn`))return;let t=document.createElement(`button`);t.id=`preop-checker-btn`,t.className=`preop-floating-btn`,t.innerText=`🔍 術前藥物檢索`,t.addEventListener(`click`,e),document.body.appendChild(t)}function t(e){return typeof e==`string`?e.replace(/[&<>'"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,"'":`&#39;`,'"':`&quot;`})[e]):e}function n(e,n){let r=document.getElementById(`preop-modal-backdrop`);r&&r.remove();let i=document.createElement(`div`);i.id=`preop-modal-backdrop`,i.className=`preop-modal-backdrop`;let a=``;a=n.length===0?`<div class="preop-no-data">近三個月內無偵測到特定術前高風險藥物。</div>`:`
      <table class="preop-table">
        <thead>
          <tr>
            <th style="width: 12%">建議停藥</th>
            <th style="width: 25%">藥品名稱</th>
            <th class="hide-in-print" style="width: 12%">ATC碼</th>
            <th style="width: 15%">藥理類別</th>
            <th style="width: 13%">最近處方日</th>
            <th style="width: 23%">臨床備註/指示</th>
          </tr>
        </thead>
        <tbody>
          ${n.map(e=>`
      <tr>
        <td><span class="preop-tag">${t(e.rule.days)}</span></td>
        <td>
          ${e.rule.cht?`<strong>${t(e.rule.cht)}</strong><br/>`:``}
          <span style="font-size: 0.9em; color: #4a5568;">${t(e.medicineName)}</span>
        </td>
        <td class="hide-in-print">${t(e.atcCode)}</td>
        <td>${t(e.rule.category)}</td>
        <td>${t(e.date)}</td>
        <td>${t(e.rule.note)}</td>
      </tr>
    `).join(``)}
        </tbody>
      </table>
    `,i.innerHTML=`
    <div class="preop-modal-content">
      <!-- Header Section -->
      <div class="preop-modal-header">
        <div style="flex-grow: 1; text-align: center;">
          <h2 class="print-title">【術前高風險用藥評估暨停藥建議單】</h2>
          <div class="preop-subtitle">※ 本表供臨床參考，實際處置請依醫囑為準。</div>
        </div>
        <button class="preop-modal-close hide-in-print" id="preop-modal-close">&times;</button>
      </div>

      <div class="preop-modal-body">
        <!-- Patient Info Section -->
        <div class="preop-patient-info">
          <table class="patient-info-table">
            <tr>
              <th>病患姓名</th><td>${t(e.name)}</td>
              <th>身分證字號</th><td>${t(e.id)}</td>
              <th>評估日期</th><td>${t(e.originalDate)}</td>
            </tr>
          </table>
        </div>

        <!-- GLP-1 Specific Alert -->
        ${n.some(e=>e.rule.category===`GLP-1 RA`)?`
        <div class="preop-clinical-alert">
          <strong>⚠️ 【高度吸入性肺炎 風險警示】</strong><br>
          偵測到 GLP-1 類藥物 (如 Ozempic, Trulicity)。除建議停藥 7 天外，<br>
          <strong>手術前一日建議僅能進食清流質飲食</strong>。
        </div>`:``}

        <!-- Main Drug Table -->
        ${a}

        <!-- Signature Section (Visible in Print) -->
        <div class="preop-signature-section">
          <div class="sig-row">
            <div class="sig-box">評估醫師/藥師簽章：____________________</div>
            <div class="sig-box">麻醉科醫師複核：____________________</div>
          </div>
          <div class="sig-footer">
            評估時間：${new Date().toLocaleString(`zh-TW`)} | 本文件由健保雲端藥歷自動化掃描系統產生
          </div>
        </div>
      </div>

      <!-- Action Buttons -->
      <div class="preop-modal-footer hide-in-print">
        <button class="preop-btn preop-btn-cancel" id="preop-modal-cancel">取消</button>
        <button class="preop-btn preop-btn-print" id="preop-modal-print">🖨️ 一鍵列印評估單</button>
      </div>
    </div>
  `,document.body.appendChild(i),document.getElementById(`preop-modal-close`).onclick=()=>i.remove(),document.getElementById(`preop-modal-cancel`).onclick=()=>i.remove(),document.getElementById(`preop-modal-print`).onclick=()=>{window.print()}}var r=[{name:`STEGLUJAN`,atc:`A10BD23`,days:`4 天`,category:`SGLT2i`,ingredients:[`ERTUGLIFLOZIN`],note:`含 Ertugliflozin 需停 4 天`,cht:`釋糖健`},{name:`FORXIGA`,atc:`A10BK01`,days:`3 天`,category:`SGLT2i`,ingredients:[`DAPAGLIFLOZIN`],note:`Dapagliflozin`,cht:`福適佳`},{name:`JARDIANCE`,atc:`A10BK03`,days:`3 天`,category:`SGLT2i`,ingredients:[`EMPAGLIFLOZIN`],note:`Empagliflozin`,cht:`恩排糖`},{name:`CANAGLU`,atc:`A10BK02`,days:`3 天`,category:`SGLT2i`,ingredients:[`CANAGLIFLOZIN`],note:`Canagliflozin`,cht:`可拿糖`},{name:`INVOKANA`,atc:`A10BK02`,days:`3 天`,category:`SGLT2i`,ingredients:[`CANAGLIFLOZIN`],note:`Canagliflozin`,cht:`穩可糖`},{name:`GLYXAMBI`,atc:`A10BD19`,days:`3 天`,category:`SGLT2i`,ingredients:[`EMPAGLIFLOZIN`],note:`Empagliflozin/Linagliptin`,cht:`糖順平`},{name:`QTERN`,atc:`A10BD21`,days:`3 天`,category:`SGLT2i`,ingredients:[`DAPAGLIFLOZIN`],note:`Dapagliflozin/Saxagliptin`,cht:`控糖穩`},{name:`XIGDUO`,atc:`A10BD15`,days:`3 天`,category:`SGLT2i`,ingredients:[`DAPAGLIFLOZIN`],note:`Dapagliflozin/Metformin`,cht:`釋多糖`},{name:`SYNJARDY`,atc:`A10BD20`,days:`3 天`,category:`SGLT2i`,ingredients:[`EMPAGLIFLOZIN`],note:`Empagliflozin/Metformin`,cht:`恩美糖`},{name:`LICODIN`,atc:`B01AC05`,days:`10 天`,category:`P2Y12`,ingredients:[`TICLOPIDINE`],note:`Ticlopidine`,cht:`力抗栓`},{name:`EFIENT`,atc:`B01AC22`,days:`7 天`,category:`P2Y12`,ingredients:[`PRASUGREL`],note:`Prasugrel (規範標註 5-7 天)`,cht:`抑凝安`},{name:`PLAVIX`,atc:`B01AC04`,days:`5 天`,category:`P2Y12`,ingredients:[`CLOPIDOGREL`],note:`Clopidogrel (規範標註 5-7 天)`,cht:`保栓通`},{name:`BRILINTA`,atc:`B01AC24`,days:`5 天`,category:`P2Y12`,ingredients:[`TICAGRELOR`],note:`Ticagrelor (規範標註 5-7 天)`,cht:`百無凝`},{name:`COFARIN`,atc:`B01AA03`,days:`5-7 天`,category:`VKA`,ingredients:[`WARFARIN`],note:`Warfarin (高風險患者需考慮安排 Heparin bridge)`,cht:`可化凝`},{name:`ASPIRIN`,atc:`B01AC06`,days:`5-7 天/不需停`,category:`Antiplatelet`,ingredients:[`ASPIRIN`,`ACETYLSALICYLIC ACID`],note:`依手術風險而定`,cht:`阿斯匹靈`},{name:`BOKEY`,atc:`B01AC06`,days:`5-7 天/不需停`,category:`Antiplatelet`,ingredients:[`ASPIRIN`,`ACETYLSALICYLIC ACID`],note:`依手術風險而定`,cht:`伯基`},{name:`PLETAAL`,atc:`B01AC23`,days:`3 天`,category:`Antiplatelet`,ingredients:[`CILOSTAZOL`],note:`Cilostazol`,cht:`普達`},{name:`SANDEL`,atc:`B01AC07`,days:`3 天`,category:`Antiplatelet`,ingredients:[`DIPYRIDAMOLE`],note:`Dipyridamole`,cht:`順達`},{name:`ELIQUIS`,atc:`B01AF02`,days:`2 天`,category:`NOAC`,ingredients:[`APIXABAN`],note:`Apixaban`,cht:`艾必克凝`},{name:`PRADAXA`,atc:`B01AE07`,days:`2 天`,category:`NOAC`,ingredients:[`DABIGATRAN`],note:`Dabigatran`,cht:`普泰達`},{name:`LIXIANA`,atc:`B01AF03`,days:`2 天`,category:`NOAC`,ingredients:[`EDOXABAN`],note:`Edoxaban`,cht:`里先安`},{name:`XARELTO`,atc:`B01AF01`,days:`2 天`,category:`NOAC`,ingredients:[`RIVAROXABAN`],note:`Rivaroxaban`,cht:`拜瑞妥`},{name:`CLEXANE`,atc:`B01AB05`,days:`24 小時`,category:`Heparin`,ingredients:[`ENOXAPARIN`],note:`Enoxaparin`,cht:`克立生`},{name:`HEPARIN`,atc:`B01AB01`,days:`12 小時`,category:`Heparin`,ingredients:[`HEPARIN`],note:`Unfractionated Heparin`,cht:`肝素`},{name:`LIPANTHYL`,atc:`C10AB05`,days:`24 小時`,category:`Lipid`,ingredients:[`FENOFIBRATE`],note:`Fenofibrate`,cht:`弗尼利`},{name:`LOPID`,atc:`C10AB01`,days:`24 小時`,category:`Lipid`,ingredients:[`GEMFIBROZIL`],note:`Gemfibrozil`,cht:`洛必得`},{name:`GINCARE`,atc:`N06DX02`,days:`36 小時`,category:`Herbal`,ingredients:[`GINKGO`],note:`Ginkgo Biloba 銀杏`,cht:`循利寧`},{name:`ACEI/ARB`,atc:`C09`,days:`手術當天早上暫停服用`,category:`ACEI/ARB`,ingredients:[`SARTAN`,`PRIL`],note:`降血壓用藥`,cht:`血壓藥 (ACEI/ARB)`},{name:`METFORMIN`,atc:`A10BA02`,days:`1 天`,category:`Metformin`,ingredients:[`METFORMIN`],note:`含 Metformin 成分口服降血糖藥，建議術前一天停藥`,cht:`二甲雙胍類`},{name:`OZEMPIC`,atc:`A10BJ05`,days:`7 天`,category:`GLP-1 RA`,ingredients:[`SEMAGLUTIDE`],note:`前一日全天清流質飲食`,cht:`胰妥讚`},{name:`TRULICITY`,atc:`A10BJ05`,days:`7 天`,category:`GLP-1 RA`,ingredients:[`DULAGLUTIDE`],note:`前一日全天清流質飲食`,cht:`易週糖`},{name:`MOUNJARO`,atc:`A10BJ07`,days:`7 天`,category:`GLP-1 RA`,ingredients:[`TIRZEPATIDE`],note:`前一日全天清流質飲食`,cht:`蒙加若`},{name:`SAXENDA`,atc:`A10BJ02`,days:`7 天`,category:`GLP-1 RA`,ingredients:[`LIRAGLUTIDE`],note:`前一日全天清流質飲食`,cht:`善纖達`},{name:`RYBELSUS`,atc:`A10BJ05`,days:`7 天`,category:`GLP-1 RA`,ingredients:[`SEMAGLUTIDE`],note:`前一日全天清流質飲食`,cht:`瑞倍適`},{name:`VICTOZA`,atc:`A10BJ02`,days:`7 天`,category:`GLP-1 RA`,ingredients:[`LIRAGLUTIDE`],note:`前一日全天清流質飲食`,cht:`胰妥善`},{name:`BYETTA`,atc:`A10BJ01`,days:`7 天`,category:`GLP-1 RA`,ingredients:[`EXENATIDE`],note:`前一日全天清流質飲食`,cht:`百泌達`},{name:`BYDUREON`,atc:`A10BJ01`,days:`7 天`,category:`GLP-1 RA`,ingredients:[`EXENATIDE`],note:`前一日全天清流質飲食`,cht:`百達揚`}];function i(e){if(!e)return!1;let t=e.split(`/`);if(t.length!==3)return!1;let n=parseInt(t[0],10)+1911,r=parseInt(t[1],10)-1,i=parseInt(t[2],10),a=new Date(n,r,i),o=Math.abs(new Date-a);return Math.ceil(o/(1e3*60*60*24))<=90}function a(e,t,n){let i=e?e.toUpperCase():``,a=t?t.toUpperCase():``,o=n?n.toUpperCase():``;for(let e of r){if(i.includes(e.name)||e.atc&&a.startsWith(e.atc))return e;if(e.ingredients&&e.ingredients.length>0&&o){if(e.category===`SGLT2i`){for(let t of e.ingredients)if(t.includes(`GLIFLOZIN`)&&o.includes(t))return e}else for(let t of e.ingredients)if(o.includes(t))return e}}return a.startsWith(`A10BK`)||o.includes(`GLIFLOZIN`)?{name:e,atc:t||`A10BK`,days:`3 天`,category:`SGLT2i`,ingredients:[],note:`單方/含 SGLT2 抑制劑`}:null}function o(){let e=``,t=``,n=document.querySelector(`.member-info .name`);n&&(e=n.textContent.trim());let r=document.querySelector(`.member-info .idno`);if(r){let e=r.textContent.trim(),n=e.match(/[A-Z][12\d][*\d]{7}\d/);t=n?n[0]:e.replace(`身分證號：`,``).trim()}if(!e){let t=document.querySelector(`span[id*="Name"]`);t&&(e=t.textContent.trim())}e||=`未知病患`,t||=`**********`;let i=e;e.length>=2&&!e.includes(`〇`)&&!e.includes(`*`)&&(i=e.length===2?e.charAt(0)+`〇`:e.charAt(0)+`〇`.repeat(e.length-2)+e.charAt(e.length-1));let a=t;return t.length===10&&!t.includes(`*`)&&(a=t.substring(0,4)+`****`+t.substring(8)),{name:i,id:a,originalDate:new Date().toLocaleDateString(`zh-TW`)}}function s(){let e=document.querySelectorAll(`table`),t=[];e.forEach(e=>{let n=Array.from(e.querySelectorAll(`thead th`)).map(e=>e.textContent.trim());if(n.length===0)return;let r={藥品名稱:n.indexOf(`藥品名稱`),就醫日期:n.indexOf(`就醫日期`),ATC5代碼:n.indexOf(`ATC5代碼`),成分名稱:n.indexOf(`成分名稱`)};r.藥品名稱===-1||r.就醫日期===-1||e.querySelectorAll(`tbody tr`).forEach(e=>{let n=e.querySelectorAll(`td`);if(n.length===0)return;let o=n[r.就醫日期]?.textContent.trim(),s=n[r.藥品名稱]?.textContent.trim(),c=r.ATC5代碼===-1?``:n[r.ATC5代碼]?.textContent.trim(),l=r.成分名稱===-1?``:n[r.成分名稱]?.textContent.trim();if(i(o)){let e=a(s,c,l);e&&t.push({date:o,medicineName:s,atcCode:c||e.atc,rule:e})}})});let r={};t.forEach(e=>{let t=`${e.rule.category}_${e.rule.name}`;if(!r[t])r[t]=e;else{let n=e.date.split(`/`),i=r[t].date.split(`/`);parseInt(n[0])*1e4+parseInt(n[1])*100+parseInt(n[2])>parseInt(i[0])*1e4+parseInt(i[1])*100+parseInt(i[2])&&(r[t]=e)}});let s=Object.values(r);n(o(),s)}function c(){let t=window.location.href;(t.includes(`nhi.gov.tw`)||t.includes(`mock_medcloud.html`))&&e(()=>s())}var l=new MutationObserver(()=>{c()});document.readyState===`loading`?document.addEventListener(`DOMContentLoaded`,()=>{c(),l.observe(document.body,{childList:!0,subtree:!0})}):(c(),l.observe(document.body,{childList:!0,subtree:!0}));})()