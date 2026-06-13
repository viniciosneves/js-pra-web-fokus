const form = document.querySelector('.task-form')
const formLabel = document.querySelector('.task-form__label')
const todoTextarea = document.querySelector('#task-input')
const todosList = document.querySelector('.task-list')

// encontrar botão de limpar concluidas
// encontrar botão de limpar todas
// encontrar menu
const buttonClearCompleted = document.querySelector('#btn-clear-completed')
const buttonClearAll = document.querySelector('#btn-clear-all')
const menu = document.querySelector('.task-menu')

const buttonAddTask = document.querySelector('.add-task-button')
const buttonCancelAddTask = document.querySelector('#btn-cancel')

let editingTodo = null

function toggleForm() {
    form.hidden = !form.hidden
    buttonAddTask.hidden = !buttonAddTask.hidden

}

function resetFormState() {
    form.reset()
    formLabel.textContent = 'Adicionando tarefa'
    editingTodo = null
}

buttonAddTask.addEventListener('click', toggleForm)
buttonCancelAddTask.addEventListener('click', () => {
    toggleForm()
    resetFormState()
    form.reset()
})


let todos = [
    {
        id: 1,
        description: 'Estudar JS pra web',
        completed: true
    },
    {
        id: 2,
        description: 'Estudar LLMs',
        completed: false
    },
    {
        id: 3,
        description: 'Estudar Cursor',
        completed: false
    },
]
// add event listener do limpar concluidas
// fechar o menu
buttonClearCompleted.addEventListener('click', () => {
    menu.open = false
    todos = todos.filter(t => !t.completed)
    renderAll()
})

// add event listener do limpar todas
// fechar o menu
buttonClearAll.addEventListener('click', () => {
    menu.open = false
    todos = []
    todosList.innerHTML = ''
})

form.addEventListener('submit', (event) => {

    event.preventDefault()

    const formData = new FormData(form)

    if (editingTodo) {
        editingTodo.description = formData.get('task')
    } else {
        const todo = {
            id: Date.now(),
            description: formData.get('task'),
            completed: false
        }
        todos.push(todo);
    
    }

    renderAll()
    toggleForm()
    resetFormState()
})

function renderTodoListItem(todo) {

    const listItem = document.createElement('li')

    listItem.classList.add('task-list__item')

    if (todo.completed) {
        listItem.classList.add('task-list__item--complete')
    }

    const statusButton = document.createElement('button')
    statusButton.type = 'button'

    statusButton.classList.add('task-list__status')

    statusButton.setAttribute('aria-pressed', todo.completed)

    statusButton.addEventListener('click', () => {
        todo.completed = !todo.completed
        renderAll()
    })

    if (todo.completed) {
        statusButton.setAttribute('aria-label', 'Marcar tarefa como concluída')
    } else {
        statusButton.setAttribute('aria-label', 'Marcar tarefa como pendente')
    }

    const statusIcon = document.createElement('img')
    statusIcon.src = todo.completed ? '/icons/check_circle.svg' : '/icons/check_circle_pending.svg'

    const paragraph = document.createElement('p')
    paragraph.classList.add('task-list__description')
    paragraph.textContent = todo.description;

    // TODO: criar o botão de edit
    const editButton = document.createElement('button')
    editButton.type = 'button'
    editButton.classList.add('task-list__edit')
    editButton.setAttribute('aria-label', 'Editar tarefa')

    editButton.addEventListener('click', () => {
        if (form.hidden) {
            toggleForm()
        }
        formLabel.textContent = 'Editando tarefa'
        todoTextarea.value = todo.description
        editingTodo = todo
    })

    const editIcon = document.createElement('span')
    editIcon.classList.add('icon', 'icon--edit', 'icon--lg')
    editIcon.setAttribute('aria-hidden', 'true')
    editButton.appendChild(editIcon)

    statusButton.appendChild(statusIcon)
    listItem.appendChild(statusButton)
    listItem.appendChild(paragraph)
    listItem.appendChild(editButton)

    // TODO: append do botão de edit

    return listItem;

    // return `
    //       <li class="task-list__item">
    //         <button type="button" class="task-list__status" aria-pressed="false"
    //           aria-label="Marcar tarefa como concluída">
    //           <svg width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    //             <circle cx="12" cy="12" r="12" />
    //             <path d="M9 16.1719L19.5938 5.57812L21 6.98438L9 18.9844L3.42188 13.4062L4.82812 12L9 16.1719Z" />
    //           </svg>
    //         </button>
    //         <p class="task-list__description">${todo.description}</p>
    //         <button type="button" class="task-list__edit" aria-label="Editar tarefa">
    //           <span class="icon icon--edit icon--lg" aria-hidden="true"></span>
    //         </button>
    //       </li>
    // `
}

function renderAll() {
    todosList.innerHTML = ''
    todos.forEach(todo => {
        const element = renderTodoListItem(todo)
        todosList.appendChild(element);
    })
}

renderAll()