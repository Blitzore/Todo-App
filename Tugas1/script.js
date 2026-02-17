/* =========================================
   1. SELECTOR & STATE (BAHAN BAKU)
   ========================================= */
// Ambil elemen dari HTML
const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");
const tombol = document.getElementById("tombol-tambah");
const filterOption = document.getElementById("filter-todo");

// State Awal (Otak)
let todos = [];
let editId = null;


/* =========================================
   2. CORE FUNCTIONS (LOGIKA UTAMA - CRUD)
   ========================================= */
function tambahTugas() {
    if (inputBox.value === "") {
        alert("Anda Belum Menulis Tugasnya! 😅");
        return;
    }

    if (editId !== null) {
        const todoEdit = todos.find(function(t) {
            return t.id == editId;
        });

        todoEdit.text = inputBox.value;

        editId = null;
        tombol.innerText = "Tambah";
        tombol.style.background = "#ff5945";
    } else {
        const tugasBaru = {
            id: Date.now(),
            text: inputBox.value,
            completed: false
        };
        todos.push(tugasBaru);
    }
    
    render();
    simpanData(); // Langsung simpan
    inputBox.value = "";
}

function hapusTugas(id) {
    todos = todos.filter(function(todo) {
        return todo.id != id;
    });
    simpanData();
    render();
}

function toggleStatus(id) {
    todos.forEach(function(todo) {
        if (todo.id == id) {
            todo.completed = !todo.completed;
        }
    });
    simpanData();
    render();
}

function editTugas(id) {
    const todoEdit = todos.find(function(t) {
        return t.id == id;
    });

    inputBox.value = todoEdit.text;

    editId = id;

    tombol.innerText = "Simpan";
    tombol.style.background = "#1dd1a1"

    // Fokuskan kursor ke input biar user langsung ngetik
    inputBox.focus();
}


/* =========================================
   3. STORAGE FUNCTIONS (MEMORI)
   ========================================= */
function simpanData() {
    localStorage.setItem("todos", JSON.stringify(todos));
}

function loadData() {
    const dataDisimpan = localStorage.getItem("todos");
    if (dataDisimpan) {
        todos = JSON.parse(dataDisimpan);
        render(); // Gambar ulang setelah data diambil
    }
}


/* =========================================
   4. RENDER FUNCTION (TAMPILAN)
   ========================================= */
function render() {
    listContainer.innerHTML = "";

    const filterValue = filterOption.value;

    todos.forEach(function(todo) {
        // --- LOGIKA FILTER ---
        let shouldRender = true;
        if (filterValue === "completed" && todo.completed === false) {
            shouldRender = false;
        } else if (filterValue === "uncompleted" && todo.completed === true) {
            shouldRender = false;
        }

        // --- MENGGAMBAR ELEMEN ---
        if (shouldRender) {
            let li = document.createElement("li");
            li.setAttribute("data-id", todo.id);

            // 1. Teks (Span)
            let textSpan = document.createElement("span");
            textSpan.innerHTML = todo.text;
            if (todo.completed === true) {
                textSpan.classList.add("checked");
            }
            textSpan.addEventListener("click", function() {
                toggleStatus(todo.id);
            });
            li.appendChild(textSpan);

            // 2. Wadah Tombol (Div)
            let buttonDiv = document.createElement("div");

            // Tombol Edit
            let editBtn = document.createElement("button");
            editBtn.innerHTML = '<i class="fas fa-edit"></i>';
            editBtn.classList.add("edit-btn");
            editBtn.onclick = function() {
                editTugas(todo.id);
            };
            buttonDiv.appendChild(editBtn);
            
            // Tombol Hapus
            let trashBtn = document.createElement("button");
            trashBtn.innerHTML = '<i class="fas fa-trash"></i>';
            trashBtn.classList.add("trash-btn");
            trashBtn.onclick = function() {
                hapusTugas(todo.id);
            };
            buttonDiv.appendChild(trashBtn);

            // Masukkan Wadah Tombol ke LI
            li.appendChild(buttonDiv);
            
            // Masukkan LI ke Layar
            listContainer.appendChild(li);
        }
    });
}


/* =========================================
   5. EVENT LISTENERS (KUPING)
   ========================================= */
// Tombol Tambah
tombol.addEventListener("click", tambahTugas);

// Enter di Input
inputBox.addEventListener("keypress", function(e) {
    if (e.key === "Enter") tambahTugas();
});

// Dropdown Filter
filterOption.addEventListener("change", render);


/* =========================================
   6. INITIALIZATION (START ENGINE)
   ========================================= */
// Jalankan aplikasi pertama kali
loadData();