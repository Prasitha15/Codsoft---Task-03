const display = document.getElementById('display');
const keys = document.querySelectorAll('[data-value]');
const btnClear = document.getElementById('clear');
const btnDel = document.getElementById('del');
const btnEq = document.getElementById('equals');

const OPS = '+-*/';

function setDisplay(v) { display.value = v; }
function getDisplay() { return display.value || ''; }

function append(value) {
  let expr = getDisplay();

  if (value === '%') {
    const match = expr.match(/(\d+(\.\d+)?)$/);
    if (!match) return;
    const num = parseFloat(match[1]) / 100;
    expr = expr.slice(0, -match[1].length) + num;
    return setDisplay(expr);
  }

  if (OPS.includes(value)) {
    if (expr === '' && value !== '-') return; 
    if (OPS.includes(expr.slice(-1))) {
      expr = expr.slice(0, -1);
    }
  }


  if (value === '.') {
    const lastChunk = expr.split(/[+\-*/]/).pop();
    if (lastChunk.includes('.')) return;
    if (lastChunk === '') expr += '0'; 
  }

  setDisplay(expr + value);
}

function clearDisplay() { setDisplay(''); }
function deleteLast() { setDisplay(getDisplay().slice(0, -1)); }

function evaluateExpr() {
  let expr = getDisplay();
  if (!expr) return;


  if (OPS.includes(expr.slice(-1))) expr = expr.slice(0, -1);

  
  if (!/^[0-9+\-*/.() ]+$/.test(expr)) {
    return setDisplay('Error');
  }

  try {
    
    const result = new Function(`return ${expr}`)();
    setDisplay(Number.isFinite(result) ? String(result) : 'Error');
  } catch {
    setDisplay('Error');
  }
}

keys.forEach(btn => {
  btn.addEventListener('click', () => append(btn.dataset.value));
});
btnClear.addEventListener('click', clearDisplay);
btnDel.addEventListener('click', deleteLast);
btnEq.addEventListener('click', evaluateExpr);


document.addEventListener('keydown', (e) => {
  const k = e.key;
  if (/\d/.test(k)) return append(k);
  if (k === '.') return append('.');
  if (['+', '-', '*', '/'].includes(k)) return append(k);
  if (k === 'Enter' || k === '=') return evaluateExpr();
  if (k === 'Backspace') return deleteLast();
  if (k.toLowerCase() === 'c') return clearDisplay();
  if (k === '%') return append('%');
});
