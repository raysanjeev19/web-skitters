'use client';

import React, { useState, useEffect } from 'react';
import { 
  Users,
  Shield,
  Activity,
  Settings,
  Search,
  Filter,
  MoreVertical,
  Edit3,
  Trash2,
  Eye,
  UserX,
  CheckCircle2,
  AlertTriangle,
  Calendar,
  Clock,
  Target,
  Flag,
  X,
  ChevronDown,
  Ban,
  UserCheck,
  FileText,
  TrendingUp
} from 'lucide-react';

const AdminPanel = ({ isDarkMode = false, currentUser = {} }) => {
  const [activeTab, setActiveTab] = useState('users');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [showUserModal, setShowUserModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  
  // Mock data - in real app, this would come from API
  const [users, setUsers] = useState([
    {
      id: 1,
      name: 'John Doe',
      email: 'john@example.com',
      role: 'user',
      status: 'active',
      joinDate: '2024-01-15',
      lastActive: '2024-12-25',
      tasksCount: 12,
      completedTasks: 8,
      avatar: 'JD'
    },
    {
      id: 2,
      name: 'Jane Smith',
      email: 'jane@example.com',
      role: 'admin',
      status: 'active',
      joinDate: '2024-02-10',
      lastActive: '2024-12-24',
      tasksCount: 18,
      completedTasks: 15,
      avatar: 'JS'
    },
    {
      id: 3,
      name: 'Mike Johnson',
      email: 'mike@example.com',
      role: 'user',
      status: 'suspended',
      joinDate: '2024-03-05',
      lastActive: '2024-12-20',
      tasksCount: 5,
      completedTasks: 2,
      avatar: 'MJ'
    }
  ]);

  const [allTasks, setAllTasks] = useState([
    {
      id: 1,
      title: 'Design Homepage Wireframe',
      description: 'Create wireframe for the new homepage design',
      status: 'in-progress',
      priority: 'high',
      userId: 1,
      userName: 'John Doe',
      createdDate: '2024-12-20',
      dueDate: '2024-12-30',
      flagged: false,
      inappropriate: false
    },
    {
      id: 2,
      title: 'Inappropriate Content Task',
      description: 'This task contains inappropriate language and should be reviewed',
      status: 'todo',
      priority: 'medium',
      userId: 3,
      userName: 'Mike Johnson',
      createdDate: '2024-12-18',
      dueDate: '2024-12-28',
      flagged: true,
      inappropriate: true
    },
    {
      id: 3,
      title: 'User Flow Documentation',
      description: 'Document the complete user journey',
      status: 'completed',
      priority: 'low',
      userId: 2,
      userName: 'Jane Smith',
      createdDate: '2024-12-15',
      dueDate: '2024-12-25',
      flagged: false,
      inappropriate: false
    }
  ]);

  const [activityLogs, setActivityLogs] = useState([
    {
      id: 1,
      action: 'Task Created',
      user: 'John Doe',
      details: 'Created task "Design Homepage Wireframe"',
      timestamp: '2024-12-25 14:30:00',
      type: 'task',
      severity: 'info'
    },
    {
      id: 2,
      action: 'Task Flagged',
      user: 'System',
      details: 'Task "Inappropriate Content Task" flagged for review',
      timestamp: '2024-12-25 13:15:00',
      type: 'moderation',
      severity: 'warning'
    },
    {
      id: 3,
      action: 'User Suspended',
      user: 'Admin',
      details: 'User Mike Johnson suspended for policy violation',
      timestamp: '2024-12-25 12:00:00',
      type: 'user',
      severity: 'critical'
    },
    {
      id: 4,
      action: 'Login',
      user: 'Jane Smith',
      details: 'User logged in successfully',
      timestamp: '2024-12-25 09:45:00',
      type: 'auth',
      severity: 'info'
    }
  ]);

  const theme = {
    light: {
      bg: '#f0fdf4',
      cardBg: '#ffffff',
      text: '#1e293b',
      textSecondary: '#64748b',
      border: '#e2e8f0',
      accent: '#15803d',
      secondary: '#22c55e',
      success: '#10b981',
      warning: '#f59e0b',
      danger: '#ef4444',
      hover: '#f1f5f9'
    },
    dark: {
      bg: '#0f172a',
      cardBg: '#1e293b',
      text: '#f8fafc',
      textSecondary: '#cbd5e1',
      border: '#334155',
      accent: '#22c55e',
      secondary: '#10b981',
      success: '#10b981',
      warning: '#f59e0b',
      danger: '#ef4444',
      hover: '#334155'
    }
  };

  const currentTheme = isDarkMode ? theme.dark : theme.light;

  const tabs = [
    { id: 'users', name: 'Users', icon: Users, count: users.length },
    { id: 'tasks', name: 'Tasks', icon: FileText, count: allTasks.length },
    { id: 'activity', name: 'Activity', icon: Activity, count: activityLogs.length },
    { id: 'settings', name: 'Settings', icon: Settings, count: null }
  ];

  const getRoleColor = (role) => {
    switch (role) {
      case 'admin': return { bg: '#fef3c7', color: '#d97706', border: '#f59e0b' };
      case 'user': return { bg: '#dbeafe', color: '#2563eb', border: '#3b82f6' };
      default: return { bg: '#f3f4f6', color: '#6b7280', border: '#9ca3af' };
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return { bg: '#dcfce7', color: '#166534', border: '#10b981' };
      case 'suspended': return { bg: '#fef2f2', color: '#dc2626', border: '#ef4444' };
      case 'inactive': return { bg: '#f3f4f6', color: '#6b7280', border: '#9ca3af' };
      default: return { bg: '#f3f4f6', color: '#6b7280', border: '#9ca3af' };
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return { bg: '#fef2f2', color: '#dc2626', border: '#ef4444' };
      case 'medium': return { bg: '#fef3c7', color: '#d97706', border: '#f59e0b' };
      case 'low': return { bg: '#dcfce7', color: '#166534', border: '#10b981' };
      default: return { bg: '#f3f4f6', color: '#6b7280', border: '#9ca3af' };
    }
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'critical': return { bg: '#fef2f2', color: '#dc2626', border: '#ef4444' };
      case 'warning': return { bg: '#fef3c7', color: '#d97706', border: '#f59e0b' };
      case 'info': return { bg: '#dbeafe', color: '#2563eb', border: '#3b82f6' };
      default: return { bg: '#f3f4f6', color: '#6b7280', border: '#9ca3af' };
    }
  };

  const updateUserRole = (userId, newRole) => {
    setUsers(prev => prev.map(user => 
      user.id === userId ? { ...user, role: newRole } : user
    ));
  };

  const updateUserStatus = (userId, newStatus) => {
    setUsers(prev => prev.map(user => 
      user.id === userId ? { ...user, status: newStatus } : user
    ));
  };

  const deleteTask = (taskId) => {
    setAllTasks(prev => prev.filter(task => task.id !== taskId));
    setShowTaskModal(false);
  };

  const flagTask = (taskId, flagged = true) => {
    setAllTasks(prev => prev.map(task => 
      task.id === taskId ? { ...task, flagged } : task
    ));
  };

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = selectedFilter === 'all' || user.role === selectedFilter || user.status === selectedFilter;
    return matchesSearch && matchesFilter;
  });

  const filteredTasks = allTasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         task.userName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = selectedFilter === 'all' || 
                         task.status === selectedFilter || 
                         task.priority === selectedFilter ||
                         (selectedFilter === 'flagged' && task.flagged);
    return matchesSearch && matchesFilter;
  });

  const filteredLogs = activityLogs.filter(log => {
    const matchesSearch = log.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         log.user.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         log.details.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = selectedFilter === 'all' || log.type === selectedFilter || log.severity === selectedFilter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="min-h-screen p-6" style={{ backgroundColor: currentTheme.bg, fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif' }}>
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-3" style={{ color: currentTheme.text, fontFamily: 'Inter' }}>
              <Shield className="w-8 h-8" style={{ color: currentTheme.accent }} />
              Admin Panel
            </h1>
            <p className="text-lg mt-1" style={{ color: currentTheme.textSecondary, fontFamily: 'Inter' }}>
              Manage users, tasks, and system activity
            </p>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="px-4 py-2 rounded-lg border flex items-center gap-2" 
                 style={{ backgroundColor: currentTheme.cardBg, borderColor: currentTheme.border }}>
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold"
                   style={{ backgroundColor: currentTheme.accent, color: 'white', fontFamily: 'Inter' }}>
                A
              </div>
              <div>
                <p className="text-sm font-medium" style={{ color: currentTheme.text, fontFamily: 'Inter' }}>Admin User</p>
                <p className="text-xs" style={{ color: currentTheme.textSecondary, fontFamily: 'Inter' }}>Super Admin</p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="p-4 rounded-xl border" style={{ backgroundColor: currentTheme.cardBg, borderColor: currentTheme.border }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium" style={{ color: currentTheme.textSecondary }}>Total Users</p>
                <h3 className="text-2xl font-bold" style={{ color: currentTheme.text }}>{users.length}</h3>
              </div>
              <Users className="w-8 h-8" style={{ color: currentTheme.accent }} />
            </div>
          </div>
          
          <div className="p-4 rounded-xl border" style={{ backgroundColor: currentTheme.cardBg, borderColor: currentTheme.border }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium" style={{ color: currentTheme.textSecondary }}>Active Tasks</p>
                <h3 className="text-2xl font-bold" style={{ color: currentTheme.text }}>
                  {allTasks.filter(t => t.status !== 'completed').length}
                </h3>
              </div>
              <FileText className="w-8 h-8" style={{ color: currentTheme.success }} />
            </div>
          </div>
          
          <div className="p-4 rounded-xl border" style={{ backgroundColor: currentTheme.cardBg, borderColor: currentTheme.border }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium" style={{ color: currentTheme.textSecondary }}>Flagged Tasks</p>
                <h3 className="text-2xl font-bold" style={{ color: currentTheme.text }}>
                  {allTasks.filter(t => t.flagged).length}
                </h3>
              </div>
              <AlertTriangle className="w-8 h-8" style={{ color: currentTheme.warning }} />
            </div>
          </div>
          
          <div className="p-4 rounded-xl border" style={{ backgroundColor: currentTheme.cardBg, borderColor: currentTheme.border }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium" style={{ color: currentTheme.textSecondary }}>Active Issues</p>
                <h3 className="text-2xl font-bold" style={{ color: currentTheme.text }}>
                  {activityLogs.filter(l => l.severity === 'critical').length}
                </h3>
              </div>
              <TrendingUp className="w-8 h-8" style={{ color: currentTheme.danger }} />
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex space-x-1 p-1 rounded-lg border" style={{ backgroundColor: currentTheme.cardBg, borderColor: currentTheme.border }}>
          {tabs.map(tab => {
            const TabIcon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 px-4 py-3 rounded-lg font-medium text-sm flex items-center justify-center gap-2 transition-all ${
                  activeTab === tab.id ? 'shadow-sm' : ''
                }`}
                style={{
                  backgroundColor: activeTab === tab.id ? currentTheme.accent : 'transparent',
                  color: activeTab === tab.id ? 'white' : currentTheme.textSecondary
                }}
              >
                <TabIcon className="w-4 h-4" />
                {tab.name}
                {tab.count && (
                  <span className={`px-2 py-0.5 rounded-full text-xs ${
                    activeTab === tab.id ? 'bg-white/20' : 'bg-gray-100'
                  }`}>
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Content */}
      <div className="space-y-6">
        {/* Search and Filter */}
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2" style={{ color: currentTheme.textSecondary }} />
            <input
              type="text"
              placeholder={`Search ${activeTab}...`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-lg border focus:outline-none focus:ring-2 transition-all"
              style={{ 
                backgroundColor: currentTheme.cardBg,
                borderColor: currentTheme.border,
                color: currentTheme.text,
                focusRingColor: currentTheme.accent + '40'
              }}
            />
          </div>
          
          <select
            value={selectedFilter}
            onChange={(e) => setSelectedFilter(e.target.value)}
            className="px-4 py-3 rounded-lg border focus:outline-none font-medium min-w-[150px]"
            style={{ 
              backgroundColor: currentTheme.cardBg,
              borderColor: currentTheme.border,
              color: currentTheme.text
            }}
          >
            <option value="all">All {activeTab}</option>
            {activeTab === 'users' && (
              <>
                <option value="admin">Admins</option>
                <option value="user">Users</option>
                <option value="active">Active</option>
                <option value="suspended">Suspended</option>
              </>
            )}
            {activeTab === 'tasks' && (
              <>
                <option value="todo">To Do</option>
                <option value="in-progress">In Progress</option>
                <option value="completed">Completed</option>
                <option value="high">High Priority</option>
                <option value="flagged">Flagged</option>
              </>
            )}
            {activeTab === 'activity' && (
              <>
                <option value="critical">Critical</option>
                <option value="warning">Warning</option>
                <option value="info">Info</option>
                <option value="auth">Authentication</option>
                <option value="task">Tasks</option>
                <option value="user">Users</option>
              </>
            )}
          </select>
        </div>

        {/* Users Tab */}
        {activeTab === 'users' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
            {filteredUsers.map(user => (
              <div
                key={user.id}
                className="p-6 rounded-xl border hover:shadow-lg transition-all cursor-pointer"
                style={{ backgroundColor: currentTheme.cardBg, borderColor: currentTheme.border }}
                onClick={() => {
                  setSelectedUser(user);
                  setShowUserModal(true);
                }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold"
                      style={{ backgroundColor: currentTheme.accent, color: 'white' }}
                    >
                      {user.avatar}
                    </div>
                    <div>
                      <h3 className="font-semibold" style={{ color: currentTheme.text }}>{user.name}</h3>
                      <p className="text-sm" style={{ color: currentTheme.textSecondary }}>{user.email}</p>
                    </div>
                  </div>
                  <MoreVertical className="w-5 h-5" style={{ color: currentTheme.textSecondary }} />
                </div>
                
                <div className="flex items-center gap-2 mb-3">
                  <span 
                    className="px-2 py-1 rounded-full text-xs font-medium border"
                    style={{
                      backgroundColor: getRoleColor(user.role).bg,
                      color: getRoleColor(user.role).color,
                      borderColor: getRoleColor(user.role).border + '40'
                    }}
                  >
                    {user.role.toUpperCase()}
                  </span>
                  <span 
                    className="px-2 py-1 rounded-full text-xs font-medium border"
                    style={{
                      backgroundColor: getStatusColor(user.status).bg,
                      color: getStatusColor(user.status).color,
                      borderColor: getStatusColor(user.status).border + '40'
                    }}
                  >
                    {user.status.toUpperCase()}
                  </span>
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span style={{ color: currentTheme.textSecondary }}>Tasks:</span>
                    <span style={{ color: currentTheme.text }}>{user.tasksCount}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span style={{ color: currentTheme.textSecondary }}>Completed:</span>
                    <span style={{ color: currentTheme.text }}>{user.completedTasks}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span style={{ color: currentTheme.textSecondary }}>Last Active:</span>
                    <span style={{ color: currentTheme.text }}>
                      {new Date(user.lastActive).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tasks Tab */}
        {activeTab === 'tasks' && (
          <div className="space-y-4">
            {filteredTasks.map(task => (
              <div
                key={task.id}
                className={`p-6 rounded-xl border hover:shadow-lg transition-all cursor-pointer ${
                  task.flagged ? 'ring-2' : ''
                }`}
                style={{ 
                  backgroundColor: currentTheme.cardBg, 
                  borderColor: task.flagged ? currentTheme.warning : currentTheme.border,
                  ringColor: task.flagged ? currentTheme.warning + '40' : 'transparent'
                }}
                onClick={() => {
                  setSelectedTask(task);
                  setShowTaskModal(true);
                }}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      {task.flagged && <Flag className="w-4 h-4" style={{ color: currentTheme.warning }} />}
                      <h3 className="font-semibold" style={{ color: currentTheme.text }}>{task.title}</h3>
                    </div>
                    
                    <p className="text-sm mb-3" style={{ color: currentTheme.textSecondary }}>
                      {task.description}
                    </p>
                    
                    <div className="flex items-center gap-4 text-sm" style={{ color: currentTheme.textSecondary }}>
                      <span>By: {task.userName}</span>
                      <span>Due: {new Date(task.dueDate).toLocaleDateString()}</span>
                      <span 
                        className="px-2 py-1 rounded-full text-xs font-medium border"
                        style={{
                          backgroundColor: getPriorityColor(task.priority).bg,
                          color: getPriorityColor(task.priority).color,
                          borderColor: getPriorityColor(task.priority).border + '40'
                        }}
                      >
                        {task.priority.toUpperCase()}
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        flagTask(task.id, !task.flagged);
                      }}
                      className={`p-2 rounded-lg transition-colors hover:scale-110 ${
                        task.flagged ? 'hover:bg-yellow-50' : 'hover:bg-gray-50'
                      }`}
                      title={task.flagged ? 'Remove Flag' : 'Flag Task'}
                    >
                      <Flag 
                        className="w-4 h-4" 
                        style={{ 
                          color: task.flagged ? currentTheme.warning : currentTheme.textSecondary 
                        }} 
                      />
                    </button>
                    <MoreVertical className="w-5 h-5" style={{ color: currentTheme.textSecondary }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Activity Tab */}
        {activeTab === 'activity' && (
          <div className="space-y-3">
            {filteredLogs.map(log => (
              <div
                key={log.id}
                className="p-4 rounded-lg border hover:shadow-sm transition-all"
                style={{ backgroundColor: currentTheme.cardBg, borderColor: currentTheme.border }}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span 
                        className="px-2 py-1 rounded-full text-xs font-medium border"
                        style={{
                          backgroundColor: getSeverityColor(log.severity).bg,
                          color: getSeverityColor(log.severity).color,
                          borderColor: getSeverityColor(log.severity).border + '40'
                        }}
                      >
                        {log.severity.toUpperCase()}
                      </span>
                      <h4 className="font-medium" style={{ color: currentTheme.text }}>{log.action}</h4>
                    </div>
                    <p className="text-sm mb-1" style={{ color: currentTheme.textSecondary }}>{log.details}</p>
                    <div className="flex items-center gap-4 text-xs" style={{ color: currentTheme.textSecondary }}>
                      <span>By: {log.user}</span>
                      <span>{new Date(log.timestamp).toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Settings Tab */}
        {activeTab === 'settings' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold" style={{ color: currentTheme.text }}>System Settings</h3>
              
              <div className="p-6 rounded-xl border" style={{ backgroundColor: currentTheme.cardBg, borderColor: currentTheme.border }}>
                <h4 className="font-medium mb-3" style={{ color: currentTheme.text }}>User Management</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm" style={{ color: currentTheme.textSecondary }}>Auto-suspend flagged users</span>
                    <input type="checkbox" className="w-4 h-4" />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm" style={{ color: currentTheme.textSecondary }}>Email notifications</span>
                    <input type="checkbox" className="w-4 h-4" defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm" style={{ color: currentTheme.textSecondary }}>Task auto-moderation</span>
                    <input type="checkbox" className="w-4 h-4" defaultChecked />
                  </div>
                </div>
              </div>
            </div>
            
            <div className="space-y-4">
              <h3 className="text-lg font-semibold" style={{ color: currentTheme.text }}>Security</h3>
              
              <div className="p-6 rounded-xl border" style={{ backgroundColor: currentTheme.cardBg, borderColor: currentTheme.border }}>
                <h4 className="font-medium mb-3" style={{ color: currentTheme.text }}>Access Control</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm" style={{ color: currentTheme.textSecondary }}>Two-factor authentication</span>
                    <input type="checkbox" className="w-4 h-4" defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm" style={{ color: currentTheme.textSecondary }}>Login attempt monitoring</span>
                    <input type="checkbox" className="w-4 h-4" defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm" style={{ color: currentTheme.textSecondary }}>Session timeout (30 min)</span>
                    <input type="checkbox" className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* User Details Modal */}
      {showUserModal && selectedUser && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
          onClick={() => setShowUserModal(false)}
        >
          <div
            className="rounded-xl p-6 w-full max-w-lg bg-white shadow-2xl max-h-[90vh] overflow-y-auto"
            style={{ backgroundColor: currentTheme.cardBg }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center gap-4">
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center text-xl font-bold"
                  style={{ backgroundColor: currentTheme.accent, color: 'white' }}
                >
                  {selectedUser.avatar}
                </div>
                <div>
                  <h2 className="text-xl font-bold" style={{ color: currentTheme.text }}>
                    {selectedUser.name}
                  </h2>
                  <p className="text-sm" style={{ color: currentTheme.textSecondary }}>
                    {selectedUser.email}
                  </p>
                  <div className="flex items-center gap-2 mt-2">
                    <span 
                      className="px-2 py-1 rounded-full text-xs font-medium border"
                      style={{
                        backgroundColor: getRoleColor(selectedUser.role).bg,
                        color: getRoleColor(selectedUser.role).color,
                        borderColor: getRoleColor(selectedUser.role).border + '40'
                      }}
                    >
                      {selectedUser.role.toUpperCase()}
                    </span>
                    <span 
                      className="px-2 py-1 rounded-full text-xs font-medium border"
                      style={{
                        backgroundColor: getStatusColor(selectedUser.status).bg,
                        color: getStatusColor(selectedUser.status).color,
                        borderColor: getStatusColor(selectedUser.status).border + '40'
                      }}
                    >
                      {selectedUser.status.toUpperCase()}
                    </span>
                  </div>
                </div>
              </div>
              
              <button
                onClick={() => setShowUserModal(false)}
                className="p-2 rounded-lg hover:bg-gray-100 hover:scale-110 transition-all"
              >
                <X className="w-5 h-5" style={{ color: currentTheme.textSecondary }} />
              </button>
            </div>
            
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="text-sm font-semibold mb-2" style={{ color: currentTheme.text }}>
                    Join Date
                  </h4>
                  <p className="text-sm" style={{ color: currentTheme.textSecondary }}>
                    {new Date(selectedUser.joinDate).toLocaleDateString()}
                  </p>
                </div>
                <div>
                  <h4 className="text-sm font-semibold mb-2" style={{ color: currentTheme.text }}>
                    Last Active
                  </h4>
                  <p className="text-sm" style={{ color: currentTheme.textSecondary }}>
                    {new Date(selectedUser.lastActive).toLocaleDateString()}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="text-sm font-semibold mb-2" style={{ color: currentTheme.text }}>
                    Total Tasks
                  </h4>
                  <p className="text-2xl font-bold" style={{ color: currentTheme.text }}>
                    {selectedUser.tasksCount}
                  </p>
                </div>
                <div>
                  <h4 className="text-sm font-semibold mb-2" style={{ color: currentTheme.text }}>
                    Completed
                  </h4>
                  <p className="text-2xl font-bold" style={{ color: currentTheme.success }}>
                    {selectedUser.completedTasks}
                  </p>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-semibold mb-3" style={{ color: currentTheme.text }}>
                  User Actions
                </h4>
                <div className="space-y-3">
                  <div>
                    <label className="text-sm font-medium" style={{ color: currentTheme.text }}>
                      Change Role
                    </label>
                    <div className="flex gap-2 mt-2">
                      <button
                        onClick={() => updateUserRole(selectedUser.id, 'user')}
                        className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                          selectedUser.role === 'user' ? 'ring-2' : ''
                        }`}
                        style={{
                          backgroundColor: getRoleColor('user').bg,
                          color: getRoleColor('user').color,
                          ringColor: getRoleColor('user').border + '60'
                        }}
                      >
                        User
                      </button>
                      <button
                        onClick={() => updateUserRole(selectedUser.id, 'admin')}
                        className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                          selectedUser.role === 'admin' ? 'ring-2' : ''
                        }`}
                        style={{
                          backgroundColor: getRoleColor('admin').bg,
                          color: getRoleColor('admin').color,
                          ringColor: getRoleColor('admin').border + '60'
                        }}
                      >
                        Admin
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-medium" style={{ color: currentTheme.text }}>
                      Change Status
                    </label>
                    <div className="flex gap-2 mt-2">
                      <button
                        onClick={() => updateUserStatus(selectedUser.id, 'active')}
                        className={`px-3 py-2 rounded-lg text-sm font-medium transition-all hover:scale-105 ${
                          selectedUser.status === 'active' ? 'ring-2' : ''
                        }`}
                        style={{
                          backgroundColor: getStatusColor('active').bg,
                          color: getStatusColor('active').color,
                          ringColor: getStatusColor('active').border + '60'
                        }}
                      >
                        <UserCheck className="w-4 h-4 inline mr-1" />
                        Active
                      </button>
                      <button
                        onClick={() => updateUserStatus(selectedUser.id, 'suspended')}
                        className={`px-3 py-2 rounded-lg text-sm font-medium transition-all hover:scale-105 ${
                          selectedUser.status === 'suspended' ? 'ring-2' : ''
                        }`}
                        style={{
                          backgroundColor: getStatusColor('suspended').bg,
                          color: getStatusColor('suspended').color,
                          ringColor: getStatusColor('suspended').border + '60'
                        }}
                      >
                        <Ban className="w-4 h-4 inline mr-1" />
                        Suspend
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t" style={{ borderColor: currentTheme.border }}>
                <button
                  onClick={() => setShowUserModal(false)}
                  className="w-full py-3 rounded-lg font-medium text-white hover:scale-105 transition-all"
                  style={{ backgroundColor: currentTheme.accent }}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Task Details Modal */}
      {showTaskModal && selectedTask && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
          onClick={() => setShowTaskModal(false)}
        >
          <div
            className="rounded-xl p-6 w-full max-w-lg bg-white shadow-2xl max-h-[90vh] overflow-y-auto"
            style={{ backgroundColor: currentTheme.cardBg }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between mb-6">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  {selectedTask.flagged && (
                    <Flag className="w-5 h-5" style={{ color: currentTheme.warning }} />
                  )}
                  <h2 className="text-xl font-bold" style={{ color: currentTheme.text }}>
                    {selectedTask.title}
                  </h2>
                </div>
                <p className="text-sm mb-3" style={{ color: currentTheme.textSecondary }}>
                  By {selectedTask.userName}
                </p>
                <div className="flex items-center gap-2">
                  <span 
                    className="px-2 py-1 rounded-full text-xs font-medium border"
                    style={{
                      backgroundColor: getPriorityColor(selectedTask.priority).bg,
                      color: getPriorityColor(selectedTask.priority).color,
                      borderColor: getPriorityColor(selectedTask.priority).border + '40'
                    }}
                  >
                    {selectedTask.priority.toUpperCase()}
                  </span>
                  <span className="px-2 py-1 rounded-full text-xs font-medium border"
                        style={{
                          backgroundColor: currentTheme.hover,
                          color: currentTheme.textSecondary,
                          borderColor: currentTheme.border
                        }}>
                    {selectedTask.status.toUpperCase()}
                  </span>
                  {selectedTask.inappropriate && (
                    <span className="px-2 py-1 rounded-full text-xs font-medium border"
                          style={{
                            backgroundColor: '#fef2f2',
                            color: '#dc2626',
                            borderColor: '#ef444440'
                          }}>
                      INAPPROPRIATE
                    </span>
                  )}
                </div>
              </div>
              
              <button
                onClick={() => setShowTaskModal(false)}
                className="p-2 rounded-lg hover:bg-gray-100 hover:scale-110 transition-all"
              >
                <X className="w-5 h-5" style={{ color: currentTheme.textSecondary }} />
              </button>
            </div>
            
            <div className="space-y-6">
              <div>
                <h4 className="text-sm font-semibold mb-2" style={{ color: currentTheme.text }}>
                  Description
                </h4>
                <p className="text-sm leading-relaxed" style={{ color: currentTheme.textSecondary }}>
                  {selectedTask.description}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="text-sm font-semibold mb-2" style={{ color: currentTheme.text }}>
                    Created
                  </h4>
                  <p className="text-sm" style={{ color: currentTheme.textSecondary }}>
                    {new Date(selectedTask.createdDate).toLocaleDateString()}
                  </p>
                </div>
                <div>
                  <h4 className="text-sm font-semibold mb-2" style={{ color: currentTheme.text }}>
                    Due Date
                  </h4>
                  <p className="text-sm" style={{ color: currentTheme.textSecondary }}>
                    {new Date(selectedTask.dueDate).toLocaleDateString()}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t space-y-3" style={{ borderColor: currentTheme.border }}>
                <h4 className="text-sm font-semibold" style={{ color: currentTheme.text }}>
                  Admin Actions
                </h4>
                
                <div className="flex gap-3">
                  <button
                    onClick={() => flagTask(selectedTask.id, !selectedTask.flagged)}
                    className={`flex-1 py-2.5 rounded-lg font-medium flex items-center justify-center gap-2 hover:scale-105 transition-all`}
                    style={{ 
                      backgroundColor: selectedTask.flagged ? currentTheme.success : currentTheme.warning,
                      color: 'white'
                    }}
                  >
                    <Flag className="w-4 h-4" />
                    {selectedTask.flagged ? 'Remove Flag' : 'Flag Task'}
                  </button>
                  
                  <button
                    onClick={() => deleteTask(selectedTask.id)}
                    className="px-4 py-2.5 rounded-lg font-medium border hover:scale-105 transition-all flex items-center gap-2"
                    style={{ 
                      borderColor: currentTheme.danger,
                      color: currentTheme.danger,
                      backgroundColor: currentTheme.cardBg
                    }}
                  >
                    <Trash2 className="w-4 h-4" />
                    Delete
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPanel;