import { useState, useRef } from 'react';

function App() {
  // 1. 초기 데이터
  const [todo, setTodo] = useState([
    { id: 1, content: '환영합니다! 할 일을 입력해보세요.' }
  ]);

  const inputRef = useRef(null);

  // 2. 추가 함수
  const addTodo = () => {
    const value = inputRef.current.value;
    if (value.trim() === "") return; // 빈 칸이면 실행 안 함

    const newTodo = {
      id: Date.now(), // 고유한 ID 생성
      content: value
    };

    setTodo([...todo, newTodo]);
    inputRef.current.value = ""; // 입력창 비우기
  };

  // 3. 삭제 함수
  const deleteTodo = (id) => {
    setTodo(todo.filter(el => el.id !== id));
  };

  return (
    <div style={{ padding: '20px', textAlign: 'left' }}>
      <h1>Todo List</h1>

      {/* 입력 영역 */}
      <input
        ref={inputRef}
        placeholder="할 일을 입력하세요"
        style={{ padding: '5px' }}
      />
      <button onClick={addTodo} style={{ marginLeft: '5px' }}>추가</button>

      {/* 리스트 영역 */}
      <ul style={{ marginTop: '20px' }}>
        {todo.map((el) => (
          <li key={el.id} style={{ marginBottom: '10px' }}>
            <span>{el.content}</span>
            <button
              onClick={() => deleteTodo(el.id)}
              style={{ marginLeft: '10px', color: 'red' }}
            >
              삭제
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;