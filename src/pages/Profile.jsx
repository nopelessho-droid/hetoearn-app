import { useNavigate } from 'react-router-dom'

function Profile() {
  const navigate = useNavigate()
  const user = { name: 'Rahul Kumar', xp: 150, level: 'Helper', earnings: 2500, rating: 4.5, jobs: 12 }
  return (
    <div style={{minHeight:'100vh',background:'#0f0f0f',color:'#fff',fontFamily:'sans-serif',padding:'20px'}}>
      <button onClick={() => navigate('/')} style={{background:'none',border:'none',color:'#aaa',fontSize:'1rem',cursor:'pointer',marginBottom:'16px'}}>Back</button>
      <div style={{textAlign:'center',marginBottom:'30px'}}>
        <div style={{width:'80px',height:'80px',borderRadius:'50%',background:'#1a1a1a',border:'3px solid #7c3aed',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'2rem',margin:'0 auto 12px'}}>👤</div>
        <h2 style={{margin:'0 0 6px'}}>{user.name}</h2>
        <span style={{background:'#2563eb',padding:'4px 14px',borderRadius:'20px',fontSize:'0.85rem',fontWeight:'600'}}>{user.level}</span>
      </div>
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'12px',marginBottom:'24px'}}>
        <div style={{background:'#1a1a1a',borderRadius:'12px',padding:'16px',textAlign:'center',border:'1px solid #2a2a2a'}}><div style={{fontSize:'1.8rem',fontWeight:'700',color:'#7c3aed'}}>{user.xp}</div><div style={{color:'#aaa',fontSize:'0.85rem',marginTop:'4px'}}>XP Points</div></div>
        <div style={{background:'#1a1a1a',borderRadius:'12px',padding:'16px',textAlign:'center',border:'1px solid #2a2a2a'}}><div style={{fontSize:'1.8rem',fontWeight:'700',color:'#059669'}}>Rs.{user.earnings}</div><div style={{color:'#aaa',fontSize:'0.85rem',marginTop:'4px'}}>Total Earned</div></div>
        <div style={{background:'#1a1a1a',borderRadius:'12px',padding:'16px',textAlign:'center',border:'1px solid #2a2a2a'}}><div style={{fontSize:'1.8rem',fontWeight:'700',color:'#d97706'}}>{user.rating}</div><div style={{color:'#aaa',fontSize:'0.85rem',marginTop:'4px'}}>Rating</div></div>
        <div style={{background:'#1a1a1a',borderRadius:'12px',padding:'16px',textAlign:'center',border:'1px solid #2a2a2a'}}><div style={{fontSize:'1.8rem',fontWeight:'700',color:'#2563eb'}}>{user.jobs}</div><div style={{color:'#aaa',fontSize:'0.85rem',marginTop:'4px'}}>Jobs Done</div></div>
      </div>
      <div style={{background:'#1a1a1a',borderRadius:'12px',padding:'16px',border:'1px solid #2a2a2a'}}>
        <h3 style={{margin:'0 0 12px',color:'#aaa',fontSize:'0.9rem'}}>XP Progress - Expert (500 XP)</h3>
        <div style={{background:'#2a2a2a',borderRadius:'20px',height:'10px',overflow:'hidden'}}>
          <div style={{background:'#7c3aed',height:'100%',width:((user.xp/500)*100)+'%',borderRadius:'20px'}}></div>
        </div>
        <div style={{display:'flex',justifyContent:'space-between',marginTop:'6px'}}>
          <span style={{color:'#aaa',fontSize:'0.75rem'}}>{user.xp} XP</span>
          <span style={{color:'#aaa',fontSize:'0.75rem'}}>500 XP</span>
        </div>
      </div>
    </div>
  )
}
export default Profile
