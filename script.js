/* === PAGAMENTOS: Config === */
const PIX_KEY = "1734054000153";         // ex: CPF/CNPJ/Email/Celular
const RECEIVER_NAME = "REPROESTE GRAFICA RAPIDA";            // máx 25 chars
const RECEIVER_CITY = "ITAUNA";              // máx 15 chars (sem acento idealmente)
const MP_LINK = ""; // Cole aqui seu link de pagamento do Mercado Pago (opcional)
const TON_LINK = ""; // Cole aqui seu link de pagamento do TON (opcional)
/* ========================= */

function toggleMenu(){document.querySelector('.nav').classList.toggle('open')}
function prefill(item){const el=document.getElementById('produto'); if(el){ el.value=item+' — descreva detalhes aqui'; location.hash='orcamento'; el.focus(); }}
function sendQuote(e){e.preventDefault();const nome=document.getElementById('nome').value.trim();const fone=document.getElementById('fone').value.trim();const produto=document.getElementById('produto').value.trim();const qtd=(document.getElementById('qtd')||{}).value||'';const acab=(document.getElementById('acab')||{}).value||'';const arte=(document.getElementById('arte')||{}).value||'';const msg=`Olá, sou ${nome}. Telefone: ${fone}. Quero orçamento de: ${produto}. Tamanho/Quantidade: ${qtd||'-'}. Acabamento: ${acab||'-'}. Arte: ${arte}.`; const url=`https://wa.me/5537999066100?text=${encodeURIComponent(msg)}`; window.open(url,'_blank'); return false;}


/* === Helpers === */
function stripAccents(s){ try { return s.normalize('NFD').replace(/[\u0300-\u036f]/g,''); } catch(e){ return s; } }
function safeStr(s, max){ s = (s||'').toString().trim(); s = stripAccents(s); if(max) s = s.substring(0,max); return s; }



/* === PIX BR Code builder (robusto) === */
function emv(id, value) {
  value = (value || "").toString();
  const len = String(value.length).padStart(2, '0');
  return id + len + value;
}
function crc16(payload) {
  let polynom = 0x1021, result = 0xFFFF;
  for (let i = 0; i < payload.length; i++) {
    result ^= (payload.charCodeAt(i) << 8);
    for (let j = 0; j < 8; j++) {
      if ((result & 0x8000) !== 0) result = (result << 1) ^ polynom;
      else result = (result << 1);
      result &= 0xFFFF;
    }
  }
  return result.toString(16).toUpperCase().padStart(4, '0');
}
function stripAccents(s) {
  try { return s.normalize('NFD').replace(/[\u0300-\u036f]/g, ''); } catch (e) { return s; }
}
function safeStr(s, max) {
  s = (s || '').toString().trim();
  s = stripAccents(s);
  if (max) s = s.substring(0, max);
  return s;
}
function buildPixPayload({ key, name, city, amount, txid, desc }) {
  key = (key || "").toString().trim();
  if (!key) throw new Error("Chave PIX não definida");
  const guiFields = emv("00", "br.gov.bcb.pix") +
                    emv("01", key) +
                    (desc ? emv("02", safeStr(desc, 40)) : "");
  const mai = emv("26", guiFields);
  const mcc = emv("52", "0000");
  const txnCurrency = emv("53", "986");
  const txnAmount = amount ? emv("54", Number(amount).toFixed(2)) : "";
  const country = emv("58", "BR");
  const merchantName = emv("59", safeStr(name || "REPROESTE", 25));
  const merchantCity = emv("60", safeStr(city || "ITAUNA", 15));
  const addData = emv("62", emv("05", safeStr(txid || "REPROESTE", 25)));
  const payload = emv("00", "01") + emv("01", "12") + mai + mcc + txnCurrency +
                  txnAmount + country + merchantName + merchantCity + addData + "6304";
  return payload + crc16(payload);
}
function gerarPix() {
  const v = document.getElementById('payValor')?.value.trim();
  const d = document.getElementById('payDesc')?.value.trim();
  if (!v || isNaN(Number(v))) {
    alert("Informe um valor válido para o PIX.");
    return;
  }
  try {
    const payload = buildPixPayload({
      key: PIX_KEY,
      name: RECEIVER_NAME,
      city: RECEIVER_CITY,
      amount: v,
      txid: "REPROESTE-" + Date.now().toString().slice(-6),
      desc: d
    });
    const area = document.getElementById('pixArea');
    const ta = document.getElementById('pixPayload');
    const qr = document.getElementById('pixQR');
    area.style.display = 'block';
    ta.value = payload;
    // Primary QR source
    const primary = "https://chart.googleapis.com/chart?cht=qr&chs=240x240&chl=" + encodeURIComponent(payload);
    // Fallback QR source
    const fallback = "https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=" + encodeURIComponent(payload);
    if (qr) {
      qr.onerror = function() { this.onerror = null; this.src = fallback; };
      qr.src = primary;
      qr.style.display = 'block';
    }
    const btnMP = document.getElementById('btnCardMP');
    if (btnMP) {
      if (MP_LINK) { btnMP.href = MP_LINK; btnMP.style.pointerEvents = 'auto'; }
      else if (TON_LINK) { btnMP.href = TON_LINK; btnMP.style.pointerEvents = 'auto'; btnMP.textContent = "Pagar com Cartão (TON)"; }
      else { btnMP.href = "#"; btnMP.style.pointerEvents = 'none'; btnMP.title = "Configure seu link de cartão em script.js"; }
    }
  } catch (err) {
    alert("Erro ao gerar PIX: " + (err?.message || err));
  }
}
function copiarPix() {
  const ta = document.getElementById('pixPayload');
  ta.select();
  ta.setSelectionRange(0, 99999);
  document.execCommand('copy');
  alert("Código PIX copiado!");
}

