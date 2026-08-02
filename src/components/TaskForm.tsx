"use client";

import { useState } from "react";
import { Task } from "@/types/task";

interface TaskFormProps {
    onAddTask: (task: Task) => void;
}

export default function TaskForm({ onAddTask }: TaskFormProps) {
    const [title, setTitle] = useState("");
    const [target, setTarget] = useState(1);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!title.trim()) return;

        const newTask: Task = {
            id: crypto.randomUUID(),
            title: title.trim(),
            completed: false,
            pomodoroCompleted: 0,
            pomodoroTarget: target,
        };

        onAddTask(newTask);

        setTitle("");
        setTarget(1);
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="mb-6 rounded-xl border border-slate-700 bg-slate-800 p-5"
        >
            <h2 className="text-xl font-bold mb-4">
                ➕ Add New Task
            </h2>

            <div className="space-y-4">

                <div>
                    <label className="block text-sm mb-2">
                        Task Name
                    </label>

                    <input
                        type="text"
                        placeholder="Finish Landing Page"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="w-full rounded-lg bg-slate-900 border border-slate-600 px-4 py-2 outline-none focus:border-indigo-500"
                    />
                </div>

                <div>
                    <label className="block text-sm mb-2">
                        Target Pomodoro
                    </label>

                    <input
                        type="number"
                        min={1}
                        value={target}
                        onChange={(e) =>
                            setTarget(Number(e.target.value))
                        }
                        className="w-24 rounded-lg bg-slate-900 border border-slate-600 px-4 py-2 outline-none focus:border-indigo-500"
                    />
                </div>

                <button
                    type="submit"
                    className="rounded-lg bg-indigo-500 px-5 py-2 hover:bg-indigo-600 transition"
                >
                    Add Task
                </button>

            </div>
        </form>
    );
}