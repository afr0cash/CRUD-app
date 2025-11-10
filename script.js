// CRUD App - Task Manager
// Day 37 of 100 Days of Code

class TaskManager {
    constructor() {
        this.tasks = this.loadTasks();
        this.editingId = null;
        this.init();
    }

    init() {
        this.renderTasks();
        this.setupEventListeners();
    }

    // Load tasks from localStorage
    loadTasks() {
        const stored = localStorage.getItem('tasks');
        if (stored) {
            const tasks = JSON.parse(stored);
            // If tasks exist and array is not empty, return them
            if (Array.isArray(tasks) && tasks.length > 0) {
                return tasks;
            }
        }
        
        // Return demo tasks if no tasks exist or array is empty
        return this.getDemoTasks();
    }

    // Get demo tasks
    getDemoTasks() {
        const now = new Date();
        const demoTasks = [
            {
                id: '1',
                title: 'Complete project proposal',
                description: 'Finish writing the project proposal document and submit it to the team lead by end of week.',
                priority: 'high',
                createdAt: new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000).toISOString()
            },
            {
                id: '2',
                title: 'Review code changes',
                description: 'Go through the pull requests and provide feedback on the recent code changes.',
                priority: 'medium',
                createdAt: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000).toISOString()
            },
            {
                id: '3',
                title: 'Update documentation',
                description: 'Update the API documentation with the latest endpoint changes and examples.',
                priority: 'medium',
                createdAt: new Date(now.getTime() - 5 * 60 * 60 * 1000).toISOString()
            },
            {
                id: '4',
                title: 'Team meeting preparation',
                description: 'Prepare agenda and talking points for the weekly team standup meeting.',
                priority: 'low',
                createdAt: new Date(now.getTime() - 3 * 60 * 60 * 1000).toISOString()
            },
            {
                id: '5',
                title: 'Fix bug in login system',
                description: 'Investigate and fix the authentication bug that users reported yesterday.',
                priority: 'high',
                createdAt: new Date(now.getTime() - 30 * 60 * 1000).toISOString()
            },
            {
                id: '6',
                title: 'Learn new framework',
                description: 'Spend some time learning the basics of the new framework we might adopt.',
                priority: 'low',
                createdAt: new Date(now.getTime() - 1 * 60 * 60 * 1000).toISOString()
            }
        ];
        
        // Save demo tasks to localStorage
        localStorage.setItem('tasks', JSON.stringify(demoTasks));
        return demoTasks;
    }

    // Save tasks to localStorage
    saveTasks() {
        localStorage.setItem('tasks', JSON.stringify(this.tasks));
    }

    // Setup event listeners
    setupEventListeners() {
        const form = document.getElementById('taskForm');
        const cancelBtn = document.getElementById('cancelBtn');
        const searchInput = document.getElementById('searchInput');

        form.addEventListener('submit', (e) => this.handleSubmit(e));
        cancelBtn.addEventListener('click', () => this.cancelEdit());
        searchInput.addEventListener('input', (e) => this.handleSearch(e.target.value));
    }

    // Handle form submission
    handleSubmit(e) {
        e.preventDefault();
        
        const formData = new FormData(e.target);
        const title = formData.get('title').trim();
        const description = formData.get('description').trim();
        const priority = formData.get('priority');

        if (this.editingId !== null) {
            // Update existing task
            this.updateTask(this.editingId, { title, description, priority });
        } else {
            // Create new task
            this.createTask({ title, description, priority });
        }

        e.target.reset();
        this.cancelEdit();
    }

    // CREATE - Add new task
    createTask(taskData) {
        const newTask = {
            id: Date.now().toString(),
            title: taskData.title,
            description: taskData.description,
            priority: taskData.priority,
            createdAt: new Date().toISOString()
        };

        this.tasks.unshift(newTask);
        this.saveTasks();
        this.renderTasks();
        this.showNotification('Task created successfully!', 'success');
    }

    // READ - Render all tasks
    renderTasks(filteredTasks = null) {
        const tasksList = document.getElementById('tasksList');
        const taskCount = document.getElementById('taskCount');
        const tasksToRender = filteredTasks || this.tasks;

        taskCount.textContent = `(${this.tasks.length})`;

        if (tasksToRender.length === 0) {
            tasksList.innerHTML = `
                <div class="empty-state">
                    <i class="fas fa-clipboard-list"></i>
                    <p>${filteredTasks ? 'No tasks found matching your search.' : 'No tasks yet. Add your first task above!'}</p>
                </div>
            `;
            return;
        }

        tasksList.innerHTML = tasksToRender.map(task => this.createTaskHTML(task)).join('');
        
        // Add event listeners to action buttons
        tasksToRender.forEach(task => {
            const editBtn = document.getElementById(`edit-${task.id}`);
            const deleteBtn = document.getElementById(`delete-${task.id}`);
            
            if (editBtn) {
                editBtn.addEventListener('click', () => this.editTask(task.id));
            }
            if (deleteBtn) {
                deleteBtn.addEventListener('click', () => this.deleteTask(task.id));
            }
        });
    }

    // Create HTML for a single task
    createTaskHTML(task) {
        const date = new Date(task.createdAt);
        const formattedDate = date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });

        return `
            <div class="task-item" data-id="${task.id}">
                <div class="task-header">
                    <div class="task-title">${this.escapeHTML(task.title)}</div>
                    <span class="task-priority priority-${task.priority}">${task.priority}</span>
                </div>
                <div class="task-description">${this.escapeHTML(task.description)}</div>
                <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 15px;">
                    <small style="color: var(--text-secondary);">
                        <i class="fas fa-clock"></i> ${formattedDate}
                    </small>
                    <div class="task-actions">
                        <button class="btn btn-edit" id="edit-${task.id}">
                            <i class="fas fa-edit"></i>
                            Edit
                        </button>
                        <button class="btn btn-delete" id="delete-${task.id}">
                            <i class="fas fa-trash"></i>
                            Delete
                        </button>
                    </div>
                </div>
            </div>
        `;
    }

    // UPDATE - Edit task
    editTask(id) {
        const task = this.tasks.find(t => t.id === id);
        if (!task) return;

        // Fill form with task data
        document.getElementById('taskTitle').value = task.title;
        document.getElementById('taskDescription').value = task.description;
        document.getElementById('taskPriority').value = task.priority;

        // Update form title and buttons
        document.getElementById('formTitle').innerHTML = `
            <i class="fas fa-edit"></i>
            Edit Task
        `;
        document.getElementById('submitBtn').innerHTML = `
            <i class="fas fa-save"></i>
            Update Task
        `;
        document.getElementById('cancelBtn').style.display = 'inline-flex';

        // Focus on title input
        document.getElementById('taskTitle').focus();

        this.editingId = id;
    }

    // UPDATE - Update task data
    updateTask(id, taskData) {
        const index = this.tasks.findIndex(t => t.id === id);
        if (index === -1) return;

        this.tasks[index] = {
            ...this.tasks[index],
            ...taskData,
            updatedAt: new Date().toISOString()
        };

        this.saveTasks();
        this.renderTasks();
        this.showNotification('Task updated successfully!', 'success');
    }

    // DELETE - Remove task
    deleteTask(id) {
        if (!confirm('Are you sure you want to delete this task?')) {
            return;
        }

        this.tasks = this.tasks.filter(t => t.id !== id);
        this.saveTasks();
        this.renderTasks();
        this.showNotification('Task deleted successfully!', 'success');
    }

    // Cancel edit mode
    cancelEdit() {
        this.editingId = null;
        document.getElementById('taskForm').reset();
        document.getElementById('formTitle').innerHTML = `
            <i class="fas fa-plus-circle"></i>
            Add New Task
        `;
        document.getElementById('submitBtn').innerHTML = `
            <i class="fas fa-save"></i>
            Add Task
        `;
        document.getElementById('cancelBtn').style.display = 'none';
    }

    // Search functionality
    handleSearch(query) {
        const searchTerm = query.toLowerCase().trim();
        
        if (!searchTerm) {
            this.renderTasks();
            return;
        }

        const filtered = this.tasks.filter(task => 
            task.title.toLowerCase().includes(searchTerm) ||
            task.description.toLowerCase().includes(searchTerm) ||
            task.priority.toLowerCase().includes(searchTerm)
        );

        this.renderTasks(filtered);
    }

    // Escape HTML to prevent XSS
    escapeHTML(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    // Show notification
    showNotification(message, type = 'success') {
        // Remove existing notification if any
        const existing = document.querySelector('.notification');
        if (existing) {
            existing.remove();
        }

        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
            <span>${message}</span>
        `;

        // Add styles for notification
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? 'var(--success-color)' : 'var(--danger-color)'};
            color: white;
            padding: 15px 20px;
            border-radius: 8px;
            box-shadow: var(--shadow-lg);
            display: flex;
            align-items: center;
            gap: 10px;
            z-index: 1000;
            animation: slideInRight 0.3s ease;
        `;

        document.body.appendChild(notification);

        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }
}

// Add notification animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new TaskManager();
});

