// 'use client';

// import React, { useState, useEffect } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';
// import { 
//   Plus,
//   Search,
//   CheckCircle2,
//   Circle,
//   Clock,
//   Edit3,
//   Trash2,
//   X,
//   Calendar,
//   Target,
//   Briefcase,
//   Star,
//   AlertCircle,
//   Tag,
//   Users,
//   MoreVertical,
//   Bell,
//   Flag
// } from 'lucide-react';

// const TaskDashboard = ({ isDarkMode = false, currentUser }) => {
//   // Load saved profile data and task state
//   const [profileData, setProfileData] = useState(null);

//   // Load profile data from storage
//   useEffect(() => {
//     if (typeof window === 'undefined') return;
    
//     try {
//       const savedProfileData = window.localStorage?.getItem('profileData');
//       if (savedProfileData) {
//         const parsedData = JSON.parse(savedProfileData);
//         setProfileData(parsedData);
//       }
//     } catch (error) {
//       console.log('Could not load profile data');
//     }
//   }, []);
//   // Load tasks from storage or use defaults
//   const [tasks, setTasks] = useState(() => {
//     if (typeof window === 'undefined') return [];
    
//     const defaultTasks = [
//       {
//         id: 1,
//         title: "Design Homepage Wireframe",
//         description: "Create wireframe for the new homepage design with modern layout and user-friendly interface",
//         status: "todo",
//         priority: "high",
//         dueDate: "2024-12-30",
//         tags: ["Design", "Wireframe", "Homepage", "UI/UX"],
//         assignees: ["John Doe", "Jane Smith"],
//         createdDate: "2024-12-20",
//         completed: false,
//         reminder: true
//       },
//       {
//         id: 2,
//         title: "Implement Authentication System",
//         description: "Set up NextAuth with database integration and user management",
//         status: "in-progress",
//         priority: "high",
//         dueDate: "2024-12-28",
//         tags: ["Development", "Auth", "Backend", "Security"],
//         assignees: ["Mike Johnson"],
//         createdDate: "2024-12-18",
//         completed: false,
//         reminder: false
//       },
//       {
//         id: 3,
//         title: "Create User Flow Documentation",
//         description: "Document the complete user journey and interactions across all platforms",
//         status: "completed",
//         priority: "medium",
//         dueDate: "2024-12-25",
//         tags: ["Documentation", "UX", "Research"],
//         assignees: ["Sarah Wilson"],
//         createdDate: "2024-12-15",
//         completed: true,
//         reminder: false
//       },
//       {
//         id: 4,
//         title: "Mobile App Testing",
//         description: "Comprehensive testing of mobile application across different devices",
//         status: "todo",
//         priority: "medium",
//         dueDate: "2025-01-05",
//         tags: ["Testing", "Mobile", "QA"],
//         assignees: ["Alex Chen", "Lisa Park"],
//         createdDate: "2024-12-22",
//         completed: false,
//         reminder: true
//       }
//     ];

//     try {
//       const savedTasks = window.sessionStorage?.getItem('taskDashboardTasks');
//       if (savedTasks) {
//         return JSON.parse(savedTasks);
//       }
//     } catch (error) {
//       console.log('Could not load saved tasks');
//     }
    
//     return defaultTasks;
//   });

//   const [showCreateModal, setShowCreateModal] = useState(false);
//   const [selectedTask, setSelectedTask] = useState(null);
//   const [editingTask, setEditingTask] = useState(null);
//   const [searchQuery, setSearchQuery] = useState('');
//   const [selectedFilter, setSelectedFilter] = useState('all');
//   const [draggedTask, setDraggedTask] = useState(null);
//   const [currentTime, setCurrentTime] = useState(new Date());
  
//   const [newTask, setNewTask] = useState({
//     title: '',
//     description: '',
//     priority: 'medium',
//     dueDate: '',
//     tags: [],
//     assignees: [],
//     reminder: false
//   });

//   const [editTask, setEditTask] = useState({
//     id: null,
//     title: '',
//     description: '',
//     priority: 'medium',
//     dueDate: '',
//     tags: [],
//     assignees: [],
//     reminder: false
//   });

//   // Save tasks whenever they change
//   useEffect(() => {
//     if (typeof window === 'undefined') return;
    
//     try {
//       window.sessionStorage?.setItem('taskDashboardTasks', JSON.stringify(tasks));
//     } catch (error) {
//       console.log('Could not save tasks');
//     }
//   }, [tasks]);

//   // Update time every minute
//   useEffect(() => {
//     const timer = setInterval(() => {
//       setCurrentTime(new Date());
//     }, 60000); // Update every minute

//     return () => clearInterval(timer);
//   }, []);

//   const theme = {
//     light: {
//       bg: '#f0fdf4',
//       cardBg: '#ffffff',
//       text: '#111827',
//       textSecondary: '#6b7280',
//       border: '#d1fae5',
//       accent: '#22c55e',
//       sidebar: '#10b981',
//       topBar: '#15803d',
//       success: '#10b981',
//       warning: '#f59e0b',
//       danger: '#ef4444',
//       hover: '#f1f5f9'
//     },
//     dark: {
//       bg: '#1f2937',
//       cardBg: '#374151',
//       text: '#f9fafb',
//       textSecondary: '#d1d5db',
//       border: '#4b5563',
//       accent: '#312e81',
//       sidebar: '#10b981',
//       topBar: '#22c55e',
//       success: '#10b981',
//       warning: '#f59e0b',
//       danger: '#ef4444',
//       hover: '#374151'
//     }
//   };

//   const currentTheme = isDarkMode ? theme.dark : theme.light;

//   // Get greeting based on current time
//   const getGreeting = () => {
//     const hour = currentTime.getHours();
//     if (hour < 12) return 'Good Morning';
//     if (hour < 17) return 'Good Afternoon';
//     return 'Good Evening';
//   };

//   // Get current time
//   const getCurrentTime = () => {
//     return currentTime.toLocaleTimeString('en-US', {
//       hour: 'numeric',
//       minute: '2-digit',
//       hour12: true
//     });
//   };

//   // Get first name from userName
//   const getFirstName = (fullName) => {
//     return fullName.split(' ')[0];
//   };

//   // Get user display name (same logic as Layout component)
//   const getUserDisplayName = () => {
//     if (profileData?.firstName && profileData?.lastName) {
//       return `${profileData.firstName} ${profileData.lastName}`;
//     }
//     return currentUser?.name || currentUser?.email?.split('@')[0] || 'User';
//   };

//   // Get first name only for greeting
//   const getUserFirstName = () => {
//     if (profileData?.firstName) {
//       return profileData.firstName;
//     }
//     const fullName = currentUser?.name || currentUser?.email?.split('@')[0] || 'User';
//     return getFirstName(fullName);
//   };

//   const statusColumns = [
//     { 
//       id: 'todo', 
//       title: 'To Do', 
//       color: '#64748b', 
//       bgColor: '#f1f5f9',
//       icon: Circle,
//       count: tasks.filter(t => t.status === 'todo').length 
//     },
//     { 
//       id: 'in-progress', 
//       title: 'In Progress', 
//       color: '#f59e0b', 
//       bgColor: '#fef3c7',
//       icon: Clock,
//       count: tasks.filter(t => t.status === 'in-progress').length 
//     },
//     { 
//       id: 'completed', 
//       title: 'Completed', 
//       color: '#10b981', 
//       bgColor: '#ecfdf5',
//       icon: CheckCircle2,
//       count: tasks.filter(t => t.status === 'completed').length 
//     }
//   ];

//   const priorityConfig = {
//     high: { color: '#ef4444', bg: '#fef2f2', icon: AlertCircle, label: 'High' },
//     medium: { color: '#f59e0b', bg: '#fef3c7', icon: Flag, label: 'Medium' },
//     low: { color: '#10b981', bg: '#ecfdf5', icon: Target, label: 'Low' }
//   };

//   const predefinedTags = [
//     { id: 'design', name: 'Design', color: '#8b5cf6', bg: '#f3e8ff' },
//     { id: 'development', name: 'Development', color: '#3b82f6', bg: '#dbeafe' },
//     { id: 'testing', name: 'Testing', color: '#ef4444', bg: '#fef2f2' },
//     { id: 'research', name: 'Research', color: '#10b981', bg: '#ecfdf5' },
//     { id: 'documentation', name: 'Documentation', color: '#f59e0b', bg: '#fef3c7' },
//     { id: 'ui-ux', name: 'UI/UX', color: '#ec4899', bg: '#fdf2f8' },
//     { id: 'backend', name: 'Backend', color: '#6b7280', bg: '#f9fafb' },
//     { id: 'frontend', name: 'Frontend', color: '#06b6d4', bg: '#ecfeff' }
//   ];

//   const getTagConfig = (tagName) => {
//     const predefinedTag = predefinedTags.find(tag => 
//       tag.name.toLowerCase() === tagName.toLowerCase()
//     );
//     if (predefinedTag) return predefinedTag;
    
//     // Generate color for custom tags
//     const colors = ['#8b5cf6', '#3b82f6', '#ef4444', '#10b981', '#f59e0b', '#ec4899'];
//     const colorIndex = tagName.length % colors.length;
//     return {
//       id: tagName.toLowerCase(),
//       name: tagName,
//       color: colors[colorIndex],
//       bg: colors[colorIndex] + '20'
//     };
//   };

