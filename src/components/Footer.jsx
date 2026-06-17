import { Link } from "react-router-dom"

export const Footer = () => {
  return (
    <>
    <center>
    <footer className="text-center py-4 mt-4">
      <ul className="nav justify-content-center mb-2">
        <li className="nav-item"><Link className="nav-Link text-muted">Home</Link></li>
        <li className="nav-item"><Link className="nav-Link text-muted">Features</Link></li>
        <li className="nav-item"><Link className="nav-Link text-muted">Pricing</Link></li>
        <li className="nav-item"><Link  className="nav-Link text-muted">FAQs</Link></li>
        <li className="nav-item"><Link className="nav-Link text-muted">About</Link></li>
      </ul>
      <p className="text-muted">© 2025 Company, Inc</p>
    </footer>
    </center>
    </>

        
    )
}