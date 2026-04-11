const EXAMPLES = {
  hello: `// Hello, jsislove!
console.log("Hello, World!");
console.log("Welcome to jsislove — the JS playground where JS is love 💜");

const greet = (name) => \`Hey \${name}, happy coding!\`;
console.log(greet("developer"));`,

  array: `// Array Magic ✨
const nums = [3, 1, 4, 1, 5, 9, 2, 6, 5, 3, 5];

const unique = [...new Set(nums)];
console.log("Unique:", unique);

const evens = nums.filter(n => n % 2 === 0);
console.log("Evens:", evens);

const doubled = nums.map(n => n * 2);
console.log("Doubled:", doubled);

const sum = nums.reduce((acc, n) => acc + n, 0);
console.log("Sum:", sum);

const sorted = [...unique].sort((a, b) => a - b);
console.log("Sorted unique:", sorted);`,

  async: `// Async / Await 🔄
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

const fetchUser = async (id) => {
  await delay(100);
  return { id, name: \`User \${id}\`, role: "developer" };
};

const main = async () => {
  console.log("Fetching users...");
  
  const users = await Promise.all([1, 2, 3].map(fetchUser));
  users.forEach(u => console.log(\`  ✓ \${u.name} (\${u.role})\`));
  
  console.log("Done!");
};

main();`,

  class: `// ES6 Classes 🏗️
class Animal {
  #name;
  #sound;
  
  constructor(name, sound) {
    this.#name = name;
    this.#sound = sound;
  }
  
  speak() {
    return \`\${this.#name} says: \${this.#sound}!\`;
  }
  
  get name() { return this.#name; }
}

class Dog extends Animal {
  constructor(name) {
    super(name, "Woof");
    this.tricks = [];
  }
  
  learn(trick) {
    this.tricks.push(trick);
    return this;
  }
  
  showTricks() {
    console.log(\`\${this.name} knows: \${this.tricks.join(", ")}\`);
  }
}

const rex = new Dog("Rex");
rex.learn("sit").learn("roll over").learn("shake");

console.log(rex.speak());
rex.showTricks();`,

  closure: `// Closures 🔒
function makeCounter(start = 0, step = 1) {
  let count = start;
  return {
    increment: () => (count += step),
    decrement: () => (count -= step),
    reset: () => (count = start),
    value: () => count
  };
}

const counter = makeCounter(10, 5);
console.log("Start:", counter.value());
counter.increment();
counter.increment();
console.log("After 2 increments:", counter.value());
counter.decrement();
console.log("After decrement:", counter.value());
counter.reset();
console.log("After reset:", counter.value());

// Closure in loops
const fns = Array.from({ length: 5 }, (_, i) => {
  const captured = i;
  return () => \`fn[\${captured}] = \${captured * captured}\`;
});

fns.forEach(fn => console.log(fn()));`,

  promise: `// Promises 🤝
const roll = (sides) =>
  new Promise((resolve) => {
    setTimeout(() => resolve(Math.ceil(Math.random() * sides)), 50);
  });

const rollWithFate = (sides) =>
  new Promise((resolve, reject) => {
    const n = Math.ceil(Math.random() * sides);
    if (n === 1) reject(new Error("Critical fail!"));
    else resolve(n);
  });

Promise.all([roll(6), roll(20), roll(100)])
  .then(([d6, d20, d100]) => {
    console.log(\`d6: \${d6}, d20: \${d20}, d100: \${d100}\`);
    console.log("Total:", d6 + d20 + d100);
  });

rollWithFate(6)
  .then(n => console.log("Lucky roll:", n))
  .catch(e => console.error(e.message));`,

  regex: `// Regex 🔍
const text = "Contact us at hello@jsislove.dev or support@jsislove.dev for help!";

const emailRegex = /[\w.-]+@[\w.-]+\.\w+/g;
const emails = text.match(emailRegex);
console.log("Emails found:", emails);

const camelCase = "myVariableNameHere";
const snake = camelCase.replace(/([A-Z])/g, "_$1").toLowerCase();
console.log("camelCase to snake_case:", snake);

const date = "Today is 2025-12-25 and tomorrow is 2025-12-26";
const dateRegex = /(\d{4})-(\d{2})-(\d{2})/g;
let match;
while ((match = dateRegex.exec(date)) !== null) {
  console.log(\`Date: \${match[1]}/\${match[2]}/\${match[3]}\`);
}

const phone = "555-867-5309";
const cleaned = phone.replace(/[^\d]/g, "");
console.log("Cleaned phone:", cleaned);`,

  destructure: `// Destructuring 📦
const user = {
  name: "Alex",
  age: 28,
  address: { city: "Tokyo", country: "Japan" },
  skills: ["JS", "Python", "Rust"]
};

const { name, age, address: { city }, skills: [primary, ...rest] } = user;
console.log(\`\${name}, \${age}, from \${city}\`);
console.log("Primary skill:", primary);
console.log("Other skills:", rest);

// Swap variables
let a = "hello", b = "world";
[a, b] = [b, a];
console.log(a, b);

// Function parameter destructuring
const intro = ({ name, address: { city, country } }) =>
  \`\${name} is from \${city}, \${country}\`;

console.log(intro(user));

// Array destructuring with skip
const [,, third,, fifth = "N/A"] = [1, 2, 3, 4];
console.log("Third:", third, "Fifth:", fifth);`
};

