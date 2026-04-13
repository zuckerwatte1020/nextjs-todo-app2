import React from 'react';
import { Plus } from 'lucide-react';

// 1. Taskの型を定義（page.tsxと同じものにする）
interface Task {
  id: number;
  title: string;
  completed: boolean;
  priority?: 'high' | 'medium' | 'low';
  category?: 'work' | 'personal' | 'shopping' | 'other';
}

// 店長から受け取る「道具」のリスト（型定義）
interface TaskInputProps {
  inputValue: string;
  setInputValue: (value: string) => void;
  addTask: (e: React.FormEvent) => void; // 👈 型を page.tsx に合わせる
  category: Task['category'];
  setCategory: (value: Task['category']) => void;
  priority: 'high' | 'medium' | 'low'; // 👈 追加
  setPriority: (value: 'high' | 'medium' | 'low') => void; // 👈 追加
}

export default function TaskInput({
  inputValue,
  setInputValue,
  addTask,
  category, // 👈 忘れずに受け取る
  setCategory, // 👈 忘れずに受け取る
  priority,    // 👈 これを追加！これで 69 行目のエラーが消えます
  setPriority, // 👈 これも追加！
}: TaskInputProps) {
  return (
    <form onSubmit={addTask} className="mb-12">
      <div className="relative group">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="新しいタスクを入力..."
          className="w-full text-lg border border-slate-200 p-4 pr-16 rounded-full shadow-inner bg-white focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 text-slate-800 placeholder:text-slate-400 transition-all duration-200"
        />
        <button
          type="submit"
          className="absolute right-2 top-1/2 -translate-y-1/2 bg-blue-600 text-white p-3 rounded-full hover:bg-blue-700 disabled:bg-slate-300 shadow transition-all duration-200"
          disabled={inputValue.trim() === ''}
        >
          <Plus size={20} strokeWidth={3} />
        </button>
      </div>
      {/* カテゴリー選択をここに配置 */}
      <div className="flex items-center gap-2 px-1">
        <span className="text-xs text-slate-400">分類:</span>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value as any)}
          className="text-sm bg-slate-100 p-1 rounded-md outline-none focus:ring-2 ring-blue-500"
        >
          <option value="other">その他</option>
          <option value="work">仕事</option>
          <option value="personal">個人</option>
          <option value="shopping">買い物</option>
        </select>
      </div>

      <div className="flex gap-2 mt-2">
        <button
          type="button"
          onClick={() => setPriority('high')}
          className={`px-3 py-1 rounded-full text-xs ${
            priority === 'high'
              ? 'bg-red-500 text-white'
              : 'bg-red-100 text-red-600'
          }`}
        >
          高
        </button>
        <button
          type="button"
          onClick={() => setPriority('medium')}
          className={`px-3 py-1 rounded-full text-xs ${
            priority === 'medium'
              ? 'bg-yellow-500 text-white'
              : 'bg-yellow-100 text-yellow-600'
          }`}
        >
          中
        </button>
        <button
          type="button"
          onClick={() => setPriority('low')}
          className={`px-3 py-1 rounded-full text-xs ${
            priority === 'low'
              ? 'bg-blue-500 text-white'
              : 'bg-blue-100 text-blue-600'
          }`}
        >
          低
        </button>
      </div>
    </form>
  );
}
