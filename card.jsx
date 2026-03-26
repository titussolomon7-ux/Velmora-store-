import React from 'react'
export function Card({ children }) {
  return <div style={{background:'#111', borderRadius:16, overflow:'hidden', boxShadow:'0 10px 25px rgba(0,0,0,0.5)'}}>{children}</div>
}
export function CardContent({ children }) {
  return <div style={{padding:16}}>{children}</div>
}