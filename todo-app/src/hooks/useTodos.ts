'use client';

import { useState, useEffect, useCallback } from 'react';
import { Todo, Priority, Category, PRIORITY_ORDER } from '@/src/types/todo';

function generateId() {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [hydrated, setHydrated] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem('focus-todos');
      if (stored) setTodos(JSON.parse(stored));
    } catch {
      // ignore
    }
    setHydrated(true);
  }, []);

  // Persist on change — only after hydration to avoid overwriting with []
  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem('focus-todos', JSON.stringify(todos));
  }, [todos, hydrated]);

  const addTodo = useCallback((title: string, priority: Priority, category: Category, tags: string[] = []) => {
    const todo: Todo = {
      id: generateId(),
      title,
      priority,
      category,
      completed: false,
      createdAt: new Date().toISOString(),
      tags,
    };
    setTodos(prev => [...prev, todo]);
    return todo;
  }, []);

  const toggleTodo = useCallback((id: string) => {
    setTodos(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  }, []);

  const deleteTodo = useCallback((id: string) => {
    setTodos(prev => prev.filter(t => t.id !== id));
  }, []);

  const sortedTodos = [...todos].sort((a, b) => {
    if (a.completed !== b.completed) return a.completed ? 1 : -1;
    return PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority];
  });

  return { todos: sortedTodos, addTodo, toggleTodo, deleteTodo };
}
