import React, { createContext, useContext, useState, useCallback } from "react";

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(mockUsers[0]);
  const [users, setUsers] = useState(mockUsers);
  const [projects, setProjects] = useState(mockProjects);
  const [issues, setIssues] = useState(mockIssues);
  const [notifications, setNotifications] = useState(mockNotifications);
  const [activities, setActivities] = useState(mockActivities);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Authentication
  const login = useCallback(
    (email, password) => {
      const user = users.find((u) => u.email === email);
      if (user) {
        setCurrentUser(user);
        setIsAuthenticated(true);
        return true;
      }
      return false;
    },
    [users],
  );

  const logout = useCallback(() => {
    setCurrentUser(null);
    setIsAuthenticated(false);
  }, []);

  // Issue Management
  const createIssue = useCallback(
    (issueData) => {
      const newIssue = {
        id: `BUG-${String(issues.length + 1).padStart(3, "0")}`,
        ...issueData,
        createdDate: new Date().toISOString().split("T")[0],
      };
      setIssues([...issues, newIssue]);
      return newIssue;
    },
    [issues],
  );

  const updateIssue = useCallback(
    (issueId, updates) => {
      setIssues(
        issues.map((issue) =>
          issue.id === issueId ? { ...issue, ...updates } : issue,
        ),
      );
    },
    [issues],
  );

  const deleteIssue = useCallback(
    (issueId) => {
      setIssues(issues.filter((issue) => issue.id !== issueId));
    },
    [issues],
  );

  // Project Management
  const createProject = useCallback(
    (projectData) => {
      const newProject = {
        id: projects.length + 1,
        ...projectData,
        totalIssues: 0,
        createdDate: new Date().toISOString().split("T")[0],
      };
      setProjects([...projects, newProject]);
      return newProject;
    },
    [projects],
  );

  const updateProject = useCallback(
    (projectId, updates) => {
      setProjects(
        projects.map((project) =>
          project.id === projectId ? { ...project, ...updates } : project,
        ),
      );
    },
    [projects],
  );

  const deleteProject = useCallback(
    (projectId) => {
      setProjects(projects.filter((project) => project.id !== projectId));
    },
    [projects],
  );

  // User Management
  const createUser = useCallback(
    (userData) => {
      const newUser = {
        id: users.length + 1,
        ...userData,
        status: "active",
      };
      setUsers([...users, newUser]);
      return newUser;
    },
    [users],
  );

  const updateUser = useCallback(
    (userId, updates) => {
      setUsers(
        users.map((user) =>
          user.id === userId ? { ...user, ...updates } : user,
        ),
      );
    },
    [users],
  );

  const deleteUser = useCallback(
    (userId) => {
      setUsers(users.filter((user) => user.id !== userId));
    },
    [users],
  );

  // Notification Management
  const markNotificationAsRead = useCallback(
    (notificationId) => {
      setNotifications(
        notifications.map((notification) =>
          notification.id === notificationId
            ? { ...notification, read: true }
            : notification,
        ),
      );
    },
    [notifications],
  );

  const markAllNotificationsAsRead = useCallback(() => {
    setNotifications(
      notifications.map((notification) => ({
        ...notification,
        read: true,
      })),
    );
  }, [notifications]);

  const deleteNotification = useCallback(
    (notificationId) => {
      setNotifications(
        notifications.filter(
          (notification) => notification.id !== notificationId,
        ),
      );
    },
    [notifications],
  );

  // Get statistics
  const getStats = useCallback(() => {
    return getDashboardStats();
  }, []);

  const value = {
    // User
    currentUser,
    isAuthenticated,
    login,
    logout,

    // Users
    users,
    createUser,
    updateUser,
    deleteUser,

    // Projects
    projects,
    createProject,
    updateProject,
    deleteProject,

    // Issues
    issues,
    createIssue,
    updateIssue,
    deleteIssue,

    // Notifications
    notifications,
    markNotificationAsRead,
    markAllNotificationsAsRead,
    deleteNotification,

    // Activities
    activities,

    // Statistics
    getStats,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
};
