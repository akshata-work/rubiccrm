export const handleHeaderCheckbox = (leads,setSelectedRows,selectAll) =>
{
    if (selectAll) {
        setSelectedRows([]);  // Uncheck all rows
    } else {
        setSelectedRows(leads.map((lead,index) => index)); // Check all rows
    }
}

export const handleRowCheckbox = (id,setSelectedRows) => {
    setSelectedRows([id]);//adding it to the array
};