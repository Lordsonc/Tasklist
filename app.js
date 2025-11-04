// Define UI vars
const form = document.querySelector('#task-form');
const taskInput = document.querySelector('#task'); 
const taskList = document.querySelector('.collection');  // this is the ul and li will be created underneath
const filter = document.querySelector('#filter');
const clearBtn = document.querySelector('.clear-tasks')

// load all event listeners
loadEventListeners();

// load all event loadEventListeners
function loadEventListeners() {
  // DOM load event
  document.addEventListener('DOMContentLoaded', getTasks);
 // Add task event
 form.addEventListener('submit', addTask);
 // remove task
 taskList.addEventListener('click', removeTask);
 // Clear task event
 clearBtn.addEventListener('click', clearTask)
  // filter task event
  filter.addEventListener('keyup', filterTasks)
}

// get tasks from Ls
function getTasks() {
  let tasks;
  if (localStorage.getItem('tasks') === null) {
      tasks = [];
    } else {
      tasks = JSON.parse(localStorage.getItem('tasks'));
    }

    tasks.forEach(function(task){
      // Create li element 
  const li = document.createElement('li');
  // add class
  li.className = 'collection-item';
  // create textnode and append to li
  li.appendChild(document.createTextNode(task));
  // create new link element
  const link = document.createElement('a');
  // add class
  link.className = 'delete-item secondary-content';
  // add icon
  link.innerHTML = '<i class= "fa fa-remove"></i>'
  //  append the link to li
  li.appendChild(link)
  // append the li to the ul
  taskList.appendChild(li)
    });
}

function addTask(e) {
  if (taskInput.value === '') {
    alert('Add a task')
  }

  // Create li element 
  const li = document.createElement('li');
  // add class
  li.className = 'collection-item';
  // create textnode and append to li
  li.appendChild(document.createTextNode(taskInput.value));
  // create new link element
  const link = document.createElement('a');
  // add class
  link.className = 'delete-item secondary-content';
  // add icon
  link.innerHTML = '<i class= "fa fa-remove"></i>'
  //  append the link to li
  li.appendChild(link)
  // append the li to the ul
  taskList.appendChild(li)

  // store in Ls
  storeTaskInLocalStorage(taskInput.value);


  // clear input
  taskInput.value = '';
  e.preventDefault();
}

  // store task
  function storeTaskInLocalStorage(task) {
    let tasks;
    if (localStorage.getItem('tasks') === null) {
      tasks = [];
    } else {
      tasks = JSON.parse(localStorage.getItem('tasks'));
    }
    tasks.push(task);

    localStorage.setItem('tasks', JSON.stringify(tasks));
  }


// Remove task
function removeTask(e) {  
if (e.target.parentElement.classList.contains('delete-item')) {
  if (confirm('Are You Sure?')) {
    e.target.parentElement.parentElement.remove();

    // remove from Ls
    removeTaskFromLocalStorage(e.target.parentElement.parentElement);
  }
}
}

// remove from Ls
function removeTaskFromLocalStorage(taskItem) {
  let tasks;
    if (localStorage.getItem('tasks') === null) {
      tasks = [];
    } else {
      tasks = JSON.parse(localStorage.getItem('tasks'));
    }

    tasks.forEach(function(task, index) {
      if (taskItem.textContent === task) {
        tasks.splice(index, 1);
      }
    });
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// clear task
function clearTask() {
  taskList.innerHTML = '';

  //clear from ls
  clearTasksFromLocalStorage();
}

// clear from Ls
function clearTasksFromLocalStorage() {
  localStorage.clear();
}

// filter task
function filterTasks(e) {
 const text = e.target.value.toLowerCase();

 document.querySelectorAll('.collection-item').forEach(function(task){
  const item = task.firstChild.textContent;
  if(item.toLowerCase().indexOf(text) != -1) {
    task.style.display = 'block'
  } else {
    task.style.display = 'none'
  }
 });
}