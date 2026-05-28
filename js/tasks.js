/* ══════════════════════════════
   TASK LOGIC
══════════════════════════════ */
const STORAGE_KEY = 'dayplanner_tasks';
let tasks = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
let currentFilter = 'all';

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function addTask() {
  const input = document.getElementById('task-input');
  const text = input.value.trim();
  if (!text) { input.focus(); return; }
  tasks.push({ id: Date.now(), text, completed: false });
  saveTasks();
  input.value = '';
  renderTasks();
}

function setFilter(filter, btn) {
  currentFilter = filter;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderTasks();
}

function renderTasks() {
  const list = document.getElementById('task-list');
  const filtered = tasks.filter(t =>
    currentFilter === 'all' ? true :
    currentFilter === 'active' ? !t.completed : t.completed
  );

  list.innerHTML = '';
  filtered.forEach(task => {
    const li = document.createElement('li');
    li.className = 'task-item' + (task.completed ? ' completed' : '');
    li.dataset.id = task.id;
    li.innerHTML = `
      <input type="checkbox" class="task-check" ${task.completed ? 'checked' : ''} onchange="toggleTask(${task.id})" />
      <span class="task-text" ondblclick="startEdit(${task.id}, this)">${escHtml(task.text)}</span>
      <div class="task-actions">
        <button class="icon-btn" onclick="startEditById(${task.id})" title="Edit">✏️</button>
        <button class="icon-btn" onclick="deleteTask(${task.id})" title="Delete">🗑️</button>
      </div>`;
    list.appendChild(li);
  });

  const active = tasks.filter(t => !t.completed).length;
  const hasCompleted = tasks.some(t => t.completed);
  document.getElementById('task-counter').textContent = `${active} task${active !== 1 ? 's' : ''} remaining`;
  document.getElementById('clear-btn').classList.toggle('hidden', !hasCompleted);
  document.getElementById('empty-state').classList.toggle('visible', filtered.length === 0);
}

function toggleTask(id) {
  const t = tasks.find(t => t.id === id);
  if (t) { t.completed = !t.completed; saveTasks(); renderTasks(); }
}

function deleteTask(id) {
  const li = document.querySelector(`[data-id="${id}"]`);
  if (!li) return;
  li.classList.add('removing');
  li.addEventListener('transitionend', () => {
    tasks = tasks.filter(t => t.id !== id);
    saveTasks();
    renderTasks();
  }, { once: true });
}

function startEditById(id) {
  const li = document.querySelector(`[data-id="${id}"]`);
  if (li) startEdit(id, li.querySelector('.task-text'));
}

function startEdit(id, span) {
  const task = tasks.find(t => t.id === id);
  if (!task) return;
  const li = span.closest('.task-item');
  const input = document.createElement('input');
  input.className = 'task-edit-input';
  input.value = task.text;
  li.replaceChild(input, span);
  input.focus();

  li.querySelector('.task-actions').innerHTML = `
    <button class="icon-btn" onclick="saveEdit(${id})" title="Save">✔️</button>
    <button class="icon-btn" onclick="renderTasks()" title="Cancel">✖️</button>`;

  input.addEventListener('keydown', e => {
    if (e.key === 'Enter') saveEdit(id);
    if (e.key === 'Escape') renderTasks();
  });
}

function saveEdit(id) {
  const li = document.querySelector(`[data-id="${id}"]`);
  const input = li && li.querySelector('.task-edit-input');
  if (!input) return;
  const text = input.value.trim();
  if (!text) return;
  const task = tasks.find(t => t.id === id);
  if (task) { task.text = text; saveTasks(); renderTasks(); }
}

function clearCompleted() {
  tasks = tasks.filter(t => !t.completed);
  saveTasks();
  renderTasks();
}

function escHtml(str) {
  return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

// Init
document.getElementById('task-input').addEventListener('keydown', e => {
  if (e.key === 'Enter') addTask();
});
renderTasks();