//   const toggleTaskComplete = (taskId) => {
//     setTasks(prevTasks => prevTasks.map(task => 
//       task.id === taskId 
//         ? { ...task, completed: !task.completed, status: task.completed ? 'todo' : 'completed' }
//         : task
//     ));
//   };

//   const deleteTask = (taskId) => {
//     setTasks(prevTasks => prevTasks.filter(task => task.id !== taskId));
//     if (selectedTask && selectedTask.id === taskId) {
//       setSelectedTask(null);
//     }
//   };

//   const updateTaskStatus = (taskId, newStatus) => {
//     setTasks(prevTasks => prevTasks.map(task => 
//       task.id === taskId 
//         ? { ...task, status: newStatus, completed: newStatus === 'completed' }
//         : task
//     ));
//   };

//   const filteredTasks = tasks.filter(task => {
//     const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
//                          task.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
//                          task.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
//     const matchesFilter = selectedFilter === 'all' || task.status === selectedFilter;
//     return matchesSearch && matchesFilter;
//   });

//   const handleCreateTask = () => {
//     if (!newTask.title.trim()) return;
    
//     const task = {
//       ...newTask,
//       id: Date.now(),
//       status: 'todo',
//       createdDate: new Date().toISOString(),
//       completed: false,
//       assignees: newTask.assignees.length > 0 ? newTask.assignees : ['You']
//     };
    
//     setTasks(prevTasks => [...prevTasks, task]);
//     setShowCreateModal(false);
//     setNewTask({ 
//       title: '', 
//       description: '', 
//       priority: 'medium', 
//       dueDate: '', 
//       tags: [], 
//       assignees: [], 
//       reminder: false 
//     });
//   };

//   const handleUpdateTask = () => {
//     if (!editTask.title.trim()) return;
    
//     setTasks(prevTasks => prevTasks.map(task => 
//       task.id === editTask.id ? { ...task, ...editTask } : task
//     ));
//     setEditingTask(null);
//     setEditTask({ 
//       id: null, 
//       title: '', 
//       description: '', 
//       priority: 'medium', 
//       dueDate: '', 
//       tags: [], 
//       assignees: [], 
//       reminder: false 
//     });
//   };

//   const startEditingTask = (task) => {
//     setEditTask({ ...task });
//     setEditingTask(task);
//   };

//   const addTagToTask = (taskData, tagName) => {
//     if (tagName.trim() && !taskData.tags.includes(tagName.trim())) {
//       return { ...taskData, tags: [...taskData.tags, tagName.trim()] };
//     }
//     return taskData;
//   };

//   const removeTagFromTask = (taskData, tagToRemove) => {
//     return { ...taskData, tags: taskData.tags.filter(tag => tag !== tagToRemove) };
//   };

//   // Drag and Drop handlers
//   const handleDragStart = (e, task) => {
//     setDraggedTask(task);
//     e.dataTransfer.effectAllowed = 'move';
//   };

//   const handleDragOver = (e) => {
//     e.preventDefault();
//     e.dataTransfer.dropEffect = 'move';
//   };

//   const handleDrop = (e, targetStatus) => {
//     e.preventDefault();
//     if (draggedTask && draggedTask.status !== targetStatus) {
//       updateTaskStatus(draggedTask.id, targetStatus);
//     }
//     setDraggedTask(null);
//   };

//   const TaskCard = ({ task }) => {
//     const priorityInfo = priorityConfig[task.priority];
//     const PriorityIcon = priorityInfo.icon;
    
//     return (
//       <motion.div
//         layout
//         initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         exit={{ opacity: 0, y: -20 }}
//         whileHover={{ y: -2, scale: 1.02 }}
//         draggable
//         onDragStart={(e) => handleDragStart(e, task)}
//         className="p-5 rounded-2xl border transition-all duration-300 cursor-grab active:cursor-grabbing hover:shadow-lg group"
//         style={{ 
//           backgroundColor: currentTheme.cardBg,
//           borderColor: currentTheme.border,
//           boxShadow: isDarkMode ? '0 4px 15px rgba(49, 46, 129, 0.1)' : '0 4px 15px rgba(34, 197, 94, 0.1)'
//         }}
//       >
//         {/* Header */}
//         <div className="flex items-start justify-between mb-4">
//           <div className="flex items-center gap-3">
//             <motion.button
//               whileHover={{ scale: 1.1 }}
//               whileTap={{ scale: 0.9 }}
//               onClick={() => toggleTaskComplete(task.id)}
//               className="transition-colors"
//             >
//               {task.completed ? 
//                 <CheckCircle2 className="w-6 h-6 text-green-500" /> :
//                 <Circle className="w-6 h-6" style={{ color: currentTheme.textSecondary }} />
//               }
//             </motion.button>
            
//             <div className="flex items-center gap-2">
//               <PriorityIcon 
//                 className="w-4 h-4" 
//                 style={{ color: priorityInfo.color }} 
//               />
//               {task.reminder && (
//                 <Bell className="w-4 h-4 text-amber-500" />
//               )}
//             </div>
//           </div>

//           <div className="opacity-0 group-hover:opacity-100 transition-opacity flex gap-2">
//             <motion.button
//               whileHover={{ scale: 1.1 }}
//               whileTap={{ scale: 0.9 }}
//               onClick={() => startEditingTask(task)}
//               className="p-2 rounded-lg hover:bg-blue-50 transition-colors"
//             >
//               <Edit3 className="w-4 h-4 text-blue-500" />
//             </motion.button>
//             <motion.button
//               whileHover={{ scale: 1.1 }}
//               whileTap={{ scale: 0.9 }}
//               onClick={() => deleteTask(task.id)}
//               className="p-2 rounded-lg hover:bg-red-50 transition-colors"
//             >
//               <Trash2 className="w-4 h-4 text-red-500" />
//             </motion.button>
//           </div>
//         </div>

//         {/* Content */}
//         <div className="mb-4">
//           <h3 
//             className={`font-semibold mb-2 text-lg leading-tight ${task.completed ? 'line-through opacity-60' : ''}`}
//             style={{ color: task.completed ? currentTheme.textSecondary : currentTheme.text }}
//           >
//             {task.title}
//           </h3>
          
//           <p className="text-sm leading-relaxed" style={{ color: currentTheme.textSecondary }}>
//             {task.description}
//           </p>
//         </div>

//         {/* Tags */}
//         <div className="flex flex-wrap gap-2 mb-4">
//           {task.tags.map((tagName, index) => {
//             const tagConfig = getTagConfig(tagName);
//             return (
//               <motion.span
//                 key={index}
//                 initial={{ scale: 0 }}
//                 animate={{ scale: 1 }}
//                 className="px-3 py-1 text-xs font-medium rounded-full border"
//                 style={{ 
//                   backgroundColor: tagConfig.bg,
//                   color: tagConfig.color,
//                   borderColor: tagConfig.color + '30'
//                 }}
//               >
//                 {tagConfig.name}
//               </motion.span>
//             );
//           })}
//         </div>

//         {/* Footer */}
//         <div className="flex items-center justify-between text-sm">
//           <div className="flex items-center gap-2" style={{ color: currentTheme.textSecondary }}>
//             <Calendar className="w-4 h-4" />
//             <span>{new Date(task.dueDate).toLocaleDateString()}</span>
//           </div>
          
//           <div className="flex -space-x-2">
//             {task.assignees.slice(0, 3).map((assignee, index) => (
//               <motion.div
//                 key={index}
//                 initial={{ scale: 0 }}
//                 animate={{ scale: 1 }}
//                 transition={{ delay: index * 0.1 }}
//                 className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 shadow-sm"
//                 style={{ 
//                   backgroundColor: currentTheme.accent,
//                   color: 'white',
//                   borderColor: currentTheme.cardBg
//                 }}
//               >
//                 {assignee.charAt(0).toUpperCase()}
//               </motion.div>
//             ))}
//             {task.assignees.length > 3 && (
//               <div
//                 className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 shadow-sm"
//                 style={{ 
//                   backgroundColor: currentTheme.textSecondary,
//                   color: 'white',
//                   borderColor: currentTheme.cardBg
//                 }}
//               >
//                 +{task.assignees.length - 3}
//               </div>
//             )}
//           </div>
//         </div>
//       </motion.div>
//     );
//   };

//   const TaskModal = ({ isOpen, onClose, task, isEditing = false }) => {
//     const currentTask = isEditing ? editTask : newTask;
//     const setCurrentTask = isEditing ? setEditTask : setNewTask;
//     const handleSubmit = isEditing ? handleUpdateTask : handleCreateTask;
    
//     const [tagInput, setTagInput] = useState('');

//     const handleAddTag = () => {
//       if (tagInput.trim()) {
//         setCurrentTask(addTagToTask(currentTask, tagInput));
//         setTagInput('');
//       }
//     };

//     const handleKeyPress = (e) => {
//       if (e.key === 'Enter') {
//         e.preventDefault();
//         handleAddTag();
//       }
//     };

