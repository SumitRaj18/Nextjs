"use client"
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation'
import React from 'react'

const Buttton = () => {
  // 1. Use the reactive state from your Context
  const { user, setUser, isLoading } = useAuth();
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user"); // Clean up storage
    setUser(null); // 2. This triggers the instant UI update!
    router.replace('/login');
  };
  if (isLoading) {
    return <div>Loading ...</div>
  }

  return (
    <div>
      {/* 3. Check 'user' from Context instead of local state/storage */}
      {user ? (
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <button style={styles.button}>{user.name}</button>
          <button 
            style={{
              backgroundColor: 'red',
              cursor: "pointer",
              color: 'white',
              height: '40px',
              width: "80px",
              borderRadius: '10px',
              border: 'none'
            }} 
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      ) : (
        <button style={styles.button} onClick={() => router.replace('/login')}>
          Login
        </button>
      )}
    </div>
  )
}

const styles = {
  button: {
    backgroundColor: '#0070f3',
    color: 'white',
    border: 'none',
    padding: '8px 16px',
    borderRadius: '5px',
    cursor: 'pointer',
  }
}

export default Buttton