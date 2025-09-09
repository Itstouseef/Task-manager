import React from 'react'
import './ProfileCard.css'

function ProfileCard({ name, age, skills }) { //props destructuring

  return (
    <div className='card'>
      <h2>{name}</h2>
      <p>Age: {age}</p>
      <h4>Skills</h4>
      <ul>
        {skills.map((skill, index) => (
          <li key={index}>{skill}</li>//using index as key
        ))}
      </ul>
    </div>
  )
}

export default ProfileCard;