//     return (
//       <AnimatePresence>
//         {isOpen && (
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
//             onClick={onClose}
//           >
//             <motion.div
//               initial={{ scale: 0.9, opacity: 0 }}
//               animate={{ scale: 1, opacity: 1 }}
//               exit={{ scale: 0.9, opacity: 0 }}
//               className="rounded-3xl p-8 w-full max-w-2xl max-h-[90vh] overflow-y-auto"
//               style={{ 
//                 backgroundColor: isDarkMode ? '#312e81' : '#22c55e',
//                 boxShadow: isDarkMode ? '0 25px 50px rgba(49, 46, 129, 0.4)' : '0 25px 50px rgba(34, 197, 94, 0.4)'
//               }}
//               onClick={(e) => e.stopPropagation()}
//             >
//               <div className="flex items-center justify-between mb-8">
//                 <h2 className="text-2xl font-bold text-white">
//                   {isEditing ? 'Edit Task' : 'Create New Task'}
//                 </h2>
//                 <motion.button
//                   whileHover={{ scale: 1.1, rotate: 90 }}
//                   whileTap={{ scale: 0.9 }}
//                   onClick={onClose}
//                   className="p-2 rounded-full hover:bg-white/10 transition-colors"
//                 >
//                   <X className="w-6 h-6 text-white" />
//                 </motion.button>
//               </div>
              
//               <div className="space-y-6">
//                 {/* Title */}
//                 <div>
//                   <label className="block text-sm font-semibold mb-3 text-white">
//                     Task Title
//                   </label>
//                   <input
//                     type="text"
//                     value={currentTask.title}
//                     onChange={(e) => setCurrentTask({...currentTask, title: e.target.value})}
//                     className="w-full p-4 rounded-xl border-0 focus:outline-none focus:ring-2 focus:ring-white/20 text-lg"
//                     style={{ 
//                       backgroundColor: 'rgba(255, 255, 255, 0.15)',
//                       color: 'white',
//                       backdropFilter: 'blur(10px)'
//                     }}
//                     placeholder="Enter a descriptive task title..."
//                   />
//                 </div>

//                 {/* Description */}
//                 <div>
//                   <label className="block text-sm font-semibold mb-3 text-white">
//                     Description
//                   </label>
//                   <textarea
//                     value={currentTask.description}
//                     onChange={(e) => setCurrentTask({...currentTask, description: e.target.value})}
//                     className="w-full p-4 rounded-xl border-0 focus:outline-none focus:ring-2 focus:ring-white/20 h-32 resize-none"
//                     style={{ 
//                       backgroundColor: 'rgba(255, 255, 255, 0.15)',
//                       color: 'white',
//                       backdropFilter: 'blur(10px)'
//                     }}
//                     placeholder="Provide detailed task description..."
//                   />
//                 </div>

//                 {/* Priority and Due Date */}
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                   <div>
//                     <label className="block text-sm font-semibold mb-3 text-white">
//                       Priority Level
//                     </label>
//                     <select
//                       value={currentTask.priority}
//                       onChange={(e) => setCurrentTask({...currentTask, priority: e.target.value})}
//                       className="w-full p-4 rounded-xl border-0 focus:outline-none"
//                       style={{ 
//                         backgroundColor: 'rgba(255, 255, 255, 0.15)',
//                         color: 'white',
//                         backdropFilter: 'blur(10px)'
//                       }}
//                     >
//                       <option value="low" style={{ backgroundColor: isDarkMode ? '#312e81' : '#22c55e', color: 'white' }}>🟢 Low Priority</option>
//                       <option value="medium" style={{ backgroundColor: isDarkMode ? '#312e81' : '#22c55e', color: 'white' }}>🟡 Medium Priority</option>
//                       <option value="high" style={{ backgroundColor: isDarkMode ? '#312e81' : '#22c55e', color: 'white' }}>🔴 High Priority</option>
//                     </select>
//                   </div>

//                   <div>
//                     <label className="block text-sm font-semibold mb-3 text-white">
//                       Due Date
//                     </label>
//                     <input
//                       type="date"
//                       value={currentTask.dueDate}
//                       onChange={(e) => setCurrentTask({...currentTask, dueDate: e.target.value})}
//                       className="w-full p-4 rounded-xl border-0 focus:outline-none"
//                       style={{ 
//                         backgroundColor: 'rgba(255, 255, 255, 0.15)',
//                         color: 'white',
//                         backdropFilter: 'blur(10px)'
//                       }}
//                     />
//                   </div>
//                 </div>

//                 {/* Tags Section */}
//                 <div>
//                   <label className="block text-sm font-semibold mb-3 text-white">
//                     Tags & Labels
//                   </label>
                  
//                   {/* Current Tags */}
//                   <div className="flex flex-wrap gap-2 mb-4">
//                     {currentTask.tags.map((tagName, index) => {
//                       const tagConfig = getTagConfig(tagName);
//                       return (
//                         <motion.span
//                           key={index}
//                           initial={{ scale: 0 }}
//                           animate={{ scale: 1 }}
//                           className="px-3 py-2 text-sm font-medium rounded-full border flex items-center gap-2"
//                           style={{ 
//                             backgroundColor: 'rgba(255, 255, 255, 0.2)',
//                             color: 'white',
//                             borderColor: 'rgba(255, 255, 255, 0.3)'
//                           }}
//                         >
//                           <Tag className="w-3 h-3" />
//                           {tagConfig.name}
//                           <button
//                             onClick={() => setCurrentTask(removeTagFromTask(currentTask, tagName))}
//                             className="ml-1 hover:text-red-300 transition-colors"
//                           >
//                             <X className="w-3 h-3" />
//                           </button>
//                         </motion.span>
//                       );
//                     })}
//                   </div>

//                   {/* Add Tag Input */}
//                   <div className="flex gap-2">
//                     <input
//                       type="text"
//                       value={tagInput}
//                       onChange={(e) => setTagInput(e.target.value)}
//                       onKeyPress={handleKeyPress}
//                       className="flex-1 p-3 rounded-lg border-0 focus:outline-none"
//                       style={{ 
//                         backgroundColor: 'rgba(255, 255, 255, 0.15)',
//                         color: 'white',
//                         backdropFilter: 'blur(10px)'
//                       }}
//                       placeholder="Add new tag..."
//                     />
//                     <motion.button
//                       whileHover={{ scale: 1.05 }}
//                       whileTap={{ scale: 0.95 }}
//                       onClick={handleAddTag}
//                       className="px-4 py-3 rounded-lg font-medium"
//                       style={{ 
//                         backgroundColor: 'rgba(255, 255, 255, 0.2)',
//                         color: 'white',
//                         border: '1px solid rgba(255, 255, 255, 0.3)'
//                       }}
//                     >
//                       <Plus className="w-4 h-4" />
//                     </motion.button>
//                   </div>

//                   {/* Predefined Tags */}
//                   <div className="mt-4">
//                     <p className="text-xs text-white/70 mb-2">Quick Add:</p>
//                     <div className="flex flex-wrap gap-2">
//                       {predefinedTags.map(tag => (
//                         <motion.button
//                           key={tag.id}
//                           whileHover={{ scale: 1.05 }}
//                           whileTap={{ scale: 0.95 }}
//                           onClick={() => setCurrentTask(addTagToTask(currentTask, tag.name))}
//                           className="px-3 py-1 text-xs rounded-full border opacity-70 hover:opacity-100 transition-opacity"
//                           style={{ 
//                             backgroundColor: 'rgba(255, 255, 255, 0.1)',
//                             color: 'white',
//                             borderColor: 'rgba(255, 255, 255, 0.2)'
//                           }}
//                         >
//                           {tag.name}
//                         </motion.button>
//                       ))}
//                     </div>
//                   </div>
//                 </div>

//                 {/* Reminder Toggle */}
//                 <div className="flex items-center gap-3">
//                   <input
//                     type="checkbox"
//                     id="reminder"
//                     checked={currentTask.reminder}
//                     onChange={(e) => setCurrentTask({...currentTask, reminder: e.target.checked})}
//                     className="w-5 h-5 rounded"
//                   />
//                   <label htmlFor="reminder" className="text-white font-medium">
//                     Set reminder for this task
//                   </label>
//                 </div>

//                 {/* Action Buttons */}
//                 <div className="flex gap-4 pt-6">
//                   <motion.button
//                     whileHover={{ scale: 1.02 }}
//                     whileTap={{ scale: 0.98 }}
//                     onClick={handleSubmit}
//                     className="flex-1 py-4 rounded-xl font-semibold text-lg"
//                     style={{ 
//                       backgroundColor: 'rgba(255, 255, 255, 0.25)',
//                       color: 'white',
//                       border: '2px solid rgba(255, 255, 255, 0.3)',
//                       backdropFilter: 'blur(10px)'
//                     }}
//                   >
//                     {isEditing ? 'Update Task' : 'Create Task'}
//                   </motion.button>
//                   <motion.button
//                     whileHover={{ scale: 1.02 }}
//                     whileTap={{ scale: 0.98 }}
//                     onClick={onClose}
//                     className="px-8 py-4 rounded-xl font-semibold"
//                     style={{ 
//                       border: '2px solid rgba(255, 255, 255, 0.3)',
//                       color: 'white'
//                     }}
//                   >
//                     Cancel
//                   </motion.button>
//                 </div>
//               </div>
//             </motion.div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     );
//   };

