import React from 'react'
export function Button({ children, onClick, style }) {
  return <button onClick={onClick} style={{padding:'10px 14px', borderRadius:10, border:'none', cursor:'pointer', ...style}}>{children}</button>
}