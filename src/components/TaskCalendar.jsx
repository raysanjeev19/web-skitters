'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Plus,
  Clock,
  Grid,
  List,
  X,
  Check,
  Trash2,
} from 'lucide-react';

const TaskCalendar = ({ isDarkMode = false }) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [view, setView] = useState('month');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showNewTaskModal, setShowNewTaskModal] = useState(false);
  const [showNotesModal, setShowNotesModal] = useState(false);
  const [isFromNewTaskButton, setIsFromNewTaskButton] = useState(false);

  const contentTypes = [
    { id: 'tutorial', label: 'How-to tutorials', color: '#8B5CF6', bgColor: '#F3E8FF' },
    { id: 'tips', label: 'Tips and tricks', color: '#10B981', bgColor: '#ECFDF5' },
    { id: 'infographic', label: 'Infographics', color: '#F59E0B', bgColor: '#FEF3C7' },
    { id: 'behind-scenes', label: 'Behind the scenes', color: '#EF4444', bgColor: '#FEF2F2' },
    { id: 'quotes', label: 'Motivational quotes', color: '#3B82F6', bgColor: '#EBF8FF' },
    { id: 'offers', label: 'Limited time offers', color: '#EC4899', bgColor: '#FCE7F3' },
    { id: 'discounts', label: 'Exclusive discounts', color: '#6366F1', bgColor: '#EEF2FF' },
    { id: 'testimonials', label: 'Testimonials', color: '#14B8A6', bgColor: '#F0FDFA' },
  ];

  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: 'How-to tutorials',
      description: 'Create step-by-step tutorials',
      date: new Date(2024, 11, 1),
      time: '09:00',
      type: 'tutorial',
      completed: false,
      priority: 'high',
    },
    {
      id: 2,
      title: 'Behind the scenes',
      description: 'Share workplace moments',
      date: new Date(2024, 11, 9),
      time: '14:00',
      type: 'behind-scenes',
      completed: false,
      priority: 'medium',
    }
  ]);

  const [newTask, setNewTask] = useState({
    title: '',
    description: '',
    date: new Date(),
    time: '09:00',
    type: 'tutorial',
    priority: 'medium',
  });

  const [notes, setNotes] = useState('');
  const [tempNotes, setTempNotes] = useState('');
  const [modalHeight, setModalHeight] = useState('500px'); // Set to 700px

  const theme = {
    light: {
      bg: '#f0fdf4', // rest screen
      cardBg: '#ffffff',
      text: '#1e293b',
      textSecondary: '#64748b',
      border: '#e2e8f0',
      accent: '#22c55e', // button, model, tabs, shadows
      topBar: '#15803d',
      sideBar: '#10b981',
      hover: '#f1f5f9',
    },
    dark: {
      bg: '#1f2937', // rest screen
      cardBg: '#374151',
      text: '#f8fafc',
      textSecondary: '#94a3b8',
      border: '#4b5563',
      accent: '#312e81', // button card model tabs
      topBar: '#22c55e',
      sideBar: '#10b981',
      hover: '#374151',
      background: '#111827' // main background
    },
  };

  const currentTheme = isDarkMode ? theme.dark : theme.light;
  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const dayNames = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];

  const getTypeConfig = (typeId) => {
    return contentTypes.find((t) => t.id === typeId) || contentTypes[0];
  };

  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const startDate = new Date(firstDay);
    startDate.setDate(startDate.getDate() - firstDay.getDay());

    const days = [];
    const currentDateTemp = new Date(startDate);

    for (let i = 0; i < 42; i++) {
      days.push(new Date(currentDateTemp));
      currentDateTemp.setDate(currentDateTemp.getDate() + 1);
    }

    return days;
  };

  const getWeekDays = (date) => {
    const startOfWeek = new Date(date);
    const day = startOfWeek.getDay();
    startOfWeek.setDate(startOfWeek.getDate() - day);

    const days = [];
    for (let i = 0; i < 7; i++) {
      const currentDay = new Date(startOfWeek);
      currentDay.setDate(startOfWeek.getDate() + i);
      days.push(currentDay);
    }
    return days;
  };

  const getTasksForDate = (date) => {
    return tasks.filter((task) => {
      const taskDate = new Date(task.date);
      return taskDate.toDateString() === date.toDateString();
    });
  };

  const getTodayTasks = () => {
    const today = new Date();
    return tasks.filter((task) => {
      const taskDate = new Date(task.date);
      return taskDate.toDateString() === today.toDateString();
    });
  };

  const navigateDate = (direction) => {
    const newDate = new Date(currentDate);
    if (view === 'month') {
      newDate.setMonth(newDate.getMonth() + direction);
    } else if (view === 'week') {
      newDate.setDate(newDate.getDate() + direction * 7);
    } else {
      newDate.setDate(newDate.getDate() + direction);
    }
    setCurrentDate(newDate);
  };

  const isToday = (date) => {
    const today = new Date();
    return date.toDateString() === today.toDateString();
  };

  const handleCreateTask = () => {
    if (newTask.title.trim()) {
      const task = {
        id: Date.now(),
        ...newTask,
        completed: false,
      };
      setTasks([...tasks, task]);
      setNewTask({
        title: '',
        description: '',
        date: new Date(),
        time: '09:00',
        type: 'tutorial',
        priority: 'medium',
      });
      setShowCreateModal(false);
      setShowNewTaskModal(false);
    }
  };

  const handleDeleteTask = (taskId) => {
    setTasks(tasks.filter((task) => task.id !== taskId));
  };

  const handleToggleComplete = (taskId) => {
    setTasks(
      tasks.map((task) => (task.id === taskId ? { ...task, completed: !task.completed } : task))
    );
  };

  const handleDateClick = (date) => {
    setSelectedDate(date);
    setNewTask(prev => ({ ...prev, date: date }));
    setShowCreateModal(true);
  };

  const getCreateModalTitle = () => {
    if (view === 'today') {
      return 'Create Today Task';
    } else if (view === 'week') {
      return 'Create Weekly Task';
    } else if (view === 'month') {
      return 'Create Monthly Task';
    }
    return 'Create Task';
  };

  const renderMonthView = () => {
    const calendarDays = getDaysInMonth(currentDate);

    return (
      <div className="flex-1">
        <div className="grid grid-cols-7 gap-1 mb-2">
          {dayNames.map((day) => (
            <div
              key={day}
              className="h-10 flex items-center justify-center font-medium text-sm"
              style={{ color: currentTheme.textSecondary }}
            >
              {day}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-1">
          {calendarDays.map((date, index) => {
            const dayTasks = getTasksForDate(date);
            const isCurrentMonth = date.getMonth() === currentDate.getMonth();
            const isTodayDate = isToday(date);

            return (
              <motion.div
                key={index}
                className={`min-h-[100px] p-2 border rounded-lg cursor-pointer transition-all ${
                  isCurrentMonth ? 'hover:shadow-sm' : 'opacity-40'
                }`}
                style={{
                  backgroundColor: isTodayDate ? currentTheme.accent + '10' : currentTheme.cardBg,
                  borderColor: isTodayDate ? currentTheme.accent : currentTheme.border,
                }}
                onClick={() => handleDateClick(date)}
              >
                <div className="flex items-center justify-between mb-2">
                  <span
                    className={`text-sm font-medium ${
                      isTodayDate
                        ? 'w-6 h-6 rounded-full flex items-center justify-center text-white text-xs'
                        : ''
                    }`}
                    style={{
                      color: isCurrentMonth ? currentTheme.text : currentTheme.textSecondary,
                      backgroundColor: isTodayDate ? currentTheme.accent : 'transparent',
                    }}
                  >
                    {date.getDate()}
                  </span>
                </div>

                <div className="space-y-1">
                  {dayTasks.slice(0, 2).map((task) => {
                    const typeConfig = getTypeConfig(task.type);
                    return (
                      <div
                        key={task.id}
                        className="p-1 rounded text-xs truncate font-medium"
                        style={{
                          backgroundColor: typeConfig.bgColor,
                          color: typeConfig.color,
                        }}
                      >
                        {task.title}
                      </div>
                    );
                  })}
                  {dayTasks.length > 2 && (
                    <div
                      className="text-xs px-2 py-1 rounded text-center font-medium"
                      style={{
                        color: currentTheme.textSecondary,
                        backgroundColor: currentTheme.hover,
                      }}
                    >
                      +{dayTasks.length - 2} more
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    );
  };

  const renderWeekView = () => {
    const weekDays = getWeekDays(currentDate);

    return (
      <div className="flex-1 overflow-hidden">
        <div className="grid grid-cols-4 gap-4 mb-4 h-64">
          {weekDays.slice(1, 5).map((date, dayIndex) => {
            const dayTasks = getTasksForDate(date);
            const isTodayDate = isToday(date);
            const actualDayIndex = dayIndex + 1;

            return (
              <div 
                key={actualDayIndex} 
                className="border rounded-xl p-4 cursor-pointer hover:shadow-lg transition-all"
                style={{
                  backgroundColor: currentTheme.cardBg,
                  borderColor: isTodayDate ? currentTheme.accent : currentTheme.border,
                  borderWidth: isTodayDate ? '2px' : '1px'
                }}
                onClick={() => handleDateClick(date)}
              >
                <div className="mb-4">
                  <div 
                    className="inline-block px-3 py-1 rounded-full text-sm font-medium"
                    style={{
                      backgroundColor: '#D4B896',
                      color: '#8B6F3A'
                    }}
                  >
                    {dayNames[actualDayIndex]}
                  </div>
                  <div 
                    className="text-2xl font-bold mt-1"
                    style={{ color: currentTheme.text }}
                  >
                    {date.getDate()}
                  </div>
                </div>

                <div className="space-y-2 flex-1">
                  {dayTasks.map((task) => {
                    const typeConfig = getTypeConfig(task.type);
                    return (
                      <div
                        key={task.id}
                        className="p-2 rounded-lg text-sm font-medium"
                        style={{
                          backgroundColor: typeConfig.bgColor,
                          color: typeConfig.color,
                        }}
                      >
                        <div className="font-semibold">{task.time}</div>
                        <div className="truncate">{task.title}</div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-4 gap-4 h-64">
          <div 
            className="border rounded-xl p-4 cursor-pointer hover:shadow-lg transition-all"
            style={{
              backgroundColor: currentTheme.cardBg,
              borderColor: isToday(weekDays[5]) ? currentTheme.accent : currentTheme.border,
              borderWidth: isToday(weekDays[5]) ? '2px' : '1px'
            }}
            onClick={() => handleDateClick(weekDays[5])}
          >
            <div className="mb-4">
              <div 
                className="inline-block px-3 py-1 rounded-full text-sm font-medium"
                style={{
                  backgroundColor: '#D4B896',
                  color: '#8B6F3A'
                }}
              >
                FRI
              </div>
              <div 
                className="text-2xl font-bold mt-1"
                style={{ color: currentTheme.text }}
              >
                {weekDays[5].getDate()}
              </div>
            </div>
            <div className="space-y-2 flex-1">
              {getTasksForDate(weekDays[5]).map((task) => {
                const typeConfig = getTypeConfig(task.type);
                return (
                  <div
                    key={task.id}
                    className="p-2 rounded-lg text-sm font-medium"
                    style={{
                      backgroundColor: typeConfig.bgColor,
                      color: typeConfig.color,
                    }}
                  >
                    <div className="font-semibold">{task.time}</div>
                    <div className="truncate">{task.title}</div>
                  </div>
                );
              })}
            </div>
          </div>

          <div 
            className="border rounded-xl p-4 cursor-pointer hover:shadow-lg transition-all"
            style={{
              backgroundColor: currentTheme.cardBg,
              borderColor: isToday(weekDays[6]) ? currentTheme.accent : currentTheme.border,
              borderWidth: isToday(weekDays[6]) ? '2px' : '1px'
            }}
            onClick={() => handleDateClick(weekDays[6])}
          >
            <div className="mb-4">
              <div 
                className="inline-block px-3 py-1 rounded-full text-sm font-medium"
                style={{
                  backgroundColor: '#D4B896',
                  color: '#8B6F3A'
                }}
              >
                SAT
              </div>
              <div 
                className="text-2xl font-bold mt-1"
                style={{ color: currentTheme.text }}
              >
                {weekDays[6].getDate()}
              </div>
            </div>
            <div className="space-y-2 flex-1">
              {getTasksForDate(weekDays[6]).map((task) => {
                const typeConfig = getTypeConfig(task.type);
                return (
                  <div
                    key={task.id}
                    className="p-2 rounded-lg text-sm font-medium"
                    style={{
                      backgroundColor: typeConfig.bgColor,
                      color: typeConfig.color,
                    }}
                  >
                    <div className="font-semibold">{task.time}</div>
                    <div className="truncate">{task.title}</div>
                  </div>
                );
              })}
            </div>
          </div>

          <div 
            className="border rounded-xl p-4 cursor-pointer hover:shadow-lg transition-all"
            style={{
              backgroundColor: currentTheme.cardBg,
              borderColor: isToday(weekDays[0]) ? currentTheme.accent : currentTheme.border,
              borderWidth: isToday(weekDays[0]) ? '2px' : '1px'
            }}
            onClick={() => handleDateClick(weekDays[0])}
          >
            <div className="mb-4">
              <div 
                className="inline-block px-3 py-1 rounded-full text-sm font-medium"
                style={{
                  backgroundColor: '#D4B896',
                  color: '#8B6F3A'
                }}
              >
                SUN
              </div>
              <div 
                className="text-2xl font-bold mt-1"
                style={{ color: currentTheme.text }}
              >
                {weekDays[0].getDate()}
              </div>
            </div>
            <div className="space-y-2 flex-1">
              {getTasksForDate(weekDays[0]).map((task) => {
                const typeConfig = getTypeConfig(task.type);
                return (
                  <div
                    key={task.id}
                    className="p-2 rounded-lg text-sm font-medium"
                    style={{
                      backgroundColor: typeConfig.bgColor,
                      color: typeConfig.color,
                    }}
                  >
                    <div className="font-semibold">{task.time}</div>
                    <div className="truncate">{task.title}</div>
                  </div>
                );
              })}
            </div>
          </div>

          <div 
            className="border rounded-xl p-4 cursor-pointer hover:shadow-lg transition-all"
            style={{
              backgroundColor: currentTheme.cardBg,
              borderColor: currentTheme.border,
            }}
            onClick={() => {
              setTempNotes(notes);
              setShowNotesModal(true);
            }}
          >
            <div className="mb-4">
              <div 
                className="inline-block px-3 py-1 rounded-full text-sm font-medium"
                style={{
                  backgroundColor: '#D4B896',
                  color: '#8B6F3A'
                }}
              >
                Note
              </div>
            </div>
            <div className="h-full flex items-center justify-center">
              {notes ? (
                <div className="text-sm" style={{ color: currentTheme.text }}>
                  <div className="line-clamp-6">{notes}</div>
                </div>
              ) : (
                <div className="text-center" style={{ color: currentTheme.textSecondary }}>
                  <div className="text-2xl mb-2">📝</div>
                  <div className="text-sm">Add notes</div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderTodayView = () => {
    const todayTasks = getTodayTasks();
    const today = new Date();
    const timeSlots = Array.from({ length: 18 }, (_, i) => {
      const hour = (i + 6).toString().padStart(2, '0');
      return `${hour}:00`;
    });

    return (
      <div className="flex-1 max-w-2xl mx-auto">
        <div 
          className="rounded-2xl p-6 space-y-6"
          style={{
            backgroundColor: '#F5F2E8',
            border: '2px solid #E5DFC7'
          }}
          onClick={() => handleDateClick(today)}
        >
          {timeSlots.map((time, index) => {
            const hour = index + 6;
            const tasksAtTime = todayTasks.filter((task) => {
              const taskHour = task.time ? parseInt(task.time.split(':')[0]) : 9;
              return taskHour === hour;
            });

            return (
              <div key={time} className="flex items-center border-b border-gray-200 pb-4">
                <div 
                  className="w-16 text-sm font-medium"
                  style={{ color: '#8B6F3A' }}
                >
                  {time}
                </div>
                <div className="flex-1 ml-4">
                  {tasksAtTime.length > 0 ? (
                    <div className="space-y-2">
                      {tasksAtTime.map((task) => {
                        const typeConfig = getTypeConfig(task.type);
                        return (
                          <div
                            key={task.id}
                            className="flex items-center gap-3 p-3 rounded-lg"
                            style={{
                              backgroundColor: typeConfig.bgColor,
                            }}
                          >
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleToggleComplete(task.id);
                              }}
                              className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                                task.completed ? 'text-white' : ''
                              }`}
                              style={{
                                borderColor: typeConfig.color,
                                backgroundColor: task.completed ? typeConfig.color : 'transparent',
                              }}
                            >
                              {task.completed && <Check className="w-3 h-3" />}
                            </button>
                            <div className="flex-1">
                              <h3
                                className={`font-medium ${task.completed ? 'line-through opacity-60' : ''}`}
                                style={{ color: typeConfig.color }}
                              >
                                {task.title}
                              </h3>
                              {task.description && (
                                <p className="text-xs mt-1" style={{ color: typeConfig.color, opacity: 0.8 }}>
                                  {task.description}
                                </p>
                              )}
                            </div>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleDeleteTask(task.id);
                              }}
                              className="p-1 rounded hover:bg-red-100 text-red-500"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="h-8 border-b border-dotted border-gray-300"></div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="h-full" style={{ 
      backgroundColor: isDarkMode ? theme.dark.background || theme.dark.bg : theme.light.bg,
      fontFamily: 'Poppins, sans-serif'
    }}>
      <div className="p-1 h-full">
        {/* Header with top bar color */}
        <div 
          className="flex items-center justify-between mb-6 p-4 rounded-2xl shadow-lg"
          style={{ backgroundColor: currentTheme.topBar }}
        >
          <div className="flex items-center gap-4">
            <h1 className="text-2xl font-bold" style={{ color: currentTheme.text }}>
              Content Calendar
            </h1>
            <div className="flex items-center gap-2">
              <button
                onClick={() => navigateDate(-1)}
                className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                style={{ color: currentTheme.text }}
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <h2 className="text-lg font-semibold px-4 min-w-[200px] text-center" style={{ color: currentTheme.text }}>
                {view === 'month' && `${monthNames[currentDate.getMonth()]} ${currentDate.getFullYear()}`}
                {view === 'week' && `Week of ${currentDate.toLocaleDateString()}`}
                {view === 'today' && 'Today'}
              </h2>
              <button
                onClick={() => navigateDate(1)}
                className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                style={{ color: currentTheme.text }}
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="flex items-center gap-3">
           
              {[
                { id: 'today', label: 'Today', icon: Clock },
                { id: 'week', label: 'Weekly', icon: List },
                { id: 'month', label: 'Monthly', icon: Grid },
              ].map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => setView(id)}
                  className={`px-4 py-3 rounded-3xl text-sm font-bold transition-all duration-300 flex items-center gap-3 transform hover:scale-105 hover:shadow-lg`}
                  style={{
                    backgroundColor: view === id ? currentTheme.accent : 'transparent',
                    color: view === id ? 'white' : currentTheme.text,
                    boxShadow: view === id ? `0 8px 25px ${currentTheme.accent}40` : 'none'
                  }}
                >
                  <Icon className="w-5 h-5" />
                  {label}
                </button>
              ))}
            

           
            <button
              onClick={() => {
                setNewTask({
                  title: '',
                  description: '',
                  date: new Date(),
                  time: '09:00',
                  type: 'tutorial',
                  priority: 'medium',
                });
                setShowNewTaskModal(true);
              }}
              className="px-6 py-3 rounded-3xl text-white flex items-center gap-4 font-bold transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:scale-110 hover:brightness-110"
              style={{ 
                background: `linear-gradient(135deg, ${currentTheme.accent}, ${currentTheme.accent}cc)`,
                boxShadow: `0 10px 30px ${currentTheme.accent}50`
              }}
            >
              <Plus className="w-5 h-5" />
              New Task
            </button>
          </div>
        </div>

        <div className="h-[calc(100%-6rem)]">
          {view === 'month' && renderMonthView()}
          {view === 'week' && renderWeekView()}
          {view === 'today' && renderTodayView()}
        </div>
      </div>

      {/* Create Task Modal (for clicking dates) */}
      <AnimatePresence>
        {showCreateModal && (
          <div
            className="fixed inset-0 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            onClick={() => setShowCreateModal(false)}
          >
            <div
              className="rounded-3xl p-6 w-full max-w-lg shadow-2xl border-2 backdrop-blur-lg flex flex-col"
              style={{ 
                backgroundColor: '#10b981F8', // Changed to specified green color
                borderColor: '#10b981' + '30',
                boxShadow: `0 25px 50px #10b98120`,
                height: '600px'
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold" style={{ color: currentTheme.text }}>
                  {getCreateModalTitle()}
                </h3>
                <button 
                  onClick={() => setShowCreateModal(false)} 
                  className="p-3 rounded-full hover:bg-opacity-20 transition-all duration-300 transform hover:scale-110"
                  style={{ backgroundColor: currentTheme.textSecondary + '10' }}
                >
                  <X className="w-6 h-6" style={{ color: currentTheme.textSecondary }} />
                </button>
              </div>

              <div className="flex-1 flex flex-col justify-between">
                <div className="space-y-5">
                  <div>
                    <label className="block text-sm font-bold mb-2" style={{ color: currentTheme.text }}>
                      Title
                    </label>
                    <input
                      type="text"
                      value={newTask.title}
                      onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border-2 focus:outline-none focus:ring-4 transition-all duration-300"
                      style={{
                        backgroundColor: currentTheme.bg + '80',
                        borderColor: currentTheme.border,
                        color: currentTheme.text
                      }}
                      placeholder="Enter task title"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold mb-2" style={{ color: currentTheme.text }}>
                      Description
                    </label>
                    <textarea
                      value={newTask.description}
                      onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border-2 focus:outline-none focus:ring-4 resize-none transition-all duration-300"
                      style={{
                        backgroundColor: currentTheme.bg + '80',
                        borderColor: currentTheme.border,
                        color: currentTheme.text
                      }}
                      rows={3}
                      placeholder="Enter description"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-bold mb-2" style={{ color: currentTheme.text }}>
                        Time
                      </label>
                      <input
                        type="time"
                        value={newTask.time}
                        onChange={(e) => setNewTask({ ...newTask, time: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border-2 focus:outline-none focus:ring-4 transition-all duration-300"
                        style={{
                          backgroundColor: currentTheme.bg + '80',
                          borderColor: currentTheme.border,
                          color: currentTheme.text
                        }}
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-bold mb-2" style={{ color: currentTheme.text }}>
                        Priority
                      </label>
                      <select
                        value={newTask.priority}
                        onChange={(e) => setNewTask({ ...newTask, priority: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border-2 focus:outline-none focus:ring-4 transition-all duration-300"
                        style={{
                          backgroundColor: currentTheme.bg + '80',
                          borderColor: currentTheme.border,
                          color: currentTheme.text
                        }}
                      >
                        <option value="low">Low Priority</option>
                        <option value="medium">Medium Priority</option>
                        <option value="high">High Priority</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4 mt-6">
                  <button
                    onClick={() => setShowCreateModal(false)}
                    className="flex-1 py-4 rounded-xl border-2 font-bold transition-all duration-300 transform hover:scale-105"
                    style={{ 
                      borderColor: currentTheme.border, 
                      color: currentTheme.text,
                      backgroundColor: currentTheme.bg + '60'
                    }}
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleCreateTask}
                    className="flex-1 py-4 rounded-xl text-white font-bold transition-all duration-300 transform hover:scale-105 hover:brightness-110"
                    style={{ 
                      background: `linear-gradient(135deg, ${currentTheme.accent}, ${currentTheme.accent}dd)`,
                      boxShadow: `0 8px 20px ${currentTheme.accent}40`
                    }}
                  >
                    Create Task
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </AnimatePresence>

      {/* New Task Modal */}
      <AnimatePresence>
        {showNewTaskModal && (
          <div
            className="fixed inset-0 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            onClick={() => setShowNewTaskModal(false)}
          >
            <div
              className="rounded-3xl p-8 w-full h- max-w-lg shadow-2xl border-2 backdrop-blur-lg"
              style={{ 
                backgroundColor: currentTheme.cardBg + 'F8',
                borderColor: currentTheme.accent + '30',
                boxShadow: `0 25px 50px ${currentTheme.accent}20`,
                height: '650px'
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between md-1">
                <h3 className="text-2xl font-bold" style={{ color: currentTheme.text }}>
                  Create New Task
                </h3>
                <button 
                  onClick={() => setShowNewTaskModal(false)} 
                  className="p-3 rounded-full hover:bg-opacity-20 transition-all duration-300 transform hover:scale-110"
                  style={{ backgroundColor: currentTheme.textSecondary + '10' }}
                >
                  <X className="w-6 h-6" style={{ color: currentTheme.textSecondary }} />
                </button>
              </div>

              <div className="space-y-2">
                <div>
                  <label className="block text-sm font-bold mb-3" style={{ color: currentTheme.text }}>
                    Title
                  </label>
                  <input
                    type="text"
                    value={newTask.title}
                    onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                    className="w-full px-5 py-4 rounded-xl border-2 focus:outline-none focus:ring-4 transition-all duration-300"
                    style={{
                      backgroundColor: currentTheme.bg + '80',
                      borderColor: currentTheme.border,
                      color: currentTheme.text
                    }}
                    placeholder="Enter task title"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold mb-3" style={{ color: currentTheme.text }}>
                    Description
                  </label>
                  <textarea
                    value={newTask.description}
                    onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
                    className="w-full px-5 py-4 rounded-xl border-2 focus:outline-none focus:ring-4 resize-none transition-all duration-300"
                    style={{
                      backgroundColor: currentTheme.bg + '80',
                      borderColor: currentTheme.border,
                      color: currentTheme.text
                    }}
                    rows={2}
                    placeholder="Enter description"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold mb-3" style={{ color: currentTheme.text }}>
                    Date
                  </label>
                  <input
                    type="date"
                    value={newTask.date.toISOString().split('T')[0]}
                    onChange={(e) => setNewTask({ ...newTask, date: new Date(e.target.value) })}
                    className="w-full px-5 py-4 rounded-xl border-2 focus:outline-none focus:ring-4 transition-all duration-300"
                    style={{
                      backgroundColor: currentTheme.bg + '80',
                      borderColor: currentTheme.border,
                      color: currentTheme.text
                    }}
                  />
                </div>

<div className="grid grid-cols-2 gap-6">
  {/* Time */}
  <div>
    <label
      className="block text-sm font-bold mb-3"
      style={{ color: currentTheme.text }}
    >
      Time
    </label>
    <input
      type="time"
      value={newTask.time}
      onChange={(e) => setNewTask({ ...newTask, time: e.target.value })}
      className="w-full px-5 py-4 rounded-xl border-2 focus:outline-none focus:ring-4 transition-all duration-300"
      style={{
        backgroundColor: currentTheme.bg + "80",
        borderColor: currentTheme.border,
        color: currentTheme.text,
      }}
    />
  </div>

  {/* Priority */}
  <div>
    <label
      className="block text-sm font-bold mb-3"
      style={{ color: currentTheme.text }}
    >
      Priority
    </label>
    <select
      value={newTask.priority}
      onChange={(e) => setNewTask({ ...newTask, priority: e.target.value })}
      className="w-full px-5 py-4 rounded-xl border-2 focus:outline-none focus:ring-4 transition-all duration-300"
      style={{
        backgroundColor: currentTheme.bg + "80",
        borderColor: currentTheme.border,
        color: currentTheme.text,
      }}
    >
      <option value="low">Low Priority</option>
      <option value="medium">Medium Priority</option>
      <option value="high">High Priority</option>
    </select>
  </div>
</div>


                <div className="flex gap-4 pt-6">
                  <button
                    onClick={() => setShowNewTaskModal(false)}
                    className="flex-1 py-4 rounded-xl border-2 font-bold transition-all duration-300 transform hover:scale-105"
                    style={{ 
                      borderColor: currentTheme.border, 
                      color: currentTheme.text,
                      backgroundColor: currentTheme.bg + '60'
                    }}
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleCreateTask}
                    className="flex-1 py-4 rounded-xl text-white font-bold transition-all duration-300 transform hover:scale-105 hover:brightness-110"
                    style={{ 
                      background: `linear-gradient(135deg, ${currentTheme.accent}, ${currentTheme.accent}dd)`,
                      boxShadow: `0 8px 20px ${currentTheme.accent}40`
                    }}
                  >
                    Create Task
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </AnimatePresence>

      {/* Notes Modal */}
      <AnimatePresence>
        {showNotesModal && (
          <div
            className="fixed inset-0 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            onClick={() => setShowNotesModal(false)}
          >
            <div
              className="rounded-3xl p-8 w-full max-w-lg shadow-2xl border-2 backdrop-blur-lg"
              style={{ 
                backgroundColor: currentTheme.cardBg + 'F8',
                borderColor: currentTheme.accent + '30',
                boxShadow: `0 25px 50px ${currentTheme.accent}20`
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-2xl font-bold" style={{ color: currentTheme.text }}>
                  Notes
                </h3>
                <button 
                  onClick={() => setShowNotesModal(false)} 
                  className="p-3 rounded-full hover:bg-opacity-20 transition-all duration-300 transform hover:scale-110"
                  style={{ backgroundColor: currentTheme.textSecondary + '10' }}
                >
                  <X className="w-6 h-6" style={{ color: currentTheme.textSecondary }} />
                </button>
              </div>

              <div>
                <textarea
                  value={tempNotes}
                  onChange={(e) => setTempNotes(e.target.value)}
                  className="w-full px-5 py-4 rounded-xl border-2 focus:outline-none focus:ring-4 resize-none transition-all duration-300"
                  style={{
                    backgroundColor: currentTheme.bg + '80',
                    borderColor: currentTheme.border,
                    color: currentTheme.text
                  }}
                  rows={8}
                  placeholder="Write your notes here..."
                />
              </div>

              <div className="flex gap-4 pt-6">
                <button
                  onClick={() => {
                    setTempNotes(notes);
                    setShowNotesModal(false);
                  }}
                  className="flex-1 py-4 rounded-xl border-2 font-bold transition-all duration-300 transform hover:scale-105"
                  style={{ 
                    borderColor: currentTheme.border, 
                    color: currentTheme.text,
                    backgroundColor: currentTheme.bg + '60'
                  }}
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    setNotes(tempNotes);
                    setShowNotesModal(false);
                  }}
                  className="flex-1 py-4 rounded-xl text-white font-bold transition-all duration-300 transform hover:scale-105 hover:brightness-110"
                  style={{ 
                    background: `linear-gradient(135deg, ${currentTheme.accent}, ${currentTheme.accent}dd)`,
                    boxShadow: `0 8px 20px ${currentTheme.accent}40`
                  }}
                >
                  Save Notes
                </button>
              </div>
            </div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default TaskCalendar;