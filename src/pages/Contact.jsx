import { useNavigate } from "react-router-dom"


const Contact = () => {

  // creating navigate function
  const navigate = useNavigate();

  return (
    <div>
      <h1>Contact</h1>
      <div className="contact-buttons">
        <button onClick={() => navigate('info')}>Contact Info</button>
        <button onClick={() => navigate('form')}>Contact Form</button>
      </div>
    </div>
  )
}

export default Contact