//   return (
//     <div className="min-h-screen p-6" style={{ backgroundColor: currentTheme.bg }}>
//       {/* Header */}
//       <div className="flex items-center justify-between mb-8">
//         <div>
//           <h1 className="text-3xl font-bold mb-2" style={{ color: currentTheme.text }}>
//             {getGreeting()}, {getUserFirstName()}!
//           </h1>
//           <div className="flex items-center gap-3">
//             <p className="text-lg" style={{ color: currentTheme.textSecondary }}>
//               {new Date().toLocaleDateString('en-US', { 
//                 weekday: 'long', 
//                 year: 'numeric', 
//                 month: 'long', 
//                 day: 'numeric' 
//               })}
//             </p>
//             <div className="w-1 h-1 rounded-full" style={{ backgroundColor: currentTheme.textSecondary }}></div>
//             <p className="text-lg font-semibold" style={{ color: currentTheme.accent }}>
//               {getCurrentTime()}
//             </p>
//           </div>
//         </div>

//         <motion.button
//           whileHover={{ scale: 1.05 }}
//           whileTap={{ scale: 0.95 }}
//           onClick={() => setShowCreateModal(true)}
//           className="px-6 py-3 rounded-2xl text-white font-semibold flex items-center gap-3 shadow-xl"
//           style={{ 
//             background: `linear-gradient(135deg, ${currentTheme.accent}, ${currentTheme.accent}dd)`,
//             boxShadow: isDarkMode ? '0 10px 30px rgba(49, 46, 129, 0.3)' : '0 10px 30px rgba(34, 197, 94, 0.3)'
//           }}
//         >
//           <Plus className="w-5 h-5" />
//           Create Task
//         </motion.button>
//       </div>

//       {/* Stats Cards */}
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
//         {[
//           { title: 'Total Tasks', value: tasks.length, color: currentTheme.accent, icon: Briefcase },
//           { title: 'In Progress', value: tasks.filter(t => t.status === 'in-progress').length, color: currentTheme.warning, icon: Clock },
//           { title: 'Completed', value: tasks.filter(t => t.status === 'completed').length, color: currentTheme.success, icon: CheckCircle2 }
//         ].map((stat, index) => {
//           const StatIcon = stat.icon;
//           return (
//             <motion.div
//               key={stat.title}
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ delay: index * 0.1 }}
//               className="p-6 rounded-2xl border relative overflow-hidden"
//               style={{ 
//                 backgroundColor: currentTheme.cardBg, 
//                 borderColor: currentTheme.border,
//                 boxShadow: isDarkMode ? '0 8px 25px rgba(49, 46, 129, 0.1)' : '0 8px 25px rgba(34, 197, 94, 0.1)'
//               }}
//             >
//               <div className="flex items-center justify-between relative z-10">
//                 <div>
//                   <p className="text-sm font-medium mb-1" style={{ color: currentTheme.textSecondary }}>
//                     {stat.title}
//                   </p>
//                   <h3 className="text-3xl font-bold" style={{ color: currentTheme.text }}>
//                     {stat.value}
//                   </h3>
//                 </div>
//                 <div 
//                   className="w-16 h-16 rounded-2xl flex items-center justify-center"
//                   style={{ backgroundColor: stat.color + '20' }}
//                 >
//                   <StatIcon className="w-8 h-8" style={{ color: stat.color }} />
//                 </div>
//               </div>
              
//               {/* Background decoration */}
//               <div 
//                 className="absolute -bottom-4 -right-4 w-24 h-24 rounded-full opacity-5"
//                 style={{ backgroundColor: stat.color }}
//               />
//             </motion.div>
//           );
//         })}
//       </div>

//       {/* Search and Filters */}
//       <div className="flex flex-col md:flex-row gap-4 mb-8">
//         <div className="flex-1 relative">
//           <Search className="w-5 h-5 absolute left-4 top-1/2 transform -translate-y-1/2" style={{ color: currentTheme.textSecondary }} />
//           <input
//             type="text"
//             placeholder="Search tasks, descriptions, or tags..."
//             value={searchQuery}
//             onChange={(e) => setSearchQuery(e.target.value)}
//             className="w-full pl-12 pr-4 py-4 rounded-2xl border-2 focus:outline-none focus:ring-4 transition-all text-lg"
//             style={{ 
//               backgroundColor: currentTheme.cardBg,
//               borderColor: currentTheme.border,
//               color: currentTheme.text,
//               focusRingColor: currentTheme.accent + '20'
//             }}
//           />
//         </div>

//         <div className="flex gap-3">
//           <select
//             value={selectedFilter}
//             onChange={(e) => setSelectedFilter(e.target.value)}
//             className="px-6 py-4 rounded-2xl border-2 focus:outline-none font-medium min-w-[150px]"
//             style={{ 
//               backgroundColor: currentTheme.cardBg,
//               borderColor: currentTheme.border,
//               color: currentTheme.text
//             }}
//           >
//             <option value="all">All Tasks</option>
//             <option value="todo">To Do</option>
//             <option value="in-progress">In Progress</option>
//             <option value="completed">Completed</option>
//           </select>

//           <motion.button
//             whileHover={{ scale: 1.05 }}
//             className="px-6 py-4 rounded-2xl border-2 font-medium"
//             style={{ 
//               backgroundColor: currentTheme.cardBg,
//               borderColor: currentTheme.border,
//               color: currentTheme.textSecondary
//             }}
//           >
//             <MoreVertical className="w-5 h-5" />
//           </motion.button>
//         </div>
//       </div>

//       {/* Task Columns */}
//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
//         {statusColumns.map(column => {
//           const ColumnIcon = column.icon;
//           return (
//             <div key={column.id} className="space-y-4">
//               {/* Column Header */}
//               <div 
//                 className="flex items-center justify-between p-4 rounded-2xl"
//                 style={{ backgroundColor: column.bgColor }}
//               >
//                 <div className="flex items-center gap-3">
//                   <ColumnIcon className="w-5 h-5" style={{ color: column.color }} />
//                   <h2 className="font-bold text-lg" style={{ color: column.color }}>
//                     {column.title}
//                   </h2>
//                   <motion.span 
//                     initial={{ scale: 0 }}
//                     animate={{ scale: 1 }}
//                     className="px-3 py-1 text-sm font-bold rounded-full"
//                     style={{ 
//                       backgroundColor: column.color,
//                       color: 'white'
//                     }}
//                   >
//                     {column.count}
//                   </motion.span>
//                 </div>
//                 <motion.button
//                   whileHover={{ scale: 1.1 }}
//                   whileTap={{ scale: 0.9 }}
//                   onClick={() => setShowCreateModal(true)}
//                   className="p-2 rounded-lg hover:bg-white/20 transition-colors"
//                 >
//                   <Plus className="w-5 h-5" style={{ color: column.color }} />
//                 </motion.button>
//               </div>

//               {/* Drop Zone */}
//               <div
//                 className="min-h-[500px] p-2 rounded-2xl border-2 border-dashed transition-all duration-300"
//                 style={{ 
//                   borderColor: draggedTask ? column.color : currentTheme.border + '60',
//                   backgroundColor: draggedTask ? column.bgColor + '30' : 'transparent'
//                 }}
//                 onDragOver={handleDragOver}
//                 onDrop={(e) => handleDrop(e, column.id)}
//               >
//                 <div className="space-y-4">
//                   <AnimatePresence>
//                     {filteredTasks
//                       .filter(task => task.status === column.id)
//                       .map(task => (
//                         <TaskCard key={task.id} task={task} />
//                       ))}
//                   </AnimatePresence>
//                 </div>

//                 {/* Empty State */}
//                 {filteredTasks.filter(task => task.status === column.id).length === 0 && (
//                   <div className="flex flex-col items-center justify-center py-16 text-center">
//                     <ColumnIcon className="w-16 h-16 mb-4 opacity-30" style={{ color: column.color }} />
//                     <p className="text-lg font-medium opacity-60" style={{ color: currentTheme.textSecondary }}>
//                       No {column.title.toLowerCase()} tasks
//                     </p>
//                     <p className="text-sm opacity-40" style={{ color: currentTheme.textSecondary }}>
//                       Drag tasks here or create new ones
//                     </p>
//                   </div>
//                 )}
//               </div>
//             </div>
//           );
//         })}
//       </div>

//       {/* Modals */}
//       <TaskModal
//         isOpen={showCreateModal}
//         onClose={() => setShowCreateModal(false)}
//         isEditing={false}
//       />

//       <TaskModal
//         isOpen={!!editingTask}
//         onClose={() => {
//           setEditingTask(null);
//           setEditTask({ 
//             id: null, 
//             title: '', 
//             description: '', 
//             priority: 'medium', 
//             dueDate: '', 
//             tags: [], 
//             assignees: [], 
//             reminder: false 
//           });
//         }}
//         task={editingTask}
//         isEditing={true}
//       />
//     </div>
//   );
// };

// export default TaskDashboard;














'use client';

import React, { useState, useEffect } from 'react';
import { 
  Plus,
  Search,
  CheckCircle2,
  Circle,
  Clock,
  Edit3,
  Trash2,
  X,
  Calendar,
  Target,
  Briefcase,
  Star,
  AlertCircle,
  Tag,
  Users,
  MoreVertical,
  Bell,
  Flag
} from 'lucide-react';