const DEFAULT_CODE = `// Welcome to jsislove 💜
// Write your JavaScript here and press Run (Ctrl+Enter)

const message = "JS is love!";
console.log(message);

// Try some math
const numbers = [1, 2, 3, 4, 5];
const sum = numbers.reduce((a, b) => a + b, 0);
const avg = sum / numbers.length;

console.log("Sum:", sum);
console.log("Average:", avg);

// Or something fun
const emojis = ["🔥", "✨", "💜", "🚀", "⚡"];
emojis.forEach((e, i) => console.log(\`\${i + 1}. \${e}\`));
`;

// ── Init CodeMirror ──
const cm = CodeMirror.fromTextArea(document.getElementById('editor'), {
  mode: 'javascript',
  theme: 'dracula',
  lineNumbers: true,
  matchBrackets: true,
  autoCloseBrackets: true,
  styleActiveLine: true,
  indentUnit: 2,
  tabSize: 2,
  indentWithTabs: false,
  lineWrapping: true,
  extraKeys: {
    'Ctrl-Enter': runCode,
    'Cmd-Enter': runCode,
    'Ctrl-/': (cm) => cm.execCommand('toggleComment'),
    'Tab': (cm) => cm.execCommand('indentMore')
  }
});

cm.setValue(DEFAULT_CODE);
cm.on('change', updateCharCount);
updateCharCount();

// ── Make editor fill height ──
function resizeEditor() {
  const wrap = document.getElementById('editorWrap');
  cm.setSize('100%', wrap.clientHeight + 'px');
}
window.addEventListener('resize', resizeEditor);
setTimeout(resizeEditor, 100);

// ── Mobile tab switching ──
const isMobile = () => window.innerWidth <= 768;
let activeTab = 'editor';

function switchTab(tab) {
  activeTab = tab;
  const editorPanel = document.getElementById('editorPanel');
  const outputPanel = document.getElementById('outputPanel');
  const tabEditor   = document.getElementById('tabEditor');
  const tabOutput   = document.getElementById('tabOutput');

  if (tab === 'editor') {
    editorPanel.classList.remove('panel-hidden');
    outputPanel.classList.add('panel-hidden');
    tabEditor.classList.add('active');
    tabOutput.classList.remove('active');
    setTimeout(resizeEditor, 50);
  } else {
    outputPanel.classList.remove('panel-hidden');
    editorPanel.classList.add('panel-hidden');
    tabOutput.classList.add('active');
    tabEditor.classList.remove('active');
  }
}

document.getElementById('tabEditor').addEventListener('click', () => switchTab('editor'));
document.getElementById('tabOutput').addEventListener('click', () => switchTab('output'));

// Re-apply correct panel visibility on resize (desktop ↔ mobile transition)
window.addEventListener('resize', () => {
  const editorPanel = document.getElementById('editorPanel');
  const outputPanel = document.getElementById('outputPanel');
  if (!isMobile()) {
    // Restore both panels on desktop
    editorPanel.classList.remove('panel-hidden');
    outputPanel.classList.remove('panel-hidden');
  } else {
    // Re-apply tab state on mobile
    switchTab(activeTab);
  }
  resizeEditor();
});

// ── Examples dropdown ──
document.getElementById('examplesSelect').addEventListener('change', function() {
  if (this.value && EXAMPLES[this.value]) {
    cm.setValue(EXAMPLES[this.value]);
    cm.focus();
    this.value = '';
    clearOutput();
  }
});

// ── Buttons ──
document.getElementById('runBtn').addEventListener('click', () => {
  runCode();
  // On mobile, auto-switch to output after running
  if (isMobile()) switchTab('output');
});

document.getElementById('clearBtn').addEventListener('click', () => {
  clearOutput();
  setStatus('ready', 'Cleared');
  setTimeout(() => setStatus('ready', 'Ready'), 1500);
});

document.getElementById('shareBtn').addEventListener('click', () => {
  navigator.clipboard.writeText(cm.getValue()).then(() => showToast());
});

// ── Helpers ──
function updateCharCount() {
  const len = cm.getValue().length;
  document.getElementById('charCount').textContent = len + ' chars';
}

function clearOutput() {
  const body = document.getElementById('outputBody');
  body.innerHTML = `<div class="output-empty" id="emptyState">
    <div class="output-empty-icon">▶</div>
    <p>Run your code to see output here.<br>Use console.log() to print values.</p>
  </div>`;
  document.getElementById('logCount').textContent = '—';
}

function setStatus(type, text) {
  const dot = document.getElementById('statusDot');
  const label = document.getElementById('statusText');
  dot.className = 'status-dot ' + (type === 'running' ? 'running' : type === 'error' ? 'error' : '');
  label.textContent = text;
}

function flashBar() {
  const bar = document.getElementById('runFlash');
  bar.classList.add('active');
  setTimeout(() => bar.classList.remove('active'), 400);
}

function formatValue(val) {
  if (val === null) return 'null';
  if (val === undefined) return 'undefined';
  if (typeof val === 'string') return `"${val}"`;
  if (typeof val === 'function') return val.toString().slice(0, 60) + (val.toString().length > 60 ? '…' : '');
  if (typeof val === 'object') {
    try { return JSON.stringify(val, null, 2); }
    catch { return String(val); }
  }
  return String(val);
}

function appendLog(type, args) {
  const body = document.getElementById('outputBody');
  const empty = document.getElementById('emptyState');
  if (empty) empty.remove();

  const line = document.createElement('div');
  line.className = 'log-line ' + type;

  const badge = document.createElement('span');
  badge.className = 'log-badge badge-' + type;
  badge.textContent = type;
  line.appendChild(badge);

  const content = document.createElement('span');
  content.className = 'log-content';
  content.textContent = args.map(a => formatValue(a)).join(' ');
  line.appendChild(content);

  body.appendChild(line);
  body.scrollTop = body.scrollHeight;
}

function runCode() {
  const code = cm.getValue().trim();
  if (!code) return;

  clearOutput();
  setStatus('running', 'Running…');
  flashBar();

  const logs = [];
  const origLog = console.log;
  const origError = console.error;
  const origWarn = console.warn;
  const origInfo = console.info;

  console.log = (...args) => { logs.push({ type: 'log', args }); origLog(...args); };
  console.error = (...args) => { logs.push({ type: 'error', args }); origError(...args); };
  console.warn = (...args) => { logs.push({ type: 'warn', args }); origWarn(...args); };
  console.info = (...args) => { logs.push({ type: 'info', args }); origInfo(...args); };

  let returnVal;
  let hasError = false;

  try {
    returnVal = eval(code);
  } catch (e) {
    hasError = true;
    logs.push({ type: 'error', args: [e.toString()] });
  } finally {
    console.log = origLog;
    console.error = origError;
    console.warn = origWarn;
    console.info = origInfo;
  }

  // Defer rendering slightly so UI updates
  setTimeout(() => {
    logs.forEach(({ type, args }) => appendLog(type, args));

    if (!hasError && returnVal !== undefined) {
      appendLog('return', [returnVal]);
    }

    const count = logs.length + (!hasError && returnVal !== undefined ? 1 : 0);
    document.getElementById('logCount').textContent = count + ' line' + (count !== 1 ? 's' : '');

    if (count === 0) {
      const body = document.getElementById('outputBody');
      body.innerHTML = `<div class="output-empty" id="emptyState">
        <div class="output-empty-icon">○</div>
        <p>Code ran with no output.<br>Try adding console.log() calls.</p>
      </div>`;
      document.getElementById('logCount').textContent = '0 lines';
    }

    setStatus(hasError ? 'error' : 'ready', hasError ? 'Error' : 'Done');
  }, 10);
}

function showToast() {
  const t = document.getElementById('toast');
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2000);
}

// ── Resizable panels (mouse — desktop) ──
const resizer     = document.getElementById('resizer');
const editorPanel = document.getElementById('editorPanel');
const outputPanel = document.getElementById('outputPanel');
let isResizing = false;

resizer.addEventListener('mousedown', e => {
  isResizing = true;
  resizer.classList.add('dragging');
  document.body.style.cursor = 'col-resize';
  document.body.style.userSelect = 'none';
});

document.addEventListener('mousemove', e => {
  if (!isResizing) return;
  const workspace = document.querySelector('.workspace');
  const rect = workspace.getBoundingClientRect();
  const total = rect.width - 4;
  let editorWidth = e.clientX - rect.left;
  editorWidth = Math.max(200, Math.min(total - 200, editorWidth));
  const outputWidth = total - editorWidth;
  editorPanel.style.flex = 'none';
  editorPanel.style.width = editorWidth + 'px';
  outputPanel.style.width = outputWidth + 'px';
  resizeEditor();
});

document.addEventListener('mouseup', () => {
  isResizing = false;
  resizer.classList.remove('dragging');
  document.body.style.cursor = '';
  document.body.style.userSelect = '';
});
