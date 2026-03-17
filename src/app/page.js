"use client";

import { useState } from "react";
import { PlusCircle, ListTodo, Trash2, CheckCircle2, Circle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { v4 as uuidv4 } from "uuid";
import toast, { Toaster } from "react-hot-toast";

export default function Home() {
  const [tasks, setTasks] = useState([]);
  const [inputValue, setInputValue] = useState("");

  const addTask = (e) => {
    e.preventDefault();

    if (!inputValue.trim()) {
      toast.error("Vui lòng nhập tên công việc!");
      return;
    }

    const newTask = {
      id: uuidv4(),
      text: inputValue,
      completed: false,
    };

    setTasks([newTask, ...tasks]);
    setInputValue("");
    toast.success("Đã thêm công việc!");
  };

  const toggleComplete = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
    toast.success("Đã xóa công việc!");
  };

  return (
    <div className="min-h-screen bg-[url('https://images.unsplash.com/photo-1518655048521-f130d0f4166c?q=80&w=2000')] bg-cover bg-center flex items-center justify-center p-4">
      
      {/* nền mờ */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm"></div>

      <Toaster />

      {/* box */}
      <div className="relative z-10 w-full max-w-md bg-white rounded-2xl shadow-2xl p-6 sm:p-8">
        
        {/* header */}
        <div className="flex items-center gap-3 mb-6 border-b pb-4">
          <ListTodo size={32} className="text-blue-600" />
          <h1 className="text-2xl font-bold text-black">
            Quản lý công việc
          </h1>
        </div>

        {/* form */}
        <form onSubmit={addTask} className="flex gap-2 mb-6">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Bạn cần làm gì hôm nay?"
            className="flex-1 px-4 py-3 rounded-xl border border-gray-300 bg-white text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all shadow-sm"
          />

          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-xl transition-all shadow-md flex items-center justify-center"
          >
            <PlusCircle size={24} />
          </button>
        </form>

        {/* danh sách */}
        <ul className="space-y-3">
          <AnimatePresence>
            {tasks.map((task) => (
              <motion.li
                key={task.id}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -50 }}
                className={`flex items-center justify-between p-4 rounded-xl shadow-sm border transition-all ${
                  task.completed
                    ? "bg-gray-50 border-gray-200"
                    : "bg-white border-blue-100"
                }`}
              >
                {/* click hoàn thành */}
                <div
                  className="flex items-center gap-3 cursor-pointer flex-1"
                  onClick={() => toggleComplete(task.id)}
                >
                  {task.completed ? (
                    <CheckCircle2 className="text-green-500" size={24} />
                  ) : (
                    <Circle className="text-gray-400 hover:text-blue-500 transition-colors" size={24} />
                  )}

                  <span
                    className={`flex-1 ${
                      task.completed
                        ? "line-through text-gray-400"
                        : "text-gray-700 font-medium"
                    }`}
                  >
                    {task.text}
                  </span>
                </div>

                {/* nút xóa */}
                <button
                  onClick={() => deleteTask(task.id)}
                  className="text-red-400 hover:text-red-600 hover:bg-red-50 p-2 rounded-lg transition-colors"
                >
                  <Trash2 size={20} />
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>

      </div>
    </div>
  );
}