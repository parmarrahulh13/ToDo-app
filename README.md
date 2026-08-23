# 📝 Todo App

A clean and minimal Todo application built with **React.js**.  
This project was created to practice React state management, event handling, filtering, and browser local storage.

## 🚀 Features

- ➕ Add new tasks
- ✅ Mark tasks as completed
- ✏️ Edit existing tasks
- 🗑️ Delete individual tasks
- 🧹 Clear all completed tasks
- 🔍 Filter tasks:
  - All Items
  - Active
  - Completed
- 📊 Active and completed task counters
- 💾 Tasks are saved using `localStorage`
- 🔄 Tasks remain after refreshing the page
- 📱 Responsive design
- ✨ Hover effects and interactive UI

## 🛠️ Technologies Used

- **React.js**
- **JavaScript**
- **CSS**
- **HTML**
- **Vite**
- **LocalStorage**

## 🧠 React Concepts Practiced

This project helped me practice:

- `useState`
- `useEffect`
- Controlled inputs
- Form handling
- Event handling
- Conditional rendering
- Array `map()`
- Array `filter()`
- Dynamic class names
- Updating objects inside arrays
- Browser `localStorage`

## 📸 Screenshot

![Todo App Screenshot](./src/Screenshot.png)

## 💾 Local Storage

The Todo list is stored in the browser using `localStorage`.

Whenever the Todo state changes, it is saved:

```js
useEffect(() => {
  localStorage.setItem("todos", JSON.stringify(todos));
}, [todos]);