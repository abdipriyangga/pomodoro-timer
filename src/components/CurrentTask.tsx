import { Task } from "@/types/task";

interface CurrentTaskProps {
    task?: Task;
}

export default function CurrentTask({ task }: CurrentTaskProps) {
    if (!task) {
        return (
            <div className="my-6 rounded-xl border border-dashed border-slate-700 bg-slate-800/40 p-6 text-center">
                <h2 className="text-xl font-bold text-white">
                    🍅 Current Task
                </h2>

                <p className="mt-3 text-slate-400">
                    No task selected
                </p>

                <p className="text-sm text-slate-500 mt-1">
                    Select a task below to start your focus session.
                </p>
            </div>
        );
    }
    const progress =
        "🍅".repeat(task.pomodoroCompleted) +
        "○".repeat(task.pomodoroTarget - task.pomodoroCompleted);
    return (
        <div className="my-6 rounded-xl border border-indigo-500 bg-slate-800 p-6 shadow-lg shadow-indigo-500/10">

            <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-white">
                    🍅 Current Task
                </h2>

                <span className="rounded-full bg-indigo-500 px-3 py-1 text-xs font-semibold">
                    Focus
                </span>
            </div>

            <div className="border-t border-slate-700 my-4" />

            <h3 className="text-2xl font-bold text-white">
                {task.title}
            </h3>

            <div className="mt-5">
                <p className="text-sm text-slate-400">
                    Progress
                </p>

                <p className="mt-1 text-2xl tracking-wider">
                    {progress}
                </p>

                <div className="mt-4">
                    <div className="h-2 w-full rounded-full bg-slate-700 overflow-hidden">
                        <div
                            className="h-full rounded-full bg-indigo-500 transition-all duration-500"
                            style={{
                                width: `${(task.pomodoroCompleted / task.pomodoroTarget) * 100}%`,
                            }}
                        />
                    </div>
                </div>
                <p className="mt-2 text-sm text-slate-300">
                    {task.pomodoroCompleted} / {task.pomodoroTarget} Pomodoros
                </p>
            </div>

            <div className="mt-5">
                <span
                    className={`rounded-full px-3 py-1 text-sm font-medium ${
                        task.completed
                            ? "bg-green-500/20 text-green-400"
                            : "bg-yellow-500/20 text-yellow-400"
                    }`}
                >
                    {task.completed ? "✅ Completed" : "🟡 In Progress"}
                </span>
            </div>

        </div>
    );
}