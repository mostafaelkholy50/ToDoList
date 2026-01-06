# 📝 React ToDo App (Context API + MUI)

A modern and interactive ToDo application built with **React**, using **Context API** for global state management and **Material UI (MUI)** for a clean, responsive UI.  
Tasks are persisted using **localStorage**, ensuring data is saved even after page refresh.

---

## 🚀 Features

- ➕ Add new tasks with validation
- ✏️ Edit task title and details
- ✅ Mark tasks as completed / pending
- 🗑️ Delete tasks with confirmation dialog
- 🔍 Filter tasks (All / Pending / Completed)
- 💾 Persistent data using `localStorage`
- 🎨 Modern UI built with Material UI
- 🌍 Global state management using React Context API

---

## 🧠 Concepts Used

- React Hooks (`useState`, `useEffect`, `useContext`)
- Context API for shared state
- Conditional rendering
- Controlled & uncontrolled inputs
- Local Storage integration
- Component-based architecture
- UUID for unique task IDs

---

## 🗂️ Project Structure

```
src/
│
├── components/
│   ├── ToDo.jsx
│   └── ToDoList.jsx
│
├── context/
│   └── TodoContext.jsx
│
├── App.jsx
├── main.jsx
└── App.css
```

---

## ⚙️ Installation & Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/react-todo-app.git
   ```

2. Navigate to the project directory:
   ```bash
   cd react-todo-app
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Run the project:
   ```bash
   npm run dev
   ```

---

## 🧪 How It Works

- Tasks are stored globally using `TodoContext`
- Any update (add, edit, delete, toggle) updates:
  - React state
  - `localStorage`
- On app load, tasks are fetched from `localStorage`
- UI updates automatically based on task state and filters

---

## 🔮 Future Improvements

- Add task due dates
- Drag & drop task reordering
- Search functionality
- Dark / Light mode toggle
- Backend integration (API)

---

## 👤 Author

**Mostafa Ahmed Elkholy**  
Junior Backend Developer (Laravel | React Basics)  
📧 Email: mostafaelkholy4321@gmail.com  
📍 Egypt

---

## 📄 License

This project is open-source and available under the MIT License.
