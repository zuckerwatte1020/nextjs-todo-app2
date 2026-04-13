import React from 'react';
import { Trash2, CheckCircle2, Circle } from 'lucide-react';
import { motion } from 'framer-motion';

// タスクの型（page.tsxと同じもの）
interface Task {
  id: number;
  title: string;
  completed: boolean;
  priority?: 'high' | 'medium' | 'low'; // 👈 今後使うために「?」をつけて追加しておくと便利です
  category?: 'work' | 'personal' | 'shopping' | 'other'; // 👈 これを追加！
}

// 親から受け取る道具の定義
interface TaskItemProps {
  task: Task;
  toggleTask: (id: number) => void;
  deleteTask: (id: number) => void;
}

export default function TaskItem({
  task,
  toggleTask,
  deleteTask,
}: TaskItemProps) {
  return (
    <motion.li
      initial={{ opacity: 0, y: 10 }} // 出現時：透明で、10px下から
      animate={{ opacity: 1, y: 0 }} // 表示時：くっきり、元の位置へ
      exit={{ opacity: 0, x: -20 }} // 削除時：左にスライドしながら消える
      transition={{ duration: 0.2 }} // 0.2秒かけて動く
      layout // 👈 これが重要！他のタスクが消えた時にヌルッと詰める設定
      className="p-5 bg-white border border-slate-100 rounded-2xl shadow-sm flex justify-between items-center group hover:border-blue-100 hover:shadow-md transition-all duration-200"
    >
      <div className="flex items-center gap-4 flex-1">
        <button
          onClick={() => toggleTask(task.id)}
          className={`transition-colors duration-200 ${
            task.completed
              ? 'text-green-500'
              : 'text-slate-300 hover:text-blue-400'
          }`}
        >
          {task.completed ? <CheckCircle2 size={24} /> : <Circle size={24} />}
        </button>
        <span
          className={`text-lg transition-all duration-300 ${
            task.completed ? 'line-through text-slate-400' : 'text-slate-700'
          }`}
        >
          {task.title}
        </span>
        {/* 優先度がある場合だけ、小さなラベルを表示 */}
        <div className="flex gap-2 mt-1 items-center">
          {task.priority && (
            <span
              className={`text-[10px] w-fit px-2 py-0.5 rounded-full font-bold uppercase ${
                task.priority === 'high'
                  ? 'bg-red-100 text-red-600'
                  : task.priority === 'medium'
                  ? 'bg-yellow-100 text-yellow-600'
                  : 'bg-blue-100 text-blue-600'
              }`}
            >
              {task.priority === 'high' && (
                <span className="text-red-500 text-xs font-bold">● 重要</span>
              )}
              {task.priority === 'medium' && (
                <span className="text-yellow-500 text-xs font-bold">
                  ● 普通
                </span>
              )}
              {task.priority === 'low' && (
                <span className="text-blue-500 text-xs font-bold">● 後で</span>
              )}
              {task.category === 'work' && (
                <span className="bg-blue-100 text-blue-600 px-2 py-0.5 rounded text-[10px]">
                  仕事
                </span>
              )}
              {task.category === 'shopping' && (
                <span className="bg-green-100 text-green-600 px-2 py-0.5 rounded text-[10px]">
                  買い物
                </span>
              )}
            </span>
          )}
        </div>
      </div>
      <button
        onClick={() => deleteTask(task.id)}
        className="text-slate-300 hover:text-red-500 p-2 opacity-0 group-hover:opacity-100 transition-all duration-200"
        title="削除"
      >
        <Trash2 size={20} />
      </button>
    </motion.li>
  );
}
