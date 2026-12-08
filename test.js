// Systematic Unit Testing Suite
function runUnitTests() {
  console.log("=== OmniConvert Test Suite ===");
  const testCases = [
    { cat: 'length', from: 'm', to: 'km', val: 1000, expected: 1, desc: 'Meter to Kilometer' },
    { cat: 'temperature', from: 'C', to: 'F', val: 0, expected: 32, desc: 'Celsius to Fahrenheit Freezing Point' },
    { cat: 'mass', from: 'kg', to: 'g', val: 2.5, expected: 2500, desc: 'Kilogram to Gram' },
    { cat: 'digital', from: 'gb', to: 'mb', val: 1, expected: 1024, desc: 'Gigabyte to Megabyte Binary Conversion' }
  ];

  let passed = 0;
  testCases.forEach((t, i) => {
    const res = convertValue(t.val, t.from, t.to, t.cat);
    const success = Math.abs(res.result - t.expected) < 0.0001;
    if (success) passed++;
    console.log(`Test Case ${i + 1} (${t.desc}): ${t.val} ${t.from} -> ${res.result} ${t.to} [Expected: ${t.expected}] - ${success ? 'PASS' : 'FAIL'}`);
  });

  console.log(`Summary: ${passed}/${testCases.length} unit test cases passed successfully.`);
}

runUnitTests();
