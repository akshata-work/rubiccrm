

export const CheckFeild = (data) => 
{
        for (const key in data) {
            const value = data[key];
        
            if (Array.isArray(value)) {
              // If array has objects, check if those objects are empty
              if (value.length > 0) {
                for (const item of value) {
                  if (!CheckFeild(item)) return false;
                }
              }
            } else if (typeof value === 'object' && value !== null) {
              if (!CheckFeild(value)) return false;
            } else {
              if (value && value.trim() !== '') return false;
            }
          }
          return true;
}

