export const GetTableSortColumn = (leads,column,sortConfig, setSortConfig) =>
{
    const direction = sortConfig.key === column && sortConfig.direction === 'asc' ? 'desc' : 'asc';

    const sortedLeads = [...leads].sort((a, b) =>
        direction === 'asc'
            ? a[column].localeCompare(b[column]) //return the asc array
            : b[column].localeCompare(a[column]) //return desc array
    );

    setSortConfig({ key: column, direction }); //Storing the column value and the direction
    return sortedLeads
}