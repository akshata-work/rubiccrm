import React, { useContext } from 'react';
import { NetworkContext } from './NetworkContext';

const OfflineBanner = () => {
  const { isOnline } = useContext(NetworkContext);
  //console.log('isOnline:',isOnline)

  if (!isOnline) //false means offline
    {
    return (
      <div style={{
        position: 'fixed',
        top: 0,
        width: '100%',
        backgroundColor: 'rgb(37 121 161)',
        color: 'white',
        textAlign: 'center',
        padding: '10px',
        zIndex: 1000
      }}>
        ⚠️ You are currently offline. Please check your internet connection.
      </div>
    );
  }

  return null;
};

export default OfflineBanner;