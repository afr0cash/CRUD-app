# CRUD App - Task Manager

**Day 37 of 100 Days of Code Challenge**

A simple and professional CRUD (Create, Read, Update, Delete) application for managing tasks.

## Features

- ✅ **Create** - Add new tasks with title, description, and priority
- 📖 **Read** - View all tasks in a clean, organized list
- ✏️ **Update** - Edit existing tasks
- 🗑️ **Delete** - Remove tasks with confirmation
- 🔍 **Search** - Search tasks by title, description, or priority
- 💾 **Local Storage** - All data persists in browser localStorage
- 📱 **Responsive** - Works on desktop, tablet, and mobile devices

## Technologies Used

- HTML5
- CSS3 (with CSS Variables)
- Vanilla JavaScript (ES6+)
- Font Awesome Icons
- LocalStorage API

## How to Use

1. Open `index.html` in your web browser
2. Fill out the form to add a new task:
   - Enter a title
   - Add a description
   - Select a priority level (Low, Medium, High)
3. Click "Add Task" to save
4. Use the search bar to filter tasks
5. Click "Edit" to modify a task
6. Click "Delete" to remove a task

## Project Structure

```
crud-app/
├── index.html      # Main HTML file
├── styles.css      # Styling and layout
├── script.js       # JavaScript functionality
└── README.md       # This file
```

## Features Breakdown

### Create
- Form validation ensures all fields are filled
- Tasks are added to the top of the list
- Success notification appears after creation

### Read
- All tasks are displayed in cards
- Shows task title, description, priority, and creation date
- Empty state message when no tasks exist

### Update
- Click "Edit" button on any task
- Form is pre-filled with task data
- Form title changes to "Edit Task"
- Cancel button appears to exit edit mode

### Delete
- Confirmation dialog before deletion
- Task is removed from the list
- Success notification appears after deletion

### Search
- Real-time search filtering
- Searches through title, description, and priority
- Shows filtered count

## Browser Compatibility

Works on all modern browsers that support:
- ES6+ JavaScript
- LocalStorage API
- CSS Grid and Flexbox

## Future Enhancements

- Add task categories/tags
- Add due dates
- Add task completion status
- Export/Import tasks
- Dark mode toggle
- Task sorting options

