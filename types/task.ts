export interface Task {
  id: number;
  title: string;
  completed: boolean;
  // 👇 これを追加（? をつけることで、古いデータにカテゴリーがなくてもOKになります）
  category?: 'work' | 'personal' | 'shopping' | 'other';
}
