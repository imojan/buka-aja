import { useState } from 'react'
import './App.css'

function App() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="container">
      <h1 className="title">Ada Surat Untukmu</h1>
      
      <div className={`envelope ${isOpen ? 'open' : ''}`}>
        <div className="envelope-flap"></div>
        <div className="envelope-body"></div>
        
        <div className={`letter ${isOpen ? 'show' : ''}`}>
          <div className="letter-content">
            <p className="letter-text">
              aku masih mau sama kamu, itu aja. 
              <br /><br />
              selebihnya ak pasrahin ke kemampuanku bagiamana bisa nahan kamu atau engga
            </p>
            <div className="signature">
              <p>- dari orang gajelas</p>
            </div>
          </div>
        </div>
      </div>

      <button 
        className="open-button" 
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? 'Tutup Surat' : 'Buka Surat'}
      </button>
    </div>
  )
}

export default App
