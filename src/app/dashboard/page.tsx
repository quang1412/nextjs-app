'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { collection, addDoc, query, onSnapshot, deleteDoc, doc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface Todo {
  id: string;
  text: string;
  userId: string;
  createdAt: Date;
}

export default function DashboardPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [todos, setTodos] = useState<Todo[]>([]);
  const [newTodo, setNewTodo] = useState('');

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

  useEffect(() => {
    if (!user) return;

    const q = query(collection(db, 'todos'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const todosData = snapshot.docs
        .map(doc => ({
          id: doc.id,
          ...doc.data()
        } as Todo))
        .filter(todo => todo.userId === user.uid);
      setTodos(todosData);
    });

    return unsubscribe;
  }, [user]);

  const handleAddTodo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTodo.trim() || !user) return;

    await addDoc(collection(db, 'todos'), {
      text: newTodo,
      userId: user.uid,
      createdAt: new Date()
    });

    setNewTodo('');
  };

  const handleDeleteTodo = async (id: string) => {
    await deleteDoc(doc(db, 'todos', id));
  };

  if (loading) {
    return <div className="flex items-center justify-center min-h-screen">Đang tải...</div>;
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        <h1 className="text-3xl font-bold">Dashboard</h1>

        <Card>
          <CardHeader>
            <CardTitle>Xin chào, {user.email || user.phoneNumber}</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleAddTodo} className="flex gap-2">
              <Input
                placeholder="Thêm todo mới..."
                value={newTodo}
                onChange={(e) => setNewTodo(e.target.value)}
              />
              <Button type="submit">Thêm</Button>
            </form>
          </CardContent>
        </Card>

        <div className="space-y-2">
          {todos.length === 0 ? (
            <Card>
              <CardContent className="py-8 text-center text-gray-500">
                Chưa có todo nào. Hãy thêm mới!
              </CardContent>
            </Card>
          ) : (
            todos.map((todo) => (
              <Card key={todo.id}>
                <CardContent className="flex justify-between items-center p-4">
                  <span>{todo.text}</span>
                  <Button
                    onClick={() => handleDeleteTodo(todo.id)}
                    variant="destructive"
                    size="sm"
                  >
                    Xóa
                  </Button>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  );
}