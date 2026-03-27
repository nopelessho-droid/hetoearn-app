import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

function PostWork() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ title: '', description: '', price: '', contact: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async () => {
    if (!form.title || !form.price || !form.contact) { alert('Sabhi fields bharo!'); return }
    try {
      await axios.post('http://localhost:5000/api/jobs', form)
      setSubmitted(true)
      setTimeout(() => navigate('/'), 2000)
    } catch (err) {
      alert('Error! Backend chal raha hai?')
    }
  }

  if (submitted) return (<div style={{minHeight:'100vh',background:'#0f0f0f',color:'#fff',display:'flex',alignItems:'center',justifyContent:'center'}}><div style={{textAlign:'center'}}><div style={{fontSize:'3rem'}}>OK</div><h2>Work Posted!</h2></div></div>)

  return (
    <div style={{minHeight:'100vh',background:'#0f0f0f',color:'#fff',fontFamily:'sans-serif',padding:'20px'}}>
      <button onClick={() => navigate('/')} style={{background:'none',border:'none',color:'#aaa',fontSize:'1rem',cursor:'pointer',marginBottom:'16px'}}>Back</button>
      <h2 style={{marginBottom:'24px'}}>Post Work</h2>
      <div style={{display:'flex',flexDirection:'column',gap:'16px',maxWidth:'400px'}}>
        <input placeholder='Work Title' value={form.title} onChange={e => setForm({...form,title:e.target.value})} style={{background:'#1a1a1a',border:'1px solid #2a2a2a',borderRadius:'8px',padding:'12px',color:'#fff'}} />
        <textarea placeholder='Description' value={form.description} onChange={e => setForm({...form,description:e.target.value})} style={{background:'#1a1a1a',border:'1px solid #2a2a2a',borderRadius:'8px',padding:'12px',color:'#fff',height:'100px',resize:'none'}} />
        <input placeholder='Price' type='number' value={form.price} onChange={e => setForm({...form,price:e.target.value})} style={{background:'#1a1a1a',border:'1px solid #2a2a2a',borderRadius:'8px',padding:'12px',color:'#fff'}} />
        <input placeholder='91XXXXXXXXXX' value={form.contact} onChange={e => setForm({...form,contact:e.target.value})} style={{background:'#1a1a1a',border:'1px solid #2a2a2a',borderRadius:'8px',padding:'12px',color:'#fff'}} />
        <button onClick={handleSubmit} style={{background:'#059669',color:'#fff',border:'none',padding:'14px',borderRadius:'10px',cursor:'pointer',fontWeight:'600'}}>Post Work</button>
      </div>
    </div>
  )
}
export default PostWork