const TaskDashboard = ({ isDarkMode = false, currentUser = {} }) => {
  const [profileData, setProfileData] = useState(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    try {
      const savedProfileData = window.localStorage?.getItem('profileData');
      if (savedProfileData) {
        const parsedData = JSON.parse(savedProfileData);
        setProfileData(parsedData);
      }
    } catch (error) {
      console.log('Could not load profile data');
    }
  }, []);

  const [tasks, setTasks] = useState(() => {
    if (typeof window === 'undefined') return [];
    
    const defaultTasks = [
      {
        id: 1,
        title: "Design Homepage Wireframe",
        description: "Create wireframe for the new homepage design with modern layout and user-friendly interface",
        status: "todo",
        priority: "high",
        dueDate: "2024-12-30",
        tags: ["Design", "Wireframe", "Homepage", "UI/UX"],
        assignees: ["John Doe", "Jane Smith"],
        createdDate: "2024-12-20",
        completed: false,
        reminder: true
      },
      {
        id: 2,
        title: "Implement Authentication System",
        description: "Set up NextAuth with database integration and user management",
        status: "in-progress",
        priority: "high",
        dueDate: "2024-12-28",
        tags: ["Development", "Auth", "Backend", "Security"],
        assignees: ["Mike Johnson"],
        createdDate: "2024-12-18",
        completed: false,
        reminder: false
      },
      {
        id: 3,
        title: "Create User Flow Documentation",
        description: "Document the complete user journey and interactions across all platforms",
        status: "completed",
        priority: "medium",
        dueDate: "2024-12-25",
        tags: ["Documentation", "UX", "Research"],
        assignees: ["Sarah Wilson"],
        createdDate: "2024-12-15",
        completed: true,
        reminder: false
      },
      {
        id: 4,
        title: "Mobile App Testing",
        description: "Comprehensive testing of mobile application across different devices",
        status: "todo",
        priority: "medium",
        dueDate: "2025-01-05",
        tags: ["Testing", "Mobile", "QA"],
        assignees: ["Alex Chen", "Lisa Park"],
        createdDate: "2024-12-22",
        completed: false,
        reminder: true
      }
    ];

    try {
      const savedTasks = window.sessionStorage?.getItem('taskDashboardTasks');
      if (savedTasks) {
        return JSON.parse(savedTasks);
      }
    } catch (error) {
      console.log('Could not load saved tasks');
    }
    
    return defaultTasks;
  });

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const [editingTask, setEditingTask] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [draggedTask, setDraggedTask] = useState(null);
  const [dragOverColumn, setDragOverColumn] = useState(null);
  const [currentTime, setCurrentTime] = useState(new Date());
  
  const tagColors = [
    { name: 'Purple', value: '#8b5cf6', bg: '#f3e8ff' },
    { name: 'Blue', value: '#3b82f6', bg: '#dbeafe' },
    { name: 'Green', value: '#10b981', bg: '#ecfdf5' },
    { name: 'Yellow', value: '#f59e0b', bg: '#fef3c7' },
    { name: 'Red', value: '#ef4444', bg: '#fef2f2' },
    { name: 'Pink', value: '#ec4899', bg: '#fdf2f8' },
    { name: 'Gray', value: '#6b7280', bg: '#f9fafb' },
    { name: 'Cyan', value: '#06b6d4', bg: '#ecfeff' },
    { name: 'Indigo', value: '#6366f1', bg: '#eef2ff' },
    { name: 'Orange', value: '#f97316', bg: '#fff7ed' }
  ];
  
  const [newTask, setNewTask] = useState({
    title: '',
    description: '',
    priority: 'medium',
    dueDate: '',
    tags: [],
    assignees: [],
    reminder: false
  });

  const [editTask, setEditTask] = useState({
    id: null,
    title: '',
    description: '',
    priority: 'medium',
    dueDate: '',
    tags: [],
    assignees: [],
    reminder: false
  });

  const [newTagInput, setNewTagInput] = useState('');
  const [selectedTagColor, setSelectedTagColor] = useState('#8b5cf6');

  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    try {
      window.sessionStorage?.setItem('taskDashboardTasks', JSON.stringify(tasks));
    } catch (error) {
      console.log('Could not save tasks');
    }
  }, [tasks]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000);

    return () => clearInterval(timer);
  }, []);

  const theme = {
    light: {
      bg: '#f0fdf4',
      cardBg: '#ffffff',
      text: '#111827',
      textSecondary: '#6b7280',
      border: '#d1fae5',
      accent: '#22c55e',
      sidebar: '#10b981',
      topBar: '#15803d',
      success: '#10b981',
      warning: '#f59e0b',
      danger: '#ef4444',
      hover: '#f1f5f9'
    },
    dark: {
      bg: '#1f2937',
      cardBg: '#374151',
      text: '#f9fafb',
      textSecondary: '#d1d5db',
      border: '#4b5563',
      accent: '#312e81',
      sidebar: '#10b981',
      topBar: '#22c55e',
      success: '#10b981',
      warning: '#f59e0b',
      danger: '#ef4444',
      hover: '#374151'
    }
  };

  const currentTheme = isDarkMode ? theme.dark : theme.light;

  const getGreeting = () => {
    const hour = currentTime.getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  const getCurrentTime = () => {
    return currentTime.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };

  const getUserDisplayName = () => {
    if (profileData?.firstName && profileData?.lastName) {
      return `${profileData.firstName} ${profileData.lastName}`;
    }
    return currentUser?.name || currentUser?.email?.split('@')[0] || 'User';
  };

  const getUserFirstName = () => {
    if (profileData?.firstName) {
      return profileData.firstName;
    }
    const fullName = currentUser?.name || currentUser?.email?.split('@')[0] || 'User';
    return fullName.split(' ')[0];
  };

  const statusColumns = [
    { 
      id: 'todo', 
      title: 'To Do', 
      color: '#64748b', 
      bgColor: '#f1f5f9',
      icon: Circle,
      count: tasks.filter(t => t.status === 'todo').length 
    },
    { 
      id: 'in-progress', 
      title: 'In Progress', 
      color: '#f59e0b', 
      bgColor: '#fef3c7',
      icon: Clock,
      count: tasks.filter(t => t.status === 'in-progress').length 
    },
    { 
      id: 'completed', 
      title: 'Completed', 
      color: '#10b981', 
      bgColor: '#ecfdf5',
      icon: CheckCircle2,
      count: tasks.filter(t => t.status === 'completed').length 
    }
  ];

  const priorityConfig = {
    high: { color: '#ef4444', bg: '#fef2f2', icon: AlertCircle, label: 'High' },
    medium: { color: '#f59e0b', bg: '#fef3c7', icon: Flag, label: 'Medium' },
    low: { color: '#10b981', bg: '#ecfdf5', icon: Target, label: 'Low' }
  };

  const predefinedTags = [
    { id: 'design', name: 'Design', color: '#8b5cf6', bg: '#f3e8ff' },
    { id: 'development', name: 'Development', color: '#3b82f6', bg: '#dbeafe' },
    { id: 'testing', name: 'Testing', color: '#ef4444', bg: '#fef2f2' },
    { id: 'research', name: 'Research', color: '#10b981', bg: '#ecfdf5' },
    { id: 'documentation', name: 'Documentation', color: '#f59e0b', bg: '#fef3c7' },
    { id: 'ui-ux', name: 'UI/UX', color: '#ec4899', bg: '#fdf2f8' },
    { id: 'backend', name: 'Backend', color: '#6b7280', bg: '#f9fafb' },
    { id: 'frontend', name: 'Frontend', color: '#06b6d4', bg: '#ecfeff' }
  ];

  const getTagConfig = (tagName) => {
    const predefinedTag = predefinedTags.find(tag => 
      tag.name.toLowerCase() === tagName.toLowerCase()
    );
    if (predefinedTag) return predefinedTag;
    
    if (tagName.includes(':')) {
      const [name, colorValue] = tagName.split(':');
      const selectedColor = tagColors.find(c => c.value === colorValue);
      if (selectedColor) {
        return {
          id: name.toLowerCase(),
          name: name,
          color: selectedColor.value,
          bg: selectedColor.bg
        };
      }
    }
    
    const colors = tagColors;
    const colorIndex = tagName.length % colors.length;
    return {
      id: tagName.toLowerCase(),
      name: tagName,
      color: colors[colorIndex].value,
      bg: colors[colorIndex].bg
    };
  };

  const handleInputChange = (field, value) => {
    setNewTask(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleEditInputChange = (field, value) => {
    setEditTask(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleCreateTask = () => {
    if (!newTask.title.trim()) return;
    
    const task = {
      ...newTask,
      id: Date.now(),
      status: 'todo',
      createdDate: new Date().toISOString(),
      completed: false,
      assignees: newTask.assignees.length > 0 ? newTask.assignees : ['You']
    };
    
    setTasks(prevTasks => [...prevTasks, task]);
    setShowCreateModal(false);
    setNewTask({ 
      title: '', 
      description: '', 
      priority: 'medium', 
      dueDate: '', 
      tags: [], 
      assignees: [], 
      reminder: false 
    });
    setNewTagInput('');
    setSelectedTagColor('#8b5cf6');
  };

  const handleUpdateTask = () => {
    if (!editTask.title.trim()) return;
    
    setTasks(prevTasks => prevTasks.map(task => 
      task.id === editTask.id ? { ...task, ...editTask } : task
    ));
    setEditingTask(null);
    setEditTask({ 
      id: null, 
      title: '', 
      description: '', 
      priority: 'medium', 
      dueDate: '', 
      tags: [], 
      assignees: [], 
      reminder: false 
    });
  };

  const toggleTaskComplete = (taskId) => {
    setTasks(prevTasks => prevTasks.map(task => 
      task.id === taskId 
        ? { ...task, completed: !task.completed, status: task.completed ? 'todo' : 'completed' }
        : task
    ));
  };

  const deleteTask = (taskId) => {
    setTasks(prevTasks => prevTasks.filter(task => task.id !== taskId));
    if (selectedTask && selectedTask.id === taskId) {
      setSelectedTask(null);
    }
  };

  const updateTaskStatus = (taskId, newStatus) => {
    setTasks(prevTasks => prevTasks.map(task => 
      task.id === taskId 
        ? { ...task, status: newStatus, completed: newStatus === 'completed' }
        : task
    ));
  };

  const startEditingTask = (task) => {
    setEditTask({ ...task });
    setEditingTask(task);
  };

  const addCustomTagToNewTask = () => {
    if (!newTagInput.trim()) return;
    
    const tagName = `${newTagInput.trim()}:${selectedTagColor}`;
    
    if (!newTask.tags.some(tag => 
      tag.split(':')[0].toLowerCase() === newTagInput.trim().toLowerCase()
    )) {
      setNewTask(prev => ({
        ...prev,
        tags: [...prev.tags, tagName]
      }));
    }
    
    setNewTagInput('');
  };

  const addPredefinedTagToNewTask = (tagName) => {
    if (!newTask.tags.some(tag => 
      tag.split(':')[0].toLowerCase() === tagName.toLowerCase()
    )) {
      setNewTask(prev => ({
        ...prev,
        tags: [...prev.tags, tagName]
      }));
    }
  };

  const removeTagFromNewTask = (tagToRemove) => {
    setNewTask(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove)
    }));
  };

  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         task.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         task.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesFilter = selectedFilter === 'all' || task.status === selectedFilter;
    return matchesSearch && matchesFilter;
  });

  const handleDragStart = (e, task) => {
    setDraggedTask(task);
    e.dataTransfer.effectAllowed = 'move';
    
    const dragElement = e.currentTarget.cloneNode(true);
    dragElement.style.transform = 'rotate(5deg)';
    dragElement.style.opacity = '0.8';
    dragElement.style.boxShadow = '0 20px 40px rgba(0,0,0,0.3)';
    document.body.appendChild(dragElement);
    e.dataTransfer.setDragImage(dragElement, 0, 0);
    
    setTimeout(() => {
      if (document.body.contains(dragElement)) {
        document.body.removeChild(dragElement);
      }
    }, 0);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDragEnter = (columnId) => {
    setDragOverColumn(columnId);
  };

  const handleDragLeave = (e) => {
    if (!e.currentTarget.contains(e.relatedTarget)) {
      setDragOverColumn(null);
    }
  };

  const handleDrop = (e, targetStatus) => {
    e.preventDefault();
    if (draggedTask && draggedTask.status !== targetStatus) {
      updateTaskStatus(draggedTask.id, targetStatus);
    }
    setDraggedTask(null);
    setDragOverColumn(null);
  };

  const TaskCard = ({ task }) => {
    const priorityInfo = priorityConfig[task.priority];
    const PriorityIcon = priorityInfo.icon;
    
    return (
      <div
        draggable
        onDragStart={(e) => handleDragStart(e, task)}
        className={`p-5 rounded-2xl border transition-all duration-300 cursor-grab active:cursor-grabbing hover:shadow-lg hover:-translate-y-1 hover:scale-105 group ${
          draggedTask?.id === task.id ? 'opacity-50 scale-95 rotate-2' : ''
        }`}
        style={{ 
          backgroundColor: currentTheme.cardBg,
          borderColor: currentTheme.border,
          boxShadow: draggedTask?.id === task.id 
            ? '0 20px 40px rgba(0,0,0,0.2)' 
            : isDarkMode 
              ? '0 4px 15px rgba(49, 46, 129, 0.1)' 
              : '0 4px 15px rgba(34, 197, 94, 0.1)'
        }}
      >
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => toggleTaskComplete(task.id)}
              className="transition-all duration-200 hover:scale-110"
            >
              {task.completed ? 
                <CheckCircle2 className="w-6 h-6 text-green-500" /> :
                <Circle className="w-6 h-6" style={{ color: currentTheme.textSecondary }} />
              }
            </button>
            
            <div className="flex items-center gap-2">
              <div 
                className="px-2 py-1 rounded-full text-xs font-bold flex items-center gap-1"
                style={{ 
                  backgroundColor: priorityInfo.bg,
                  color: priorityInfo.color
                }}
              >
                <PriorityIcon className="w-3 h-3" />
                {priorityInfo.label}
              </div>
              
              {task.reminder && (
                <div className="p-1 rounded-full bg-amber-100">
                  <Bell className="w-3 h-3 text-amber-600" />
                </div>
              )}
            </div>
          </div>

          <div className="opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
            <button
              onClick={() => startEditingTask(task)}
              className="p-2 rounded-lg hover:bg-blue-50 transition-colors hover:scale-110"
              title="Edit Task"
            >
              <Edit3 className="w-4 h-4 text-blue-500" />
            </button>
            <button
              onClick={() => deleteTask(task.id)}
              className="p-2 rounded-lg hover:bg-red-50 transition-colors hover:scale-110"
              title="Delete Task"
            >
              <Trash2 className="w-4 h-4 text-red-500" />
            </button>
          </div>
        </div>

        <div className="mb-4">
          <h3 
            className={`font-semibold mb-2 text-lg leading-tight ${task.completed ? 'line-through opacity-60' : ''}`}
            style={{ color: task.completed ? currentTheme.textSecondary : currentTheme.text }}
          >
            {task.title}
          </h3>
          
          <p className="text-sm leading-relaxed" style={{ color: currentTheme.textSecondary }}>
            {task.description}
          </p>
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          {task.tags.map((tagName, index) => {
            const tagConfig = getTagConfig(tagName);
            const displayName = tagName.includes(':') ? tagName.split(':')[0] : tagName;
            return (
              <div
                key={index}
                className="px-3 py-1 text-xs font-medium rounded-full border flex items-center gap-1 hover:scale-105 transition-transform"
                style={{ 
                  backgroundColor: tagConfig.bg,
                  color: tagConfig.color,
                  borderColor: tagConfig.color + '30'
                }}
              >
                <div 
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: tagConfig.color }}
                />
                {displayName}
              </div>
            );
          })}
        </div>

        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-2" style={{ color: currentTheme.textSecondary }}>
            <Calendar className="w-4 h-4" />
            <span>{new Date(task.dueDate).toLocaleDateString()}</span>
          </div>
          
          <div className="flex -space-x-2">
            {task.assignees.slice(0, 3).map((assignee, index) => (
              <div
                key={index}
                className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 shadow-sm hover:scale-110 transition-transform"
                style={{ 
                  backgroundColor: currentTheme.accent,
                  color: 'white',
                  borderColor: currentTheme.cardBg
                }}
                title={assignee}
              >
                {assignee.charAt(0).toUpperCase()}
              </div>
            ))}
            {task.assignees.length > 3 && (
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 shadow-sm"
                style={{ 
                  backgroundColor: currentTheme.textSecondary,
                  color: 'white',
                  borderColor: currentTheme.cardBg
                }}
                title={`+${task.assignees.length - 3} more assignees`}
              >
                +{task.assignees.length - 3}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen p-6" style={{ backgroundColor: currentTheme.bg }}>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2" style={{ color: currentTheme.text }}>
            {getGreeting()}, {getUserFirstName()}!
          </h1>
          <div className="flex items-center gap-3">
            <p className="text-lg" style={{ color: currentTheme.textSecondary }}>
              {new Date().toLocaleDateString('en-US', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </p>
            <div className="w-1 h-1 rounded-full" style={{ backgroundColor: currentTheme.textSecondary }}></div>
            <p className="text-lg font-semibold" style={{ color: currentTheme.accent }}>
              {getCurrentTime()}
            </p>
          </div>
        </div>

        <button
          onClick={() => setShowCreateModal(true)}
          className="px-6 py-3 rounded-2xl text-white font-semibold flex items-center gap-3 shadow-xl hover:scale-105 transition-transform"
          style={{ 
            background: `linear-gradient(135deg, ${currentTheme.accent}, ${currentTheme.accent}dd)`,
            boxShadow: isDarkMode ? '0 10px 30px rgba(49, 46, 129, 0.3)' : '0 10px 30px rgba(34, 197, 94, 0.3)'
          }}
        >
          <Plus className="w-5 h-5" />
          Create Task
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {[
          { title: 'Total Tasks', value: tasks.length, color: currentTheme.accent, icon: Briefcase },
          { title: 'In Progress', value: tasks.filter(t => t.status === 'in-progress').length, color: currentTheme.warning, icon: Clock },
          { title: 'Completed', value: tasks.filter(t => t.status === 'completed').length, color: currentTheme.success, icon: CheckCircle2 }
        ].map((stat, index) => {
          const StatIcon = stat.icon;
          return (
            <div
              key={stat.title}
              className="p-6 rounded-2xl border relative overflow-hidden"
              style={{ 
                backgroundColor: currentTheme.cardBg, 
                borderColor: currentTheme.border,
                boxShadow: isDarkMode ? '0 8px 25px rgba(49, 46, 129, 0.1)' : '0 8px 25px rgba(34, 197, 94, 0.1)'
              }}
            >
              <div className="flex items-center justify-between relative z-10">
                <div>
                  <p className="text-sm font-medium mb-1" style={{ color: currentTheme.textSecondary }}>
                    {stat.title}
                  </p>
                  <h3 className="text-3xl font-bold" style={{ color: currentTheme.text }}>
                    {stat.value}
                  </h3>
                </div>
                <div 
                  className="w-16 h-16 rounded-2xl flex items-center justify-center"
                  style={{ backgroundColor: stat.color + '20' }}
                >
                  <StatIcon className="w-8 h-8" style={{ color: stat.color }} />
                </div>
              </div>
              
              <div 
                className="absolute -bottom-4 -right-4 w-24 h-24 rounded-full opacity-5"
                style={{ backgroundColor: stat.color }}
              />
            </div>
          );
        })}
      </div>

      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="flex-1 relative">
          <Search className="w-5 h-5 absolute left-4 top-1/2 transform -translate-y-1/2" style={{ color: currentTheme.textSecondary }} />
          <input
            type="text"
            placeholder="Search tasks, descriptions, or tags..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-4 rounded-2xl border-2 focus:outline-none focus:ring-4 transition-all text-lg"
            style={{ 
              backgroundColor: currentTheme.cardBg,
              borderColor: currentTheme.border,
              color: currentTheme.text,
              focusRingColor: currentTheme.accent + '20'
            }}
          />
        </div>

        <div className="flex gap-3">
          <select
            value={selectedFilter}
            onChange={(e) => setSelectedFilter(e.target.value)}
            className="px-6 py-4 rounded-2xl border-2 focus:outline-none font-medium min-w-[150px]"
            style={{ 
              backgroundColor: currentTheme.cardBg,
              borderColor: currentTheme.border,
              color: currentTheme.text
            }}
          >
            <option value="all">All Tasks</option>
            <option value="todo">To Do</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>

          <button
            className="px-6 py-4 rounded-2xl border-2 font-medium hover:scale-105 transition-transform"
            style={{ 
              backgroundColor: currentTheme.cardBg,
              borderColor: currentTheme.border,
              color: currentTheme.textSecondary
            }}
          >
            <MoreVertical className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {statusColumns.map(column => {
          const ColumnIcon = column.icon;
          return (
            <div key={column.id} className="space-y-4">
              <div 
                className="flex items-center justify-between p-4 rounded-2xl"
                style={{ backgroundColor: column.bgColor }}
              >
                <div className="flex items-center gap-3">
                  <ColumnIcon className="w-5 h-5" style={{ color: column.color }} />
                  <h2 className="font-bold text-lg" style={{ color: column.color }}>
                    {column.title}
                  </h2>
                  <span 
                    className="px-3 py-1 text-sm font-bold rounded-full"
                    style={{ 
                      backgroundColor: column.color,
                      color: 'white'
                    }}
                  >
                    {column.count}
                  </span>
                </div>
                <button
                  onClick={() => setShowCreateModal(true)}
                  className="p-2 rounded-lg hover:bg-white/20 transition-colors hover:scale-110"
                >
                  <Plus className="w-5 h-5" style={{ color: column.color }} />
                </button>
              </div>

              <div
                className={`min-h-[500px] p-4 rounded-2xl border-2 transition-all duration-300 ${
                  draggedTask && dragOverColumn === column.id
                    ? 'border-solid bg-gradient-to-br shadow-2xl scale-105'
                    : draggedTask
                      ? 'border-dashed opacity-60'
                      : 'border-dashed'
                }`}
                style={{ 
                  borderColor: draggedTask && dragOverColumn === column.id 
                    ? column.color 
                    : draggedTask 
                      ? column.color + '40'
                      : currentTheme.border + '60',
                  backgroundColor: draggedTask && dragOverColumn === column.id 
                    ? column.bgColor + '60'
                    : draggedTask 
                      ? column.bgColor + '20'
                      : 'transparent'
                }}
                onDragOver={handleDragOver}
                onDragEnter={() => handleDragEnter(column.id)}
                onDragLeave={handleDragLeave}
                onDrop={(e) => handleDrop(e, column.id)}
              >
                {draggedTask && dragOverColumn === column.id && (
                  <div 
                    className="absolute inset-0 rounded-2xl border-4 border-dashed animate-pulse flex items-center justify-center"
                    style={{ 
                      borderColor: column.color,
                      backgroundColor: column.bgColor + '30'
                    }}
                  >
                    <div 
                      className="px-6 py-3 rounded-xl font-bold text-lg flex items-center gap-3"
                      style={{ 
                        backgroundColor: column.color,
                        color: 'white'
                      }}
                    >
                      <Plus className="w-6 h-6" />
                      Drop to {column.title}
                    </div>
                  </div>
                )}

                <div className="space-y-4 relative z-10">
                  {filteredTasks
                    .filter(task => task.status === column.id)
                    .map(task => (
                      <TaskCard key={task.id} task={task} />
                    ))}
                </div>

                {filteredTasks.filter(task => task.status === column.id).length === 0 && !draggedTask && (
                  <div className="flex flex-col items-center justify-center py-16 text-center">
                    <ColumnIcon className="w-16 h-16 mb-4 opacity-30" style={{ color: column.color }} />
                    <p className="text-lg font-medium opacity-60" style={{ color: currentTheme.textSecondary }}>
                      No {column.title.toLowerCase()} tasks
                    </p>
                    <p className="text-sm opacity-40" style={{ color: currentTheme.textSecondary }}>
                      Drag tasks here or create new ones
                    </p>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {showCreateModal && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-2"
          onClick={() => setShowCreateModal(false)}
        >
          <div
            className="rounded-xl p-4 w-full max-w-lg bg-white shadow-2xl max-h-[95vh] overflow-y-auto custom-scrollbar"
            style={{ 
              backgroundColor: currentTheme.cardBg,
              '--scrollbar-track': currentTheme.hover,
              '--scrollbar-thumb': currentTheme.accent,
              '--scrollbar-thumb-hover': currentTheme.accent + 'dd'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold flex items-center gap-2" style={{ color: currentTheme.text }}>
                <Plus className="w-4 h-4" />
                Create Task
              </h2>
              <button
                onClick={() => setShowCreateModal(false)}
                className="p-1.5 rounded-lg hover:bg-gray-100 hover:scale-110 transition-all"
              >
                <X className="w-4 h-4" style={{ color: currentTheme.textSecondary }} />
              </button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-medium mb-1.5" style={{ color: currentTheme.text }}>
                  Title
                </label>
                <input
                  type="text"
                  value={newTask.title}
                  onChange={(e) => handleInputChange('title', e.target.value)}
                  className="w-full p-2.5 rounded-lg border text-sm focus:outline-none focus:ring-2"
                  style={{ 
                    backgroundColor: currentTheme.bg,
                    borderColor: currentTheme.border,
                    color: currentTheme.text,
                    focusRingColor: currentTheme.accent + '40'
                  }}
                  placeholder="Enter task title..."
                />
              </div>

              <div>
                <label className="block text-xs font-medium mb-1.5" style={{ color: currentTheme.text }}>
                  Description
                </label>
                <textarea
                  value={newTask.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  className="w-full p-2.5 rounded-lg border h-16 resize-none text-sm focus:outline-none focus:ring-2"
                  style={{ 
                    backgroundColor: currentTheme.bg,
                    borderColor: currentTheme.border,
                    color: currentTheme.text,
                    focusRingColor: currentTheme.accent + '40'
                  }}
                  placeholder="Task description..."
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium mb-1.5" style={{ color: currentTheme.text }}>
                    Priority
                  </label>
                  <select
                    value={newTask.priority}
                    onChange={(e) => handleInputChange('priority', e.target.value)}
                    className="w-full p-2.5 rounded-lg border text-sm focus:outline-none focus:ring-2"
                    style={{ 
                      backgroundColor: currentTheme.bg,
                      borderColor: currentTheme.border,
                      color: currentTheme.text,
                      focusRingColor: currentTheme.accent + '40'
                    }}
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium mb-1.5" style={{ color: currentTheme.text }}>
                    Due Date
                  </label>
                  <input
                    type="date"
                    value={newTask.dueDate}
                    onChange={(e) => handleInputChange('dueDate', e.target.value)}
                    className="w-full p-2.5 rounded-lg border text-sm focus:outline-none focus:ring-2"
                    style={{ 
                      backgroundColor: currentTheme.bg,
                      borderColor: currentTheme.border,
                      color: currentTheme.text,
                      focusRingColor: currentTheme.accent + '40'
                    }}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium mb-2" style={{ color: currentTheme.text }}>
                  Tags
                </label>
                
                <div className="mb-3">
                  <div className="flex flex-wrap gap-1.5 min-h-[32px] p-2 rounded-lg border border-dashed text-xs" 
                       style={{ borderColor: currentTheme.border }}>
                    {newTask.tags.length > 0 ? (
                      newTask.tags.map((tagName, index) => {
                        const tagConfig = getTagConfig(tagName);
                        const displayName = tagName.includes(':') ? tagName.split(':')[0] : tagName;
                        return (
                          <div
                            key={index}
                            className="px-2 py-1 text-xs font-medium rounded-full border flex items-center gap-1 hover:scale-105 transition-all"
                            style={{ 
                              backgroundColor: tagConfig.bg,
                              color: tagConfig.color,
                              borderColor: tagConfig.color + '40'
                            }}
                          >
                            <div 
                              className="w-1.5 h-1.5 rounded-full"
                              style={{ backgroundColor: tagConfig.color }}
                            />
                            {displayName}
                            <button
                              onClick={() => removeTagFromNewTask(tagName)}
                              className="hover:scale-125 transition-all hover:text-red-500"
                            >
                              <X className="w-2.5 h-2.5" />
                            </button>
                          </div>
                        );
                      })
                    ) : (
                      <p className="text-xs py-1" style={{ color: currentTheme.textSecondary }}>
                        Add tags below
                      </p>
                    )}
                  </div>
                </div>

                <div className="mb-3 p-3 rounded-lg border" style={{ borderColor: currentTheme.border }}>
                  <h4 className="text-xs font-semibold mb-2 flex items-center gap-1" style={{ color: currentTheme.text }}>
                    <Plus className="w-3 h-3" />
                    Custom Tag
                  </h4>
                  
                  <div className="mb-2">
                    <div className="flex gap-1 mb-2">
                      {tagColors.slice(0, 6).map(color => (
                        <button
                          key={color.value}
                          onClick={() => setSelectedTagColor(color.value)}
                          className={`w-5 h-5 rounded-full border hover:scale-110 transition-all ${
                            selectedTagColor === color.value ? 'ring-1 ring-offset-1' : ''
                          }`}
                          style={{ 
                            backgroundColor: color.value,
                            borderColor: 'white',
                            ringColor: color.value
                          }}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={newTagInput}
                      onChange={(e) => setNewTagInput(e.target.value)}
                      onKeyPress={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          addCustomTagToNewTask();
                        }
                      }}
                      className="flex-1 p-2 rounded-lg border text-xs focus:outline-none focus:ring-1"
                      style={{ 
                        backgroundColor: currentTheme.bg,
                        borderColor: currentTheme.border,
                        color: currentTheme.text,
                        focusRingColor: selectedTagColor + '60'
                      }}
                      placeholder="Tag name..."
                    />
                    
                    <button
                      onClick={addCustomTagToNewTask}
                      disabled={!newTagInput.trim()}
                      className="px-3 py-2 rounded-lg font-medium text-white hover:scale-105 transition-all disabled:opacity-50"
                      style={{ backgroundColor: selectedTagColor }}
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-semibold mb-2 flex items-center gap-1" style={{ color: currentTheme.text }}>
                    <Star className="w-3 h-3" />
                    Quick Tags
                  </h4>
                  <div className="grid grid-cols-4 gap-1.5">
                    {predefinedTags.map(tag => {
                      const isAlreadyAdded = newTask.tags.some(existingTag => 
                        existingTag.split(':')[0].toLowerCase() === tag.name.toLowerCase()
                      );
                      
                      return (
                        <button
                          key={tag.id}
                          onClick={() => addPredefinedTagToNewTask(tag.name)}
                          disabled={isAlreadyAdded}
                          className={`p-1.5 text-xs rounded-lg border flex items-center justify-center gap-1 hover:scale-105 transition-all ${
                            isAlreadyAdded 
                              ? 'opacity-50 cursor-not-allowed' 
                              : 'hover:shadow-sm active:scale-95'
                          }`}
                          style={{ 
                            backgroundColor: isAlreadyAdded ? currentTheme.hover : tag.bg,
                            color: tag.color,
                            borderColor: tag.color + '40'
                          }}
                        >
                          <div 
                            className="w-1.5 h-1.5 rounded-full"
                            style={{ backgroundColor: tag.color }}
                          />
                          <span className="font-medium">{tag.name}</span>
                          {isAlreadyAdded && (
                            <CheckCircle2 className="w-2.5 h-2.5" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="reminder"
                  checked={newTask.reminder}
                  onChange={(e) => handleInputChange('reminder', e.target.checked)}
                  className="w-3.5 h-3.5 rounded"
                />
                <label htmlFor="reminder" className="text-sm" style={{ color: currentTheme.text }}>
                  Set reminder
                </label>
              </div>

              <div className="flex gap-2 pt-3">
                <button
                  onClick={handleCreateTask}
                  className="flex-1 py-2.5 rounded-lg font-medium text-white hover:scale-105 transition-all text-sm"
                  style={{ backgroundColor: currentTheme.accent }}
                >
                  Create Task
                </button>
                <button
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2.5 rounded-lg font-medium border hover:scale-105 transition-all text-sm"
                  style={{ 
                    borderColor: currentTheme.border,
                    color: currentTheme.text,
                    backgroundColor: currentTheme.bg
                  }}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>

          <style jsx>{`
            .custom-scrollbar {
              scrollbar-width: thin;
              scrollbar-color: var(--scrollbar-thumb) var(--scrollbar-track);
            }
            
            .custom-scrollbar::-webkit-scrollbar {
              width: 8px;
            }
            
            .custom-scrollbar::-webkit-scrollbar-track {
              background: var(--scrollbar-track);
              border-radius: 10px;
            }
            
            .custom-scrollbar::-webkit-scrollbar-thumb {
              background: var(--scrollbar-thumb);
              border-radius: 10px;
              transition: all 0.3s ease;
            }
            
            .custom-scrollbar::-webkit-scrollbar-thumb:hover {
              background: var(--scrollbar-thumb-hover);
            }
          `}</style>
        </div>
      )}

      {editingTask && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
          onClick={() => setEditingTask(null)}
        >
          <div
            className="rounded-2xl p-6 w-full max-w-md bg-white shadow-2xl"
            style={{ backgroundColor: currentTheme.cardBg }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold" style={{ color: currentTheme.text }}>
                Edit Task
              </h2>
              <button
                onClick={() => setEditingTask(null)}
                className="p-2 rounded-lg hover:bg-gray-100"
              >
                <X className="w-5 h-5" style={{ color: currentTheme.textSecondary }} />
              </button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: currentTheme.text }}>
                  Title
                </label>
                <input
                  type="text"
                  value={editTask.title}
                  onChange={(e) => handleEditInputChange('title', e.target.value)}
                  className="w-full p-3 rounded-lg border"
                  style={{ 
                    backgroundColor: currentTheme.bg,
                    borderColor: currentTheme.border,
                    color: currentTheme.text
                  }}
                  placeholder="Enter task title..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: currentTheme.text }}>
                  Description
                </label>
                <textarea
                  value={editTask.description}
                  onChange={(e) => handleEditInputChange('description', e.target.value)}
                  className="w-full p-3 rounded-lg border h-20 resize-none"
                  style={{ 
                    backgroundColor: currentTheme.bg,
                    borderColor: currentTheme.border,
                    color: currentTheme.text
                  }}
                  placeholder="Task description..."
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: currentTheme.text }}>
                    Priority
                  </label>
                  <select
                    value={editTask.priority}
                    onChange={(e) => handleEditInputChange('priority', e.target.value)}
                    className="w-full p-3 rounded-lg border"
                    style={{ 
                      backgroundColor: currentTheme.bg,
                      borderColor: currentTheme.border,
                      color: currentTheme.text
                    }}
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: currentTheme.text }}>
                    Due Date
                  </label>
                  <input
                    type="date"
                    value={editTask.dueDate}
                    onChange={(e) => handleEditInputChange('dueDate', e.target.value)}
                    className="w-full p-3 rounded-lg border"
                    style={{ 
                      backgroundColor: currentTheme.bg,
                      borderColor: currentTheme.border,
                      color: currentTheme.text
                    }}
                  />
                </div>
              </div>

              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="editReminder"
                  checked={editTask.reminder}
                  onChange={(e) => handleEditInputChange('reminder', e.target.checked)}
                  className="w-4 h-4 rounded"
                />
                <label htmlFor="editReminder" style={{ color: currentTheme.text }}>
                  Set reminder
                </label>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  onClick={handleUpdateTask}
                  className="flex-1 py-3 rounded-lg font-medium text-white"
                  style={{ backgroundColor: currentTheme.accent }}
                >
                  Update Task
                </button>
                <button
                  onClick={() => setEditingTask(null)}
                  className="px-6 py-3 rounded-lg font-medium border"
                  style={{ 
                    borderColor: currentTheme.border,
                    color: currentTheme.text,
                    backgroundColor: currentTheme.bg
                  }}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TaskDashboard;