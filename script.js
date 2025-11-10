document.addEventListener("DOMContentLoaded",()=>{
    const todosInput=document.getElementById("todosInput")
    const addBtn=document.getElementById("addBtn")
    const todosContainer=document.getElementById("todosContainer")

    let editIndex=null

    // retrieve todos from local storage
    function getTodosFromLocalStorage(){
        return JSON.parse(localStorage.getItem("todos")) || []
    }

    // sve todos to local storage
    function saveTodosFromLocalStorage(todos){
        return localStorage.setItem("todos", JSON.stringify(todos))
    }

    // store todos from local storage into variable
    let todos=getTodosFromLocalStorage()

    // render todos into the DOM
    function renderTodos(){

        const todosHtml=todos.length > 0 ? (
            todos.map((todo,i)=>{
                const {text,completed}=todo
                return `
                 <div class="page-transition flex justify-between items-center mt-4">
                 <div class="flex items-center gap-1">
                 <input class="cursor-pointer todo-checkbox" type="checkbox" name="" id="checkbox" data-index="${i}" ${completed ? "checked":""}>
                 <span class="text-sm ${completed ? "line-through text-gray-500 italic":""}">${text}</span>
                 </div>
                 <div>
                 <button class="updateBtn bg-gray-700 px-2 text-white/80 rounded-lg hover:bg-gray-900 transition-all duration-300">update</button>
                 <button class="deleteBtn bg-red-700 px-2 text-white/80 rounded-lg hover:bg-red-900 transition-all duration-300">delete</button>
                 </div>
                 </div>
                `
            }).join("")
        ): `<span class="text-gray-400 text-center mt-4 text-sm">there's no todos available</span>`;

        todosContainer.innerHTML=todosHtml

        updateTodos()
        deleteTodos()
    }
    // update completed todos based on checkbox
    todosContainer.addEventListener("change",(e)=>{
        const targetEl=e.target
        if(targetEl.classList.contains("todo-checkbox")){
            const index=targetEl.dataset.index
            todos[index].completed=targetEl.checked
            saveTodosFromLocalStorage(todos)
            renderTodos()
        }
    })

    // add new todos into the DOM/local storage
    function addNewTodo(){
        const inputValue=todosInput.value.trim()

        if(inputValue==="") return;

        if(editIndex !==null){
            todos[editIndex].text=todosInput.value
            editIndex=null
            addBtn.textContent="Add"
        }else{
            todos.push({text:inputValue,completed:false})
        }

        saveTodosFromLocalStorage(todos)
        renderTodos()
        todosInput.value=""
    }

    // update the selected todo
    function updateTodos(){
        const updateBtns=document.querySelectorAll(".updateBtn")

        updateBtns.forEach((updateBtn,i)=>{
            updateBtn.addEventListener("click",()=>{
                todosInput.value=todos[i].text
                addBtn.textContent="Update"
                editIndex=i
            })
        })
    }

    // delete the selected todo
    function deleteTodos(){
        const deleteBtns=document.querySelectorAll(".deleteBtn")

        deleteBtns.forEach((deleteBtn,i)=>{
            deleteBtn.addEventListener("click",()=>{
                todos=todos.filter((_,index)=> index !== i)
                saveTodosFromLocalStorage(todos)
                renderTodos()
            })
        })
    }
    addBtn.addEventListener("click", addNewTodo)
    renderTodos()
})