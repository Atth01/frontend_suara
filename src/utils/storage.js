// === USERS ===
export const getUsers = () => JSON.parse(localStorage.getItem('users') || '[]');

// === TASKS (sudah kamu pakai) ===
export const getTasks = () => JSON.parse(localStorage.getItem('tasks') || '[]');
export const saveTasks = (tasks) => {
  localStorage.setItem('tasks', JSON.stringify(tasks));
  window.dispatchEvent(new Event('tasks'));
};
export const createTask = ({ title, instruction, assignedTo = 'ALL', due = null }) => {
  const tasks = getTasks();
  const users = getUsers();
  const recipients = assignedTo === 'ALL' ? users.map(u => u.username) : assignedTo;
  const id = crypto.randomUUID();
  const newTask = {
    id,
    title,
    instruction,
    due,
    assignedTo: recipients,
    status: Object.fromEntries(recipients.map(u => [u, 'new'])), // new | submitted
    createdAt: Date.now(),
  };
  saveTasks([newTask, ...tasks]);
  return newTask;
};
export const setTaskStatus = (taskId, username, status) => {
  const tasks = getTasks();
  const idx = tasks.findIndex(t => t.id === taskId);
  if (idx === -1) return;
  tasks[idx].status[username] = status;
  saveTasks(tasks);
};
export const tasksForUser = (username) =>
  getTasks().filter(t => t.assignedTo.includes(username));

// === MESSAGES ===
export const getMessages = () => JSON.parse(localStorage.getItem('messages') || '[]');
export const saveMessages = (msgs) => {
  localStorage.setItem('messages', JSON.stringify(msgs));
  window.dispatchEvent(new Event('messages'));
};
export const sendMessage = ({ to, text, from = 'pelatih', id = null }) => {
  const msgs = getMessages();
  if (id) {
    const i = msgs.findIndex(m => m.id === id);
    if (i !== -1) {
      msgs[i].text = text;
      saveMessages(msgs);
      return msgs[i];
    }
  }
  const m = { id: crypto.randomUUID(), to, from, text, createdAt: Date.now() };
  saveMessages([m, ...msgs]);
  return m;
};
export const messagesForUser = (username) =>
  getMessages().filter(m => m.to === username);

// === RECORDINGS ===
export const getRecordings = () => JSON.parse(localStorage.getItem('recordings') || '[]');
export const saveRecordings = (recs) => {
  localStorage.setItem('recordings', JSON.stringify(recs));
  window.dispatchEvent(new Event('recordings'));
};
export const addRecording = ({ username, fileName, mime, dataUrl, taskId = null }) => {
  const recs = getRecordings();
  const r = { id: crypto.randomUUID(), username, fileName, mime, dataUrl, taskId, createdAt: Date.now() };
  saveRecordings([r, ...recs]);
  return r;
};
export const recordingsForUser = (username) =>
  getRecordings().filter(r => r.username === username);
