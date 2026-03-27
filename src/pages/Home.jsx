import { useNavigate } from 'react-router-dom'

function Home() {
  const navigate = useNavigate()
  return (
    <div style={{minHeight:'100vh',background:'#0f0f0f',color:'#fff',display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',fontFamily:'sans-serif'}}>
      <h1 style={{fontSize:'2.5rem',marginBottom:'8px'}}>HeToEarn</h1>
      <p style={{color:'#aaa',marginBottom:'40px',fontSize:'1.1rem'}}>Turn Skills Into Cash</p>
      <div style={{display:'flex',flexDirection:'column',gap:'14px',width:'280px'}}>
        <button onClick={() => navigate('/find-work')} style={{background:'#7c3aed',color:'#fff',border:'none',padding:'14px',borderRadius:'10px',fontSize:'1rem',cursor:'pointer',fontWeight:'600'}}>Find Work</button>
        <button onClick={() => navigate('/post-work')} style={{background:'#059669',color:'#fff',border:'none',padding:'14px',borderRadius:'10px',fontSize:'1rem',cursor:'pointer',fontWeight:'600'}}>Post Work</button>
        <button onClick={() => navigate('/learn')} style={{background:'#2563eb',color:'#fff',border:'none',padding:'14px',borderRadius:'10px',fontSize:'1rem',cursor:'pointer',fontWeight:'600'}}>Learn Skills</button>
        <button onClick={() => navigate('/teach')} style={{background:'#d97706',color:'#fff',border:'none',padding:'14px',borderRadius:'10px',fontSize:'1rem',cursor:'pointer',fontWeight:'600'}}>Teach Skills</button>
        <button onClick={() => navigate('/profile')} style={{background:'#1a1a1a',color:'#fff',border:'1px solid #2a2a2a',padding:'14px',borderRadius:'10px',fontSize:'1rem',cursor:'pointer',fontWeight:'600'}}>My Profile</button>
      </div>
    </div>
  )
}

export default Home
