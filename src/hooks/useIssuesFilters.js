import { useState, useMemo } from "react";
import { filterIssues, sortIssues, paginate } from "../../utils/helpers";

export const useIssueFilters = (issues) => {
  const [filters, setFilters] = useState({
    search: "",
    status: "",
    priority: "",
    severity: "",
    projectId: "",
    assignedTo: "",
  });

  const [sortBy, setSortBy] = useState("createdDate");
  const [sortOrder, setSortOrder] = useState("desc");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const filteredIssues = useMemo(() => {
    return filterIssues(issues, filters);
  }, [issues, filters]);

  const sortedIssues = useMemo(() => {
    return sortIssues(filteredIssues, sortBy, sortOrder);
  }, [filteredIssues, sortBy, sortOrder]);

  const paginatedIssues = useMemo(() => {
    return paginate(sortedIssues, currentPage, pageSize);
  }, [sortedIssues, currentPage, pageSize]);

  const updateFilter = (filterName, value) => {
    setFilters((prev) => ({
      ...prev,
      [filterName]: value,
    }));
    setCurrentPage(1);
  };

  const clearFilters = () => {
    setFilters({
      search: "",
      status: "",
      priority: "",
      severity: "",
      projectId: "",
      assignedTo: "",
    });
    setCurrentPage(1);
  };

  const updateSort = (newSortBy) => {
    if (sortBy === newSortBy) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortBy(newSortBy);
      setSortOrder("asc");
    }
  };

  return {
    filters,
    updateFilter,
    clearFilters,
    sortBy,
    sortOrder,
    updateSort,
    currentPage,
    setCurrentPage,
    pageSize,
    setPageSize,
    filteredIssues,
    sortedIssues,
    paginatedIssues,
  };
};
