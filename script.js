    // --- Utilities ---
    const tabs = document.querySelectorAll('.tab');
    const sections = document.querySelectorAll('.section');

    tabs.forEach(btn=>{
      btn.addEventListener('click', ()=>{
        tabs.forEach(b=>b.classList.remove('active'));
        btn.classList.add('active');
        const sectionId = btn.dataset.section;
        sections.forEach(s=>s.hidden = s.id !== sectionId);
      })
    });

    function showLoader(el){
      el.innerHTML = `<div class="loader"><span class="dots"><span class="dot"></span><span class="dot"></span><span class="dot"></span></span> Calculating</div>`;
      el.hidden = false;
    }

    function showResultCard(cardEl, valueEl, text, success = true){
      // highlight result value and show card
      valueEl.textContent = text;
      cardEl.style.borderColor = success ? 'rgba(52,211,153,0.12)' : 'rgba(251,113,133,0.12)';
      cardEl.hidden = false;
    }

    function hideCard(cardEl){ cardEl.hidden = true; }

    // --- Arithmetic handlers ---
    const aNum1 = document.getElementById('a-num1');
    const aNum2 = document.getElementById('a-num2');
    const aResultCard = document.getElementById('a-result');
    const aValue = document.getElementById('a-value');
    document.querySelectorAll('[data-op]').forEach(btn=>{
      btn.addEventListener('click', ()=>{
        const op = btn.dataset.op;
        const v1 = parseFloat(aNum1.value);
        const v2 = parseFloat(aNum2.value);
        if (isNaN(v1) || isNaN(v2)){
          showResultCard(aResultCard, aValue, 'Please enter valid numbers', false);
          return;
        }
        showLoader(aValue);
        // simulate loading
        setTimeout(()=>{
          if (op === 'add') showResultCard(aResultCard, aValue, `${v1} + ${v2} = ${v1+v2}`);
          else if (op === 'sub') showResultCard(aResultCard, aValue, `${v1} - ${v2} = ${v1-v2}`);
          else if (op === 'mul') showResultCard(aResultCard, aValue, `${v1} × ${v2} = ${v1*v2}`);
          else if (op === 'div'){
            if (v2 === 0) showResultCard(aResultCard, aValue, '⚠️ Division by zero is not allowed', false);
            else showResultCard(aResultCard, aValue, `${v1} ÷ ${v2} = ${v1/v2}`);
          }
        }, 700);
      })
    });
    document.getElementById('a-clear').addEventListener('click', ()=>{aNum1.value=''; aNum2.value=''; hideCard(aResultCard)});

    // --- Comparison handlers ---
    const cNum1 = document.getElementById('c-num1');
    const cNum2 = document.getElementById('c-num2');
    const cOp = document.getElementById('c-op');
    const cResultCard = document.getElementById('c-result');
    const cValue = document.getElementById('c-value');
    document.getElementById('c-check').addEventListener('click', ()=>{
      const v1 = parseFloat(cNum1.value);
      const v2 = parseFloat(cNum2.value);
      if (isNaN(v1) || isNaN(v2)){
        showResultCard(cResultCard, cValue, 'Please enter valid numbers', false);
        return;
      }
      showLoader(cValue);
      setTimeout(()=>{
        const op = cOp.value;
        let res = '';
        if (op === 'eq') res = (v1 === v2) ? `${v1} is equal to ${v2}` : `${v1} is not equal to ${v2}`;
        else if (op === 'neq') res = (v1 !== v2) ? `${v1} is not equal to ${v2}` : `${v1} is equal to ${v2}`;
        else if (op === 'gt') res = (v1 > v2) ? `${v1} is greater than ${v2}` : `${v2} is greater than ${v1}`;
        else if (op === 'lt') res = (v1 < v2) ? `${v1} is less than ${v2}` : `${v2} is less than ${v1}`;
        showResultCard(cResultCard, cValue, res);
      }, 700);
    });
    document.getElementById('c-clear').addEventListener('click', ()=>{cNum1.value=''; cNum2.value=''; hideCard(cResultCard)});

    // --- Logical handlers ---
    const lAge = document.getElementById('l-age');
    const lQuali = document.getElementById('l-quali');
    const lResultCard = document.getElementById('l-result');
    const lValue = document.getElementById('l-value');
    document.getElementById('l-check').addEventListener('click', ()=>{
      const age = parseInt(lAge.value,10);
      if (isNaN(age)) { showResultCard(lResultCard, lValue, 'Please enter a valid age', false); return; }
      showLoader(lValue);
      setTimeout(()=>{
        if (age >= 17 && age <= 32) {
          // check qualification
          const q = lQuali.value;
          if (q === 'graduated' || q === 'final') showResultCard(lResultCard, lValue, 'Eligible: meets age and qualification requirements');
          else showResultCard(lResultCard, lValue, 'Not eligible: must be graduated or in final year', false);
        } else {
          showResultCard(lResultCard, lValue, 'Not eligible due to age (17-32)', false);
        }
      }, 700);
    });
    document.getElementById('l-clear').addEventListener('click', ()=>{lAge.value=''; lQuali.value='none'; hideCard(lResultCard)});

    // --- Area handlers ---
    const areaType = document.getElementById('area-type');
    const areaA = document.getElementById('area-a');
    const areaB = document.getElementById('area-b');
    const areaResultCard = document.getElementById('area-result');
    const areaValue = document.getElementById('area-value');

    function updateAreaPlaceholders(){
      const t = areaType.value;
      if (t === 'square'){
        areaA.placeholder = 'Side'; areaB.placeholder = 'Not used (ignore)'; areaB.parentElement.style.display='none';
      } else if (t === 'triangle'){
        areaA.placeholder = 'Base'; areaB.placeholder = 'Height'; areaB.parentElement.style.display='block';
      } else if (t === 'circle'){
        areaA.placeholder = 'Radius'; areaB.placeholder = 'Not used (ignore)'; areaB.parentElement.style.display='none';
      } else if (t === 'rectangle'){
        areaA.placeholder = 'Length'; areaB.placeholder = 'Width'; areaB.parentElement.style.display='block';
      }
    }
    updateAreaPlaceholders();
    areaType.addEventListener('change', updateAreaPlaceholders);

    document.getElementById('area-calc').addEventListener('click', ()=>{
      const t = areaType.value;
      const a = parseFloat(areaA.value);
      const b = parseFloat(areaB.value);
      if (isNaN(a) || ( (t==='triangle' || t==='rectangle') && isNaN(b) )){ showResultCard(areaResultCard, areaValue, 'Please enter valid values', false); return; }
      showLoader(areaValue);
      setTimeout(()=>{
        let area = 0;
        if (t === 'square') area = a*a;
        else if (t === 'triangle') area = 0.5 * a * b;
        else if (t === 'circle') area = Math.PI * a * a;
        else if (t === 'rectangle') area = a * b;
        showResultCard(areaResultCard, areaValue, `Area = ${Number(area.toFixed(4))}`);
      },700);
    });
    document.getElementById('area-clear').addEventListener('click', ()=>{areaA.value=''; areaB.value=''; hideCard(areaResultCard)});

    // keyboard shortcuts: Enter triggers calculate for focused section
    document.addEventListener('keydown', (e)=>{
      if (e.key === 'Enter'){
        const visible = Array.from(sections).find(s=>!s.hidden);
        if (!visible) return;
        const id = visible.id;
        if (id === 'arithmetic') document.querySelector('[data-op].primary')?.click();
        else if (id === 'comparison') document.getElementById('c-check').click();
        else if (id === 'logical') document.getElementById('l-check').click();
        else if (id === 'area') document.getElementById('area-calc').click();
      }
    });
