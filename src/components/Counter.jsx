import counter from "../store/counter";
import { observer } from "mobx-react-lite";

const Counter = observer(() => {
  return (
    <div
      style={{
        padding: "10px 0",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      {"Count: " + counter.count}
      <div style={{ display: "flex", gap: "5px" }}>
        <button
          style={{
            backgroundColor: "lime",
            padding: "10px",
            cursor: "pointer",
            fontWeight: 600,
            fontSize: "24px",
          }}
          onClick={() => counter.increment()}
        >
          +
        </button>
        <button
          style={{
            backgroundColor: "orange",
            padding: "10px",
            cursor: "pointer",
            fontWeight: 600,
            fontSize: "24px",
          }}
          onClick={() => counter.decrement()}
        >
          -
        </button>
      </div>
    </div>
  );
});

export default Counter;
