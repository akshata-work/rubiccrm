

export function ActiveClienteleCSV(leadsData,headers) {
    if(leadsData.length !== 0)
        {
          let csvContent = '';
        
        // Add headers
        csvContent += headers.map(header => `"${header.label}"`).join(',') + '\n';
    
        // Add data rows
        leadsData.forEach(item => {
          const row = headers.map(header => {
            
            const value = item[header.key];
            return `"${value == null ? '' : value}"`;//handles if value is undefined or null
          });
          csvContent += row.join(',') + '\n';
        });
    
        // Create blob and download
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
    
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', 'Active Clientele Report.csv');
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    
        }
}

