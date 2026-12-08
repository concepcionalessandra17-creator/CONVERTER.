// Unit Definitions across 10 Fields
const UNIT_DATA = {
  length: {
    name: 'Length',
    base: 'm',
    units: {
      m: { name: 'Meter', symbol: 'm', ratio: 1 },
      km: { name: 'Kilometer', symbol: 'km', ratio: 1000 },
      cm: { name: 'Centimeter', symbol: 'cm', ratio: 0.01 },
      mm: { name: 'Millimeter', symbol: 'mm', ratio: 0.001 },
      mi: { name: 'Mile', symbol: 'mi', ratio: 1609.344 },
      yd: { name: 'Yard', symbol: 'yd', ratio: 0.9144 },
      ft: { name: 'Foot', symbol: 'ft', ratio: 0.3048 },
      in: { name: 'Inch', symbol: 'in', ratio: 0.0254 }
    }
  },
  mass: {
    name: 'Mass & Weight',
    base: 'kg',
    units: {
      kg: { name: 'Kilogram', symbol: 'kg', ratio: 1 },
      g: { name: 'Gram', symbol: 'g', ratio: 0.001 },
      mg: { name: 'Milligram', symbol: 'mg', ratio: 0.000001 },
      lb: { name: 'Pound', symbol: 'lb', ratio: 0.45359237 },
      oz: { name: 'Ounce', symbol: 'oz', ratio: 0.028349523125 },
      t: { name: 'Metric Ton', symbol: 't', ratio: 1000 }
    }
  },
  temperature: {
    name: 'Temperature',
    custom: true,
    units: {
      C: { name: 'Celsius', symbol: '°C' },
      F: { name: 'Fahrenheit', symbol: '°F' },
      K: { name: 'Kelvin', symbol: 'K' }
    }
  },
  area: {
    name: 'Area',
    base: 'sq_m',
    units: {
      sq_m: { name: 'Square Meter', symbol: 'm²', ratio: 1 },
      sq_km: { name: 'Square Kilometer', symbol: 'km²', ratio: 1000000 },
      sq_ft: { name: 'Square Foot', symbol: 'ft²', ratio: 0.09290304 },
      acre: { name: 'Acre', symbol: 'ac', ratio: 4046.8564224 },
      hectare: { name: 'Hectare', symbol: 'ha', ratio: 10000 }
    }
  },
  volume: {
    name: 'Volume',
    base: 'l',
    units: {
      l: { name: 'Liter', symbol: 'L', ratio: 1 },
      ml: { name: 'Milliliter', symbol: 'mL', ratio: 0.001 },
      cu_m: { name: 'Cubic Meter', symbol: 'm³', ratio: 1000 },
      gal: { name: 'US Gallon', symbol: 'gal', ratio: 3.785411784 },
      cup: { name: 'US Cup', symbol: 'cup', ratio: 0.2365882365 }
    }
  },
  speed: {
    name: 'Speed',
    base: 'm_s',
    units: {
      m_s: { name: 'Meters per Second', symbol: 'm/s', ratio: 1 },
      km_h: { name: 'Kilometers per Hour', symbol: 'km/h', ratio: 1 / 3.6 },
      mph: { name: 'Miles per Hour', symbol: 'mph', ratio: 0.44704 },
      knot: { name: 'Knot', symbol: 'kn', ratio: 0.514444 }
    }
  },
  time: {
    name: 'Time',
    base: 's',
    units: {
      s: { name: 'Second', symbol: 's', ratio: 1 },
      min: { name: 'Minute', symbol: 'min', ratio: 60 },
      h: { name: 'Hour', symbol: 'h', ratio: 3600 },
      d: { name: 'Day', symbol: 'd', ratio: 86400 },
      wk: { name: 'Week', symbol: 'wk', ratio: 604800 }
    }
  },
  digital: {
    name: 'Digital Data',
    base: 'b',
    units: {
      b: { name: 'Byte', symbol: 'B', ratio: 1 },
      kb: { name: 'Kilobyte', symbol: 'KB', ratio: 1024 },
      mb: { name: 'Megabyte', symbol: 'MB', ratio: 1048576 },
      gb: { name: 'Gigabyte', symbol: 'GB', ratio: 1073741824 },
      tb: { name: 'Terabyte', symbol: 'TB', ratio: 1099511627776 }
    }
  },
  energy: {
    name: 'Energy',
    base: 'j',
    units: {
      j: { name: 'Joule', symbol: 'J', ratio: 1 },
      kj: { name: 'Kilojoule', symbol: 'kJ', ratio: 1000 },
      cal: { name: 'Calorie', symbol: 'cal', ratio: 4.184 },
      kcal: { name: 'Kilocalorie', symbol: 'kcal', ratio: 4184 },
      kwh: { name: 'Kilowatt-hour', symbol: 'kWh', ratio: 3600000 }
    }
  },
  pressure: {
    name: 'Pressure',
    base: 'pa',
    units: {
      pa: { name: 'Pascal', symbol: 'Pa', ratio: 1 },
      bar: { name: 'Bar', symbol: 'bar', ratio: 100000 },
      psi: { name: 'PSI', symbol: 'psi', ratio: 6894.75729 },
      atm: { name: 'Atmosphere', symbol: 'atm', ratio: 101325 }
    }
  }
};

let currentCategory = 'length';
let historyLog = [];

