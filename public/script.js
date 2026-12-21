const API = "https://taskmanager-production-862e.up.railway.app/api";

let token = localStorage.getItem("token");

if (token) {
    showDashboard();
}

// ================= REGISTER =================

async function register() {
    const name = document.getElementById("regName").value.trim();
    const email = document.getElementById("regEmail").value.trim();
    const password = document.getElementById("regPassword").value.trim();

    if (!name || !email || !password) {
        alert("Please fill all registration fields");
        return;
    }

    try {
        const response = await fetch(`${API}/auth/register`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name,
                email,
                password
            })
        });

        const data = await response.json();

        if (response.ok) {
            alert("Registration Successful! Please Login.");
        } else {
            alert(data.message || "Registration Failed");
        }

    } catch (error) {
        console.error(error);
        alert("Server Error");
    }
}

// ================= LOGIN =================

async function login() {
    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value.trim();

    if (!email || !password) {
        alert("Please enter email and password");
        return;
    }

    try {
        const response = await fetch(`${API}/auth/login`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email,
                password
            })
        });

        const data = await response.json();

        if (data.token) {
            localStorage.setItem("token", data.token);
            token = data.token;

            alert("Login Successful");

            showDashboard();
        } else {
            alert(data.message || "Login Failed");
        }

    } catch (error) {
        console.error(error);
        alert("Server Error");
    }
}

// ================= LOGOUT =================

function logout() {
    localStorage.removeItem("token");
    location.reload();
}

// ================= DASHBOARD =================

function showDashboard() {
    document.getElementById("authSection").style.display = "none";
    document.getElementById("dashboard").style.display = "block";

    loadTasks();
}

// ================= ADD TASK =================

async function addTask() {
    const title = document.getElementById("title").value.trim();
    const description = document.getElementById("description").value.trim();
    const priority = document.getElementById("priority").value;
    const status = document.getElementById("status").value;
    const dueDate = document.getElementById("dueDate").value;

    if (!title) {
        alert("Task Title is required");
        return;
    }

    try {
        const response = await fetch(`${API}/tasks`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: token
            },
            body: JSON.stringify({
                title,
                description,
                priority,
                status,
                dueDate
            })
        });

        if (response.ok) {
            document.getElementById("title").value = "";
            document.getElementById("description").value = "";
            document.getElementById("dueDate").value = "";

            loadTasks();
        } else {
            alert("Failed to add task");
        }

    } catch (error) {
        console.error(error);
        alert("Server Error");
    }
}

// ================= LOAD TASKS =================

async function loadTasks() {
    try {
        const response = await fetch(`${API}/tasks`, {
            headers: {
                Authorization: token
            }
        });

        const tasks = await response.json();

        const list = document.getElementById("taskList");
        list.innerHTML = "";

        let completed = 0;

        tasks.forEach(task => {

            if (task.status === "Completed") {
                completed++;
            }

            let priorityClass = "";

            if (task.priority === "Low")
                priorityClass = "priority-low";

            if (task.priority === "Medium")
                priorityClass = "priority-medium";

            if (task.priority === "High")
                priorityClass = "priority-high";

            let statusClass = "pending";

            if (task.status === "In Progress")
                statusClass = "progress";

            if (task.status === "Completed")
                statusClass = "completed";

            const div = document.createElement("div");

            div.className = "task";

            div.innerHTML = `
                <h3>${task.title}</h3>

                <p>${task.description || ""}</p>

                <p>
                    Priority:
                    <span class="${priorityClass}">
                        ${task.priority}
                    </span>
                </p>

                <p>
                    Due:
                    ${
                        task.dueDate
                        ? new Date(task.dueDate).toLocaleDateString()
                        : "No Date"
                    }
                </p>

                <p>
                    <span class="status ${statusClass}">
                        ${task.status}
                    </span>
                </p>

                <button onclick="completeTask('${task._id}')">
                    Complete
                </button>

                <button onclick="deleteTask('${task._id}')">
                    Delete
                </button>
            `;

            list.appendChild(div);
        });

        document.getElementById("totalTasks").innerText = tasks.length;
        document.getElementById("completedTasks").innerText = completed;
        document.getElementById("pendingTasks").innerText =
            tasks.length - completed;

    } catch (error) {
        console.error(error);
        alert("Failed to load tasks");
    }
}

// ================= DELETE TASK =================

async function deleteTask(id) {
    try {
        await fetch(`${API}/tasks/${id}`, {
            method: "DELETE",
            headers: {
                Authorization: token
            }
        });

        loadTasks();

    } catch (error) {
        console.error(error);
        alert("Delete Failed");
    }
}

// ================= COMPLETE TASK =================

async function completeTask(id) {
    try {
        await fetch(`${API}/tasks/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                Authorization: token
            },
            body: JSON.stringify({
                status: "Completed"
            })
        });

        loadTasks();

    } catch (error) {
        console.error(error);
        alert("Update Failed");
    }
}