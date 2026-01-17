// Initialize Quill
const quill = new Quill('#editor', {
  modules: { toolbar: '#toolbar' },
  placeholder: 'Start writing something beautiful...',
  theme: 'snow'
});

// Elements
const newBtn = document.getElementById('newBtn');
const saveHtmlBtn = document.getElementById('saveHtmlBtn');
const saveTxtBtn = document.getElementById('saveTxtBtn');
const fileInput = document.getElementById('fileInput');
const wordCount = document.getElementById('wordCount');
const themeToggle = document.getElementById('themeToggle');
const accentPicker = document.getElementById('accentPicker');

// New
newBtn.addEventListener('click', () => {
  if (confirm('Clear document and start a new one?')) {
    quill.setText('');
  }
});

// Save as HTML
function saveAs(filename, content, mime){
  const blob = new Blob([content], {type: mime});
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
  URL.revokeObjectURL(a.href);
}

saveHtmlBtn.addEventListener('click', () => {
  const html = quill.root.innerHTML;
  const fname = `aurora-${Date.now()}.html`;
  saveAs(fname, html, 'text/html');
});

saveTxtBtn.addEventListener('click', () => {
  const text = quill.getText();
  const fname = `aurora-${Date.now()}.txt`;
  saveAs(fname, text, 'text/plain');
});

// Open file
fileInput.addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (ev) => {
    const data = ev.target.result;
    if (file.name.endsWith('.txt')) {
      quill.setText(data);
    } else {
      // assume html
      quill.root.innerHTML = data;
    }
    updateCount();
  };
  reader.readAsText(file);
  fileInput.value = null;
});

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
  const isMac = navigator.platform.toUpperCase().indexOf('MAC')>=0;
  if ((isMac && e.metaKey) || (!isMac && e.ctrlKey)){
    if (e.key.toLowerCase() === 's'){
      e.preventDefault(); saveHtmlBtn.click();
    }
    if (e.key.toLowerCase() === 'n'){
      e.preventDefault(); newBtn.click();
    }
    if (e.key.toLowerCase() === 'o'){
      e.preventDefault(); document.getElementById('fileInput').click();
    }
  }
});

// Word & char count
function updateCount(){
  const text = quill.getText().trim();
  const words = text.length ? text.split(/\s+/).length : 0;
  const chars = text.replace(/\s/g,'').length;
  wordCount.textContent = `${words} words • ${chars} chars`;
}
quill.on('text-change', updateCount);
updateCount();

// Theme toggle
themeToggle.addEventListener('change', (e)=>{
  if (e.target.checked) document.body.classList.add('dark');
  else document.body.classList.remove('dark');
});

// Accent color
accentPicker.addEventListener('input', (e)=>{
  const color = e.target.value;
  document.documentElement.style.setProperty('--accent', color);
});

// Small usability: focus editor on load
window.addEventListener('load', ()=>{
  quill.focus();
});