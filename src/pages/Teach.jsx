import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Teach() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ title: '', type: 'Live Class', price: '', description: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = () => {
    if (!form.title || !form.price) { alert('Sabhi fields bharo!'); return }
    setSubmitted(true)
    setTimeout(() => navigate('/'), 2000)
  }

  if (submitted) return (<div style={{minHeight:'100vh',background:'#0f0f0f',color:'#fff',display:'flex',alignItems:'center',justifyContent:'center'}}><div style={{textAlign:'center'}}><div style={{fontSize:'3rem'}}>OK</div><h2>Teaching Posted!</h2></div></div>)

  return (
    <div style={{minHeight:'100vh',background:'#0f0f0f',color:'#fff',fontFamily:'sans-serif',padding:'20px'}}>
      <button onClick={() => navigate('/')} style={{background:'none',border:'none',color:'#aaa',fontSize:'1rem',cursor:'pointer',marginBottom:'16px'}}>Back</button>
      <h2 style={{marginBottom:'24px'}}>Teach Skills</h2>
      <div style={{display:'flex',flexDirection:'column',gap:'16px',maxWidth:'400px'}}>
        <div><label style={{color:'#aaa',fontSize:'0.85rem'}}>Skill Title</label><input placeholder='Video Editing' value={form.title} onChange={e => setForm({...form,title:e.target.value})} style={{width:'100%',background:'#1a1a1a',border:'1px solid #2a2a2a',borderRadius:'8px',padding:'12px',color:'#fff',fontSize:'1rem',marginTop:'6px',boxSizing:'border-box'}} /></div>
        <div><label style={{color:'#aaa',fontSize:'0.85rem'}}>Type</label><select value={form.type} onChange={e => setForm({...form,type:e.target.value})} style={{width:'100%',background:'#1a1a1a',border:'1px solid #2a2a2a',borderRadius:'8px',padding:'12px',color:'#fff',fontSize:'1rem',marginTop:'6px'}}><option>Live Class</option><option>Guidance</option><option>Course</option></select></div>
        <div><label style={{color:'#aaa',fontSize:'0.85rem'}}>Price</label><input placeholder='299' type='number' value={form.price} onChange={e => setForm({...form,price:e.target.value})} style={{width:'100%',background:'#1a1a1a',border:'1px solid #2a2a2a',borderRadius:'8px',padding:'12px',color:'#fff',fontSize:'1rem',marginTop:'6px',boxSizing:'border-box'}} /></div>
        <div><label style={{color:'#aaa',fontSize:'0.85rem'}}>Description</label><textarea placeholder='Kya sikhayoge?' value={form.description} onChange={e => setForm({...form,description:e.target.value})} style={{width:'100%',background:'#1a1a1a',border:'1px solid #2a2a2a',borderRadius:'8px',padding:'12px',color:'#fff',fontSize:'1rem',marginTop:'6px',boxSizing:'border-box',height:'100px',resize:'none'}} /></div>
        <button onClick={handleSubmit} style={{background:'#d97706',color:'#fff',border:'none',padding:'14px',borderRadius:'10px',fontSize:'1rem',cursor:'pointer',fontWeight:'600'}}>Post Teaching</button>
      </div>
    </div>
  )
}
export default Teach
