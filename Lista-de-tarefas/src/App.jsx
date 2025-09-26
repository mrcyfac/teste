import { useState, useEffect } from "react";
import Form from "./components/Form/Form";
import List from "./components/List/List";
import styles from "./App.module.css";
import Button from "./components/Button/Button";
import Title  from "./components/Title/Title";
import Input  from "./components/Input/Input";
import Item  from "./components/Item/Item";

export default function App() {
  const [input, setInput] = useState('');
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const handleAddTask = (text) => {
    if (!text) return;
    const newTask = { id: Date.now(), text, completed: false };
    setTasks([newTask, ...tasks]);
  };

  const handleToggleCompleted = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const handleDeleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  return (
    <div className={styles.app}>
      <div className={styles.mainCard}>
        <Title>Lista de Tarefas</Title> 
        <Form>
            <Input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Adicione um item"
            />
            <Button onClick={() => {handleAddTask(input)}} text="ADICIONAR" variante="normal"/>
        </Form>
        <List>
          {tasks.map(item => (
            <Item
              key={item.id}
              item={item}
              onToggle={handleToggleCompleted}
              onDelete={handleDeleteTask}
            />
          ))}
        </List>
      </div>
    </div>
  );
}
