import { makeAutoObservable } from "mobx";

class Todo {
  todos = [
    { id: 1, title: "Задача 1", completed: false },
    { id: 2, title: "Задача 2", completed: false },
    { id: 3, title: "Задача 3", completed: false },
    { id: 4, title: "Задача 4", completed: false },
    { id: 5, title: "Задача 5", completed: false },
  ];
  constructor() {
    makeAutoObservable(this);
  }
  addTodo(todo) {
    this.todos.push(todo);
  }
  removeTodo(id) {
    this.todos = this.todos.filter((todo) => todo.id !== id);
  }
  completeTodo(id) {
    this.todos = this.todos.map((todo) =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );
  }
}

export default new Todo();
