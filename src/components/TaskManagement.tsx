import { Task } from "@/types/task";

interface TaskManagementProps {
  tasks: Task[];
  selectedTaskId: string | null;
  onSelectTask: (id:string)=>void;
}

export default function TaskManagement({tasks, selectedTaskId, onSelectTask}: TaskManagementProps) {
  return (
    <div className="task-management my-3">
        <h2 className="text-2xl font-bold mb-4">Task Management</h2>
        <ul className="space-y-2">
            {tasks.map((task) => (
                <li key={task.id} onClick={() => onSelectTask(task.id)}
                  className={`
                    p-4
                    rounded-xl
                    border
                    cursor-pointer
                    transition-all
                    duration-200
                    ${
                        selectedTaskId === task.id
                            ? "border-indigo-500 bg-slate-800"
                            : "border-slate-700 hover:border-indigo-400 hover:bg-slate-800/50"
                    }`}>
                      <h3 className="text-xl font-semibold">🍅 {task.title}</h3>
                      {selectedTaskId === task.id && (
                          <span className="bg-indigo-500 text-xs px-2 py-1 rounded-full">
                              Current
                          </span>
                      )}
                      <div className="border-t border-slate-700 my-3" />
                      <div className="mt-2">
                        <p className="text-sm text-slate-400">Progress</p>
                        <p className="text-lg">
                            {"🍅".repeat(task.pomodoroCompleted)}
                            {"○".repeat(task.pomodoroTarget - task.pomodoroCompleted)}
                        </p>
                      </div>
                      <span
                          className={`inline-block mt-3 px-2 py-1 rounded-full text-xs ${
                              task.completed
                                  ? "bg-green-600"
                                  : "bg-yellow-500 text-black"
                          }`}
                      >
                          {task.completed ? "Completed" : "In Progress"}
                      </span>
                </li>
            ))}
        </ul>
    </div>
  );
}