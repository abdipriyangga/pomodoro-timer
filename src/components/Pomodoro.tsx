"use client";
import React, { useEffect, useRef, useState } from 'react';
import { Orbitron } from 'next/font/google';
import showNotification from '@/helpers/ShowNotification';
import { Task } from '@/types/task';
import TaskManagement from './TaskManagement';
import CurrentTask from './CurrentTask';
import TaskForm from './TaskForm';
const orbitron = Orbitron({ subsets: ["latin"], weight: ["700"] });
const Pomodoro = () => {
    const [workDuration, setWorkDuration] = useState(25);
    const [breakDuration, setBreakDuration] = useState(5);
    const [mounted, setMounted] = useState(false);
    const [timeLeft, setTimeLeft] = useState(workDuration * 60);
    const [isRunning, setIsRunning] = useState(false);
    const [mode, setMode] = useState<'work' | 'break'>('work');

    const [tasks, setTasks] = useState<Task[]>([
        // {
        //     id: '1',
        //     title: 'Task 1',
        //     completed: false,
        //     pomodoroTarget: 4,
        //     pomodoroCompleted: 2
        // },
        // {
        //     id: '2',
        //     title: 'Task 2',
        //     completed: false,
        //     pomodoroTarget: 3,
        //     pomodoroCompleted: 1
        // }
    ]);
    const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);
    const currentTask = tasks.find(
        (task) => task.id === selectedTaskId
    );
    const workSoundRef = useRef<HTMLAudioElement | null>(null);
    const breakSoundRef = useRef<HTMLAudioElement | null>(null);


    const radius = 150;
    const stroke = 10;

    const normalizedRadius = radius - stroke * 2;

    const circumference = normalizedRadius * 2 * Math.PI;

    const totalSeconds =
        mode === "work"
            ? workDuration * 60
            : breakDuration * 60;

    const progress =
        circumference -
        (timeLeft / totalSeconds) * circumference;

    useEffect(() => {
        setMounted(true);

        // preload audio
        workSoundRef.current = new Audio("/audios/cartoon-hammer.mp3");
        breakSoundRef.current = new Audio("/audios/rainy-riveri.mp3");

        // looping break music
        if (breakSoundRef.current) {
            breakSoundRef.current.loop = true;
            breakSoundRef.current.volume = 1;
        }
    }, []);

    // fungsi fade out
    const fadeOut = (audio: HTMLAudioElement) => {
        const fadeInterval = setInterval(() => {
            if (audio.volume > 0.05) {
                audio.volume = +(audio.volume - 0.05).toFixed(2);
            } else {
                audio.volume = 0;
                audio.pause();
                audio.currentTime = 0;
                clearInterval(fadeInterval);
            }
        }, 100); // setiap 100ms turunin volume
    };

    useEffect(() => {
        if ("Notification" in window) {
            Notification.requestPermission();
        }
    }, []);

    useEffect(() => {
        let timer: NodeJS.Timeout;
        if(isRunning && timeLeft > 0) {
            timer = setInterval(() => {
                setTimeLeft((prev) => prev - 1);
            }, 1000)
            if(mode === 'break' && breakSoundRef.current) {
                if(breakSoundRef.current.paused) {
                    breakSoundRef.current.volume = 1;
                    breakSoundRef.current?.play();
                }
            }
        } else if(timeLeft === 0) {
            if(mode === 'work') {
                workSoundRef.current?.play();
                setMode('break');
                setTimeLeft(breakDuration * 60);
                showNotification(
                    "Pomodoro Finished 🍅",
                    "Time to take a break!"
                );
            } else {
                if(breakSoundRef.current) {
                    fadeOut(breakSoundRef.current);
                }
                setMode('work');
                setTimeLeft(workDuration * 60);
                showNotification(
                    "Break Finished ☕",
                    "Back to work!"
                );
            }
            setIsRunning(false);
        } else {
            if(mode === 'break' && breakSoundRef.current) {
                fadeOut(breakSoundRef.current);
            }
        }
        return () => clearInterval(timer);
    }, [isRunning, timeLeft, mode])

    useEffect(() => {
        const emoji = mode === "work" ? "🍅" : "☕";

        if (isRunning) {
            document.title = `${emoji} ${formatTime(timeLeft)}`;
        } else {
            document.title = `Pomodoro Timer`;
        }
        return () => {
            document.title = "Pomodoro Timer";
        };
    }, [timeLeft, isRunning, mode]);


    if (!mounted) return null

    const formatTime = (seconds: number) => {
        const minute = Math.floor(seconds / 60).toString().padStart(2, '0');
        const second = (seconds % 60).toString().padStart(2, '0');
        return `${minute}:${second}`
    }

    const handleStartPause = () => {
        setIsRunning((prev) => {
            const newState = !prev;
            // kalau baru mulai di break mode → play musik break
            if (newState && mode === "break" && breakSoundRef.current) {
                breakSoundRef.current.volume = 1;
                breakSoundRef.current?.play();
            } else if(!newState && mode === 'break' && breakSoundRef.current) {
                fadeOut(breakSoundRef.current)
            }
            return newState;
        });
    };
    const handleReset = () => {
        setIsRunning(false);
        setTimeLeft(mode === "work" ? workDuration * 60 : breakDuration * 60);
        // reset musik break
        if (breakSoundRef.current) {
            fadeOut(breakSoundRef.current)
        }
    };
    const handleApply = () => {
        setIsRunning(false);
        setMode('work');
        setTimeLeft(workDuration * 60);
        // reset musik break
        if (breakSoundRef.current) {
            fadeOut(breakSoundRef.current)
        }
    };

    const handleAddTask = (task: Task) => {
        setTasks((prev) => [...prev, task]);

        setSelectedTaskId(task.id);
    };
    return (
        <div className='flex flex-col bg-slate-900 justify-center min-h-screen items-center text-white'>
            <h1 className={`${orbitron.className} text-4xl mb-6 font-bold`}>Pomodoro Timer</h1>
            {/* Input durasi custom */}

            <div className='flex flex-col gap-4 mb-8 md:flex-row'>
                <div>
                    <label className={`${orbitron.className} text-lg mb-6 font-bold`}>Work minutes</label>
                    <input type='number' min={1} value={workDuration} onChange={(e) => setWorkDuration(Number(e.target.value))} className='text-indigo-900 rounded px-2 py-1 w-20 bg-white ml-2' />
                </div>
                <div>
                    <label className={`${orbitron.className} text-lg mb-6 font-bold`}>Break minutes</label>
                    <input type='number' min={1} value={breakDuration} onChange={(e) => setBreakDuration(Number(e.target.value))} className='text-indigo-900 rounded px-2 py-1 w-20 bg-white ml-2' />
                </div>
                <button className='bg-indigo-400 px-3 py-1 rounded hover:bg-indigo-600'>
                    <span className={`${orbitron.className} text-md mb-6 font-bold`} onClick={handleApply}>Apply</span>
                </button>
            </div>
            <div className="relative w-[400px] h-[400px] flex items-center justify-center p-4 mb-6">
                <svg
                    className="absolute"
                    width="400"
                    height="400"
                >
                    <circle
                        stroke="#2f3657"
                        fill="transparent"
                        strokeWidth={10}
                        r={normalizedRadius}
                        cx="200"
                        cy="200"
                    />

                    <circle
                        stroke="#6366F1"
                        fill="transparent"
                        strokeWidth={10}
                        strokeLinecap="round"
                        strokeDasharray={circumference}
                        strokeDashoffset={progress}
                        r={normalizedRadius}
                        cx="200"
                        cy="200"
                        transform="rotate(-90 200 200)"
                        className="transition-all duration-1000"
                    />
                </svg>

                <div className="z-10 text-center">
                    <div
                        className={`${orbitron.className} text-6xl text-indigo-400`}
                    >
                        {formatTime(timeLeft)}
                    </div>

                    <p className={`${orbitron.className} text-lg capitalize`}>
                        {mode} Mode
                    </p>
                </div>
            </div>
            <div className='space-x-4'>
                <button onClick={handleStartPause} className={`${orbitron.className} bg-indigo-500 rounded-lg px-4 py-2 hover:bg-indigo-900 transition`}>{
                        isRunning ? 'Pause' : 'Start'
                    }</button>
                <button onClick={handleReset} className={`${orbitron.className} bg-red-500 rounded-lg px-4 py-2 hover:bg-red-900 transition`}>Reset</button>
            </div>
            {/* Task Form */}
            <div className="mt-8 w-full max-w-2xl">
                <TaskForm onAddTask={handleAddTask} />
            </div>
            {/* Current Task */}
            <div className="mt-8 w-full max-w-2xl">
                <CurrentTask task={currentTask} />
            </div>
            {/* Task Management */}
            <div className='mt-8 w-full max-w-2xl'>
                <TaskManagement tasks={tasks} selectedTaskId={selectedTaskId} onSelectTask={setSelectedTaskId} />
            </div>
            {/* <div className={`${orbitron.className} text-6xl mb-6 font-bold tracking-widest text-indigo-500 shadow-[0_0_20px_#7300ff] p-2`}>{formatTime(timeLeft)}</div>
            <p className={`${orbitron.className} text-lg capitalize mb-6`}>{mode} Mode</p> */}
        </div>
    )
}

export default Pomodoro