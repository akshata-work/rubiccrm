import React from 'react'

export default function GetTwoWordAndDot(val) //val should be string
{
    if (!val || !val.trim()) return '-';

    const uniqueNames = [...new Set(val.split(',').map(name => name.trim()).filter(Boolean))];

    if (uniqueNames.length === 0) return '-';
    if (uniqueNames.length === 1) return uniqueNames[0];

    return uniqueNames.slice(0, 2).join(' , ') + ' ...';
}

