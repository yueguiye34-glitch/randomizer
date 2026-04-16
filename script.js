(function(){
  const countInput = document.getElementById('count');
  const generateBtn = document.getElementById('generate');
  const shuffleBtn = document.getElementById('shuffle');
  const randColorsBtn = document.getElementById('randColors');
  const clearBtn = document.getElementById('clear');
  const itemsContainer = document.getElementById('items');
  const resultContainer = document.getElementById('result');

  function randomColorHex(){
    const n = () => Math.floor(Math.random()*256);
    return '#'+[n(),n(),n()].map(x=>x.toString(16).padStart(2,'0')).join('');
  }

  function isLightColor(hex){
    const r = parseInt(hex.slice(1,3),16);
    const g = parseInt(hex.slice(3,5),16);
    const b = parseInt(hex.slice(5,7),16);
    const lum = (0.2126*r + 0.7152*g + 0.0722*b)/255;
    return lum > 0.6;
  }

  function createItems(n){
    itemsContainer.innerHTML = '';
    for(let i=0;i<n;i++){
      const row = document.createElement('div');
      row.className = 'item';
      const idx = document.createElement('div');
      idx.className = 'index';
      idx.textContent = '#'+(i+1);
      const nameInput = document.createElement('input');
      nameInput.type = 'text';
      nameInput.value = `項目 ${i+1}`;
      const colorInput = document.createElement('input');
      colorInput.type = 'color';
      colorInput.value = randomColorHex();
      const sample = document.createElement('div');
      sample.className = 'color-sample';
      sample.style.backgroundColor = colorInput.value;
      colorInput.addEventListener('input', ()=> sample.style.backgroundColor = colorInput.value);
      row.appendChild(idx);
      row.appendChild(nameInput);
      row.appendChild(colorInput);
      row.appendChild(sample);
      itemsContainer.appendChild(row);
    }
    shuffleBtn.disabled = false;
    randColorsBtn.disabled = false;
  }

  generateBtn.addEventListener('click', ()=> {
    let n = parseInt(countInput.value,10) || 0;
    if(n < 1) n = 1;
    if(n > 500) n = 500;
    createItems(n);
    resultContainer.innerHTML = '';
  });

  shuffleBtn.addEventListener('click', ()=> {
    const rows = Array.from(itemsContainer.querySelectorAll('.item'));
    if(rows.length === 0) return;
    const arr = rows.map(row => {
      const name = row.querySelector('input[type="text"]').value.trim() || '(未命名)';
      const color = row.querySelector('input[type="color"]').value;
      return {name,color};
    });
    for(let i = arr.length -1; i > 0; i--){
      const j = Math.floor(Math.random()*(i+1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    resultContainer.innerHTML = '';
    arr.forEach(item => {
      const chip = document.createElement('div');
      chip.className = 'chip';
      chip.textContent = item.name;
      chip.style.backgroundColor = item.color;
      chip.style.color = isLightColor(item.color) ? '#111' : '#fff';
      resultContainer.appendChild(chip);
    });
  });

  randColorsBtn.addEventListener('click', ()=> {
    const colors = itemsContainer.querySelectorAll('input[type="color"]');
    colors.forEach(c => { const v = randomColorHex(); c.value = v; c.dispatchEvent(new Event('input')); });
  });

  clearBtn.addEventListener('click', ()=> {
    itemsContainer.innerHTML = '';
    resultContainer.innerHTML = '';
    shuffleBtn.disabled = true;
    randColorsBtn.disabled = true;
  });

  // 預設建立項目
  createItems(parseInt(countInput.value,10) || 6);
})();