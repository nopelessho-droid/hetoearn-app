import { useNavigate } from 'react-router-dom'

function Learn() {
  const navigate = useNavigate()
  const skills = [
    { id: 1, title: 'Video Editing', category: 'Editing', type: 'Free', link: 'https://youtube.com', teacher: 'Rahul', price: null },
    { id: 2, title: 'Logo Design', category: 'Design', type: 'Paid', link: null, teacher: 'Amit', price: 'Rs.299' },
    { id: 3, title: 'Spoken English', category: 'English', type: 'Free', link: 'https://youtube.com', teacher: 'Priya', price: null },
    { id: 4, title: 'Gaming Tips', category: 'Gaming', type: 'Paid', link: null, teacher: 'Rohan', price: 'Rs.199' },
  ]
  return (
    <div style={{minHeight:'100vh',background:'#0f0f0f',color:'#fff',fontFamily:'sans-serif',padding:'20px'}}>
      <button onClick={() => navigate('/')} style={{background:'none',border:'none',color:'#aaa',fontSize:'1rem',cursor:'pointer',marginBottom:'16px'}}>Back</button>
      <h2 style={{marginBottom:'20px'}}>Learn Skills</h2>
      {skills.map(skill => (
        <div key={skill.id} style={{background:'#1a1a1a',borderRadius:'12px',padding:'16px',marginBottom:'14px',border:'1px solid #2a2a2a'}}>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:'8px'}}>
            <h3 style={{margin:0}}>{skill.title}</h3>
            <span style={{background:skill.type==='Free'?'#059669':'#7c3aed',padding:'4px 10px',borderRadius:'20px',fontSize:'0.75rem'}}>{skill.type}</span>
          </div>
          <p style={{color:'#aaa',margin:'4px 0',fontSize:'0.85rem'}}>{skill.category} - {skill.teacher}</p>
          {skill.price && <p style={{color:'#d97706',margin:'4px 0',fontWeight:'600'}}>{skill.price}</p>}
          <div style={{marginTop:'12px'}}>
            {skill.type==='Free'
              ? <a href={skill.link} target='_blank' style={{display:'block',background:'#059669',color:'#fff',padding:'10px',borderRadius:'8px',textAlign:'center',textDecoration:'none',fontWeight:'600'}}>Watch Free</a>
              : <button style={{width:'100%',background:'#7c3aed',color:'#fff',border:'none',padding:'10px',borderRadius:'8px',cursor:'pointer',fontWeight:'600'}}>Buy Now</button>
            }
          </div>
        </div>
      ))}
    </div>
  )
}
export default Learn
