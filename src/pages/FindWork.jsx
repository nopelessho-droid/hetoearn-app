import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

function FindWork() {
  const navigate = useNavigate()
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    axios.get('http://localhost:5000/api/jobs')
      .then(res => { setJobs(res.data); setLoading(false) })
      .catch(() => setLoading(false))
  }, [])

  if (loading) return (
    <div style={{ minHeight: '100vh', background: '#0f0f0f', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <p>Loading...</p>
    </div>
  )

  return (
    <div style={{ minHeight: '100vh', background: '#0f0f0f', color: '#fff', fontFamily: 'sans-serif', padding: '20px' }}>
      <button onClick={() => navigate('/')} style={{ background: 'none', border: 'none', color: '#aaa', fontSize: '1rem', cursor: 'pointer', marginBottom: '16px' }}>← Back</button>
      <h2 style={{ marginBottom: '20px' }}>💼 Find Work</h2>

      {jobs.length === 0 && <p style={{ color: '#aaa' }}>Abhi koi job nahi hai!</p>}

      {jobs.map(job => (
        <div key={job.id} style={{ background: '#1a1a1a', borderRadius: '12px', padding: '16px', marginBottom: '14px', border: '1px solid #2a2a2a' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
            <h3 style={{ margin: 0 }}>{job.title}</h3>
            <span style={{ background: job.status === 'Open' ? '#059669' : '#d97706', padding: '4px 10px', borderRadius: '20px', fontSize: '0.75rem' }}>{job.status}</span>
          </div>
          <p style={{ color: '#aaa', margin: '4px 0', fontSize: '0.9rem' }}>{job.description}</p>
          <p style={{ color: '#fff', margin: '4px 0', fontWeight: '600' }}>💰 Rs.{job.price}</p>
          <div style={{ display: 'flex', gap: '10px', marginTop: '12px' }}>
            <a href={`https://wa.me/${job.contact}`} target="_blank" style={{ flex: 1, background: '#25D366', color: '#fff', border: 'none', padding: '10px', borderRadius: '8px', textAlign: 'center', textDecoration: 'none', fontWeight: '600' }}>Contact</a>
            <button style={{ flex: 1, background: '#7c3aed', color: '#fff', border: 'none', padding: '10px', borderRadius: '8px', cursor: 'pointer', fontWeight: '600' }}>Submit Proof</button>
          </div>
        </div>
      ))}
    </div>
  )
}

export default FindWork