// export const GetTableSortColumn = (leads,column,sortConfig, setSortConfig) =>
// {
//     const direction = sortConfig.key === column && sortConfig.direction === 'asc' ? 'desc' : 'asc';

//     const sortedLeads = [...leads].sort((a, b) =>
//         direction === 'asc'
//             ? a[column].toString().localeCompare(b[column]) //return the asc array
//             : b[column].toString().localeCompare(a[column]) //return desc array
//     );

//     setSortConfig({ key: column, direction }); //Storing the column value and the direction
//     return sortedLeads
// }

export const GetTableSortColumn = (leads, column, sortConfig, setSortConfig) => {
    const direction = sortConfig.key === column && sortConfig.direction === 'asc' ? 'desc' : 'asc';

    const sortedLeads = [...leads].sort((a, b) => {
        const valA = a[column] ?? ''; //if a[column] is null or undefined than valA is '' else valA is a[column]
        const valB = b[column] ?? '';

        return direction === 'asc'
            ? valA.toString().localeCompare(valB.toString())
            : valB.toString().localeCompare(valA.toString());
    });

    setSortConfig({ key: column, direction });
    return sortedLeads;
};