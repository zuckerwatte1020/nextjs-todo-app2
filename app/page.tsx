'use client'; // ← これが超重要です！
import Image from 'next/image';
import React, { useState, useEffect, FormEvent } from 'react';
import { Trash2, CheckCircle2, Circle, Plus, ListChecks } from 'lucide-react'; // ListChecksを追加
import { motion, AnimatePresence } from 'framer-motion'; // 👈 追加！

import TaskInput from '../components/TaskInput';
import TaskItem from '../components/TaskItem';

// 1. まず「タスク」の形（型）を決めます
type Task = {
  id: number;
  title: string; // ← ここにタイトルが入ります
  completed: boolean;
  priority?: 'high' | 'medium' | 'low'; // 👈 今後使うために「?」をつけて追加しておくと便利です
  // 👇 これを追加（? をつけることで、古いデータにカテゴリーがなくてもOKになります）
  category?: 'work' | 'personal' | 'shopping' | 'other';
};

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [priority, setPriority] = useState<'high' | 'medium' | 'low'>('medium');
  // ① 選択中のカテゴリーを保存する場所を作る
  const [category, setCategory] = useState<Task['category']>('other');

  // 🌟 追加：マウント（画面表示）が完了したかどうかの状態
  const [isMounted, setIsMounted] = useState(false);

  // 1. 起動時に一度だけ実行される処理
  useEffect(() => {
    // 倉庫からデータを読み込む
    const saved = localStorage.getItem('my-tasks');
    if (saved) {
      setTasks(JSON.parse(saved));
    }
    // 🌟 読み込みが終わったら「準備完了」にする
    setIsMounted(true);
  }, []);

  // 2. tasks が変わるたびに保存する処理（ここは今のままでOK）
  useEffect(() => {
    // 🌟 マウントされるまでは保存を走らせないようにガードをかける
    if (isMounted) {
      localStorage.setItem('my-tasks', JSON.stringify(tasks));
    }
  }, [tasks, isMounted]);

  // 🌟 準備ができるまでは何も表示しない（またはローディングを出す）
  if (!isMounted) {
    return null; // または <div>Loading...</div>
  }

  const addTask = (e: FormEvent) => {
    e.preventDefault();
    if (inputValue.trim() === '') return; // 空っぽなら何もしない

    const newTask: Task = {
      id: Date.now(), // 簡易的に今の時間をIDにする
      title: inputValue,
      completed: false,
      priority: priority, // 👈 選んだ優先度を入れる
      category: category, // 👈 ここ！これを追加して今のカテゴリーを保存します
    };

    setTasks([...tasks, newTask]); // 今のタスクに新しいのを追加！
    setInputValue(''); // 入力欄を空にする
    setPriority('medium'); // 👈 追加後は「普通」に戻す
    setCategory('other'); // 👈 追加後はリセットしておくと親切です
  };
  const deleteTask = (id: number) => {
    // 指定された id と一致しないタスクだけを残す（＝削除）
    const newTasks = tasks.filter((task) => task.id !== id);
    setTasks(newTasks);
  };
  const toggleTask = (id: number) => {
    // mapを使って、特定のタスクだけ状態を反転させる
    const newTasks = tasks.map((task) => {
      if (task.id === id) {
        // IDが一致したら、中身をコピーしつつ completed だけ反転させる
        return { ...task, completed: !task.completed };
      }
      return task; // 一致しないものはそのまま返す
    });
    setTasks(newTasks);
  };

  return (
    <main className="p-6 md:p-10 max-w-2xl mx-auto min-h-screen bg-slate-50">
      <h1 className="text-4xl font-extrabold mb-10 text-center text-slate-900 flex items-center justify-center gap-3">
        <ListChecks className="text-blue-600" size={36} />
        Task Dashboard
      </h1>
      {/* 入力エリア */}
      {/* 修正前：長い form タグの塊 */}
      <TaskInput
        inputValue={inputValue}
        setInputValue={setInputValue}
        addTask={addTask}
        category={category} // 👈 これを追加！
        setCategory={setCategory} // 👈 これを追加！
        priority={priority} // 👈 これを渡し忘れているのがエラーの原因です！
        setPriority={setPriority} // 👈 これもセットで渡す
      />

      {/* これだけでOK！ */}
      {/* リスト表示 */}
      {tasks.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border-2 border-dashed border-slate-100 shadow-sm">
          <p className="text-xl text-slate-400 font-medium">
            全てのタスクが完了しました！☕️
          </p>
          <p className="text-slate-300 mt-2">
            新しいタスクを追加して一日を始めましょう。
          </p>
        </div>
      ) : (
        <ul className="flex flex-col gap-4">
          <AnimatePresence mode="popLayout">
            {' '}
            {/* 👈 これで囲む！ */}
            {tasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                toggleTask={toggleTask}
                deleteTask={deleteTask}
              />
            ))}
          </AnimatePresence>
        </ul>
      )}
      {/* --- リストの下に追加 --- */}
      {tasks.length > 0 && (
        <div className="mt-6 px-2 flex justify-between items-center text-sm text-slate-500">
          {/* 残りの件数を計算 */}
          <span>
            残り{' '}
            <strong className="text-blue-600">
              {tasks.filter((t) => !t.completed).length}
            </strong>{' '}
            件
          </span>

          {/* 完了済みがある時だけ「一括削除」を表示 */}
          {tasks.some((t) => t.completed) && (
            <button
              onClick={() => setTasks(tasks.filter((t) => !t.completed))}
              className="hover:text-red-500 transition-colors"
            >
              完了済みを削除
            </button>
          )}
        </div>
      )}
    </main>
  );
}
