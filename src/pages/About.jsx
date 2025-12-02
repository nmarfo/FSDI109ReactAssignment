import { useState } from 'react'
import './About.css'

function About() {
  const [isEmailVisible, setIsEmailVisible] = useState(false);

  function showEmailInformation() {
    console.log("Show email Information");
  }

  return (
    <div className='text-center'>
      <h1>About React</h1>

      {/* Show this message only when the email is hidden */}
      {!isEmailVisible && (
        <p>Click the button to reveal my email address</p>
      )}

      <button
        onClick={() => {
          showEmailInformation();
          setIsEmailVisible(prev => !prev); // toggle state
        }}
      >
        {isEmailVisible ? 'Hide Email' : 'Show Email'}
      </button>

      {/* Show the email only when isEmailVisible is true */}
      {isEmailVisible && (
        <p className="email">react@sdgku.edu</p>
      )}
    </div>
  )
}

export default About
