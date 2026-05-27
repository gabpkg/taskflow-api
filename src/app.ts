import express, { type Express } from 'express';
import cors from 'cors';

type Task = {
  id: number;
  title: string;
  completed: boolean;
};

const app: Express = express();

app.use(cors());
app.use(express.json());

let tasks: Task[] = [];
let currentId = 1;

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.get('/tasks', (_req, res) => {
  res.json(tasks);
});

app.post('/tasks', (req, res) => {
  const { title } = req.body;

  if (!title) {
    return res.status(400).json({ message: 'Title is required' });
  };

  const task: Task = {
    id: currentId++,
    title,
    completed: false
  };

  tasks.push(task);

  return res.status(201).json(task);
});

app.put('/tasks/:id', (req, res) => {
  const id = Number(req.params.id);
  const task = tasks.find(task => task.id === id);

  if (!task) {
    return res.status(404).json({ message: 'Task not found' });
  };

  task.title = req.body.title ?? task.title;
  task.completed = req.body.completed ?? task.completed;

  return res.json(task);
});

app.delete('/tasks/:id', (req, res) => {
  const id = Number(req.params.id);
  const exists = tasks.some(task => task.id === id);

  if (!exists) {
    return res.status(404).json({ message: 'Task not found' });
  };

  tasks = tasks.filter(task => task.id !== id);

  return res.status(204).send();
});

export { app };