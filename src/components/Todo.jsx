import { observer } from "mobx-react-lite";
import todo from "../store/todo";

const Todo = observer(() => {
  return (
    <div
      style={{
        padding: "10px 0",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      {todo.todos.map((t) => (
        <div key={t.id}>
          <input
            type="checkbox"
            checked={t.completed}
            onChange={() => todo.completeTodo(t.id)}
          />
          {t.title}
          <button onClick={() => todo.removeTodo(t.id)}>Удалить</button>
        </div>
      ))}
    </div>
  );
});

export default Todo;