const categoryNav = document.getElementById('categoryNav');
const fromValueInput = document.getElementById('fromValue');
const toValueInput = document.getElementById('toValue');
const fromUnitSelect = document.getElementById('fromUnit');
const toUnitSelect = document.getElementById('toUnit');
const swapBtn = document.getElementById('swapBtn');
const formulaText = document.getElementById('formulaText');
const matrixBody = document.getElementById('matrixBody');
const historyList = document.getElementById('historyList');
const clearHistoryBtn = document.getElementById('clearHistoryBtn');

function convertValue(val, fromKey, toKey, catKey) {
  const category = UNIT_DATA[catKey];
  if (!category || val === '' || isNaN(val)) return { result: '', formula: 'Invalid input' };

  let numVal = parseFloat(val);

  if (category.custom && catKey === 'temperature') {
    let kelvin;
    if (fromKey === 'C') kelvin = numVal + 273.15;
    else if (fromKey === 'F') kelvin = (numVal - 32) * (5 / 9) + 273.15;
    else kelvin = numVal;

    let res;
    if (toKey === 'C') res = kelvin - 273.15;
    else if (toKey === 'F') res = (kelvin - 273.15) * (9 / 5) + 32;
    else res = kelvin;

    return {
      result: Number(res.toFixed(6)),
      formula: `${fromKey} ➔ ${toKey} formula transformation`
    };
  }

  const fromUnit = category.units[fromKey];
  const toUnit = category.units[toKey];

  if (!fromUnit || !toUnit) return { result: '', formula: 'Error selecting units' };

  const baseValue = numVal * fromUnit.ratio;
  const finalResult = baseValue / toUnit.ratio;

  const formula = `1 ${fromUnit.symbol} = ${(fromUnit.ratio / toUnit.ratio).toPrecision(5)} ${toUnit.symbol}`;
  return {
    result: Number(finalResult.toFixed(6)),
    formula: formula
  };
}

function initCategoryNav() {
  categoryNav.innerHTML = '';
  Object.keys(UNIT_DATA).forEach(key => {
    const btn = document.createElement('button');
    btn.className = `cat-btn ${key === currentCategory ? 'active' : ''}`;
    btn.textContent = UNIT_DATA[key].name;
    btn.addEventListener('click', () => {
      currentCategory = key;
      document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      setupUnitDropdowns();
      calculate();
    });
    categoryNav.appendChild(btn);
  });
}

function setupUnitDropdowns() {
  const units = UNIT_DATA[currentCategory].units;
  fromUnitSelect.innerHTML = '';
  toUnitSelect.innerHTML = '';

  const keys = Object.keys(units);
  keys.forEach(key => {
    const opt1 = document.createElement('option');
    opt1.value = key;
    opt1.textContent = `${units[key].name} (${units[key].symbol})`;
    fromUnitSelect.appendChild(opt1);

    const opt2 = document.createElement('option');
    opt2.value = key;
    opt2.textContent = `${units[key].name} (${units[key].symbol})`;
    toUnitSelect.appendChild(opt2);
  });

  if (keys.length > 1) {
    toUnitSelect.selectedIndex = 1;
  }
}

function calculate() {
  const val = fromValueInput.value;
  const fromKey = fromUnitSelect.value;
  const toKey = toUnitSelect.value;

  if (!fromKey || !toKey) return;

  const { result, formula } = convertValue(val, fromKey, toKey, currentCategory);
  toValueInput.value = result;
  formulaText.textContent = formula;

  updateMatrix(val, fromKey);

  if (val !== '' && !isNaN(val)) {
    addHistoryItem(val, fromKey, result, toKey);
  }
}

function updateMatrix(val, baseKey) {
  matrixBody.innerHTML = '';
  const numVal = parseFloat(val) || 1;
  const units = UNIT_DATA[currentCategory].units;

  Object.keys(units).forEach(key => {
    const row = document.createElement('tr');
    const { result } = convertValue(numVal, baseKey, key, currentCategory);

    row.innerHTML = `
      <td>${units[key].name}</td>
      <td><strong>${units[key].symbol}</strong></td>
      <td>${result}</td>
    `;
    matrixBody.appendChild(row);
  });
}

function addHistoryItem(fVal, fKey, tVal, tKey) {
  const catUnits = UNIT_DATA[currentCategory].units;
  const itemStr = `${fVal} ${catUnits[fKey].symbol} = ${tVal} ${catUnits[tKey].symbol}`;

  if (historyLog.length > 0 && historyLog[0] === itemStr) return;

  historyLog.unshift(itemStr);
  if (historyLog.length > 5) historyLog.pop();

  renderHistory();
}

function renderHistory() {
  historyList.innerHTML = '';
  if (historyLog.length === 0) {
    historyList.innerHTML = '<li class="history-empty">No calculations yet. Perform a conversion!</li>';
    return;
  }

  historyLog.forEach(entry => {
    const li = document.createElement('li');
    li.className = 'history-item';
    li.innerHTML = `<span>${entry}</span>`;
    historyList.appendChild(li);
  });
}

fromValueInput.addEventListener('input', calculate);
fromUnitSelect.addEventListener('change', calculate);
toUnitSelect.addEventListener('change', calculate);

swapBtn.addEventListener('click', () => {
  const temp = fromUnitSelect.value;
  fromUnitSelect.value = toUnitSelect.value;
  toUnitSelect.value = temp;
  calculate();
});

clearHistoryBtn.addEventListener('click', () => {
  historyLog = [];
  renderHistory();
});

initCategoryNav();
setupUnitDropdowns();
calculate();
