const input = document.querySelector('#new-task');
const btnSave = document.querySelector('#saveBtn');
const btnDelete = document.querySelector('#clearBtn');
const tasksContainer = document.querySelector('#tasks');

let tasks = JSON.parse(localStorage.getItem('listTask')) || [];
renderTasks();

btnSave.addEventListener('click', () => {
  if (input.value.trim() !== '') {
    tasks.push(input.value.trim());
    localStorage.setItem('listTask', JSON.stringify(tasks));
    input.value = '';
    renderTasks();
  }
});

function renderTasks() {
  tasksContainer.innerHTML = '';

  tasks.forEach((task, index) => {
    const taskElement = document.createElement('div');
    taskElement.classList.add('taskItem');

    const span = document.createElement('span');
    span.textContent = task;

    const btn = document.createElement('button');
    btn.classList.add('delete-single');
    btn.textContent = 'X';

    // ✅ suppression de la tâche au clic
    btn.addEventListener('click', () => {
      deleteTask(index);
    });

    taskElement.appendChild(span);
    taskElement.appendChild(btn);
    tasksContainer.appendChild(taskElement);
  });
}

function deleteTask(index) {
  tasks.splice(index, 1);
  localStorage.setItem('listTask', JSON.stringify(tasks));
  renderTasks(); // ✅ mettre à jour l'affichage
}

btnDelete.addEventListener('click', () => {
  localStorage.removeItem('listTask'); // ✅ mieux que clear()
  tasks = [];
  renderTasks();
  alert('Toutes les tâches ont bien été supprimées');
});