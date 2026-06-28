// Format date to readable string
export const formatDate = (dateString) => {
  if (!dateString) return "";
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

// Format date with time
export const formatDateTime = (dateString) => {
  if (!dateString) return "";
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

// Get relative time (e.g., "2 hours ago")
export const getRelativeTime = (dateString) => {
  if (!dateString) return "";
  const date = new Date(dateString);
  const now = new Date();
  const seconds = Math.floor((now - date) / 1000);

  if (seconds < 60) return "just now";
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  if (seconds < 604800) return `${Math.floor(seconds / 86400)}d ago`;

  return formatDate(dateString);
};

// Get priority badge color
export const getPriorityColor = (priority) => {
  switch (priority?.toLowerCase()) {
    case "critical":
      return "bg-red-100 text-red-800";
    case "high":
      return "bg-orange-100 text-orange-800";
    case "medium":
      return "bg-yellow-100 text-yellow-800";
    case "low":
      return "bg-green-100 text-green-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
};

// Get severity badge color
export const getSeverityColor = (severity) => {
  switch (severity?.toLowerCase()) {
    case "critical":
      return "bg-red-100 text-red-800";
    case "high":
      return "bg-orange-100 text-orange-800";
    case "medium":
      return "bg-yellow-100 text-yellow-800";
    case "low":
      return "bg-blue-100 text-blue-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
};

// Get status badge color
export const getStatusColor = (status) => {
  switch (status?.toLowerCase()) {
    case "open":
      return "bg-red-100 text-red-800";
    case "in-progress":
      return "bg-blue-100 text-blue-800";
    case "resolved":
      return "bg-green-100 text-green-800";
    case "closed":
      return "bg-gray-100 text-gray-800";
    case "active":
      return "bg-green-100 text-green-800";
    case "inactive":
      return "bg-gray-100 text-gray-800";
    case "planning":
      return "bg-purple-100 text-purple-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
};

// Get role badge color
export const getRoleColor = (role) => {
  switch (role?.toLowerCase()) {
    case "administrator":
      return "bg-purple-100 text-purple-800";
    case "project manager":
      return "bg-blue-100 text-blue-800";
    case "developer":
      return "bg-green-100 text-green-800";
    case "tester":
      return "bg-orange-100 text-orange-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
};

// Truncate text
export const truncateText = (text, length = 50) => {
  if (!text) return "";
  return text.length > length ? `${text.substring(0, length)}...` : text;
};

// Get initials from name
export const getInitials = (name) => {
  if (!name) return "";
  return name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .toUpperCase()
    .substring(0, 2);
};

// Count issues by status
export const countIssuesByStatus = (issues) => {
  return {
    open: issues.filter((i) => i.status === "open").length,
    inProgress: issues.filter((i) => i.status === "in-progress").length,
    resolved: issues.filter((i) => i.status === "resolved").length,
  };
};

// Count issues by priority
export const countIssuesByPriority = (issues) => {
  return {
    critical: issues.filter((i) => i.priority === "critical").length,
    high: issues.filter((i) => i.priority === "high").length,
    medium: issues.filter((i) => i.priority === "medium").length,
    low: issues.filter((i) => i.priority === "low").length,
  };
};

// Count issues by severity
export const countIssuesBySeverity = (issues) => {
  return {
    critical: issues.filter((i) => i.severity === "critical").length,
    high: issues.filter((i) => i.severity === "high").length,
    medium: issues.filter((i) => i.severity === "medium").length,
    low: issues.filter((i) => i.severity === "low").length,
  };
};

// Filter issues
export const filterIssues = (issues, filters) => {
  return issues.filter((issue) => {
    if (filters.status && issue.status !== filters.status) return false;
    if (filters.priority && issue.priority !== filters.priority) return false;
    if (filters.severity && issue.severity !== filters.severity) return false;
    if (filters.projectId && issue.projectId !== filters.projectId)
      return false;
    if (filters.assignedTo && issue.assignedTo !== filters.assignedTo)
      return false;
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      return (
        issue.title.toLowerCase().includes(searchLower) ||
        issue.id.toLowerCase().includes(searchLower) ||
        issue.description.toLowerCase().includes(searchLower)
      );
    }
    return true;
  });
};

// Sort issues
export const sortIssues = (issues, sortBy = "createdDate", order = "desc") => {
  const sorted = [...issues].sort((a, b) => {
    let aValue = a[sortBy];
    let bValue = b[sortBy];

    if (typeof aValue === "string") {
      aValue = aValue.toLowerCase();
      bValue = bValue.toLowerCase();
    }

    if (aValue < bValue) return order === "asc" ? -1 : 1;
    if (aValue > bValue) return order === "asc" ? 1 : -1;
    return 0;
  });

  return sorted;
};

// Paginate array
export const paginate = (array, pageNumber = 1, pageSize = 10) => {
  const startIndex = (pageNumber - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  return {
    data: array.slice(startIndex, endIndex),
    total: array.length,
    pageNumber,
    pageSize,
    totalPages: Math.ceil(array.length / pageSize),
  };
};

// Generate chart data for issues by status
export const getIssuesChartData = (issues) => {
  const counts = countIssuesByStatus(issues);
  return [
    { name: "Open", value: counts.open, fill: "#ef4444" },
    { name: "In Progress", value: counts.inProgress, fill: "#3b82f6" },
    { name: "Resolved", value: counts.resolved, fill: "#10b981" },
  ];
};

// Generate chart data for issues by priority
export const getIssuesPriorityChartData = (issues) => {
  const counts = countIssuesByPriority(issues);
  return [
    { name: "Critical", value: counts.critical, fill: "#dc2626" },
    { name: "High", value: counts.high, fill: "#f97316" },
    { name: "Medium", value: counts.medium, fill: "#eab308" },
    { name: "Low", value: counts.low, fill: "#22c55e" },
  ];
};

// Generate monthly data for chart
export const getMonthlyIssuesData = (issues) => {
  const monthlyData = {};
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  issues.forEach((issue) => {
    const date = new Date(issue.createdDate);
    const monthYear = `${months[date.getMonth()]} ${date.getDate()}`;
    monthlyData[monthYear] = (monthlyData[monthYear] || 0) + 1;
  });

  return Object.entries(monthlyData).map(([month, count]) => ({
    month,
    issues: count,
  }));
};

// Calculate resolution rate
export const getResolutionRate = (issues) => {
  if (issues.length === 0) return 0;
  const resolved = issues.filter((i) => i.status === "resolved").length;
  return Math.round((resolved / issues.length) * 100);
};

// Get recent issues
export const getRecentIssues = (issues, limit = 10) => {
  return [...issues]
    .sort((a, b) => new Date(b.createdDate) - new Date(a.createdDate))
    .slice(0, limit);
};
