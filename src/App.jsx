import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import profilePic from './images/profile.jpg';

function LeftContainer() {
  return <div className="leftContainer">
    <ProfileContainer />
    <ContactContainer text="Contact"/>
    <ContactContents />
    <SkillsContainer text="Skills"/>
    <SkillsContents />
  </div>;
}

function ProfileContainer() {
  return <div className="profileContainer">
    <img src={profilePic} alt="Profile Picture"/>
    <NameContainer name="Glenn"/>
    <NameContainer name="Peña"/>
  </div>;
}

function NameContainer(props) {
  return <div className="nameContainer">{props.name}</div>;
}

function ContactContainer(props) {
  return <div className="contactContainer">{props.text}</div>;
}

function ContactContents(props) {
  return <div className="contactContents">{props.title}
  <b>Address</b>
  <p>Sta. Catalina San Luis Pampanga</p>
  <b>Phone</b>
  <p>+639287997830</p>
  <b>E-mail</b>
  <p>gppena.student@ua.edu.ph</p>
  </div>;
}

function SkillsContainer(props) {
  return <div className="skillsContainer">{props.text}</div>;
}

function SkillsContents(props) {
  return <div className="skillsContents">{props.list}
    <ul>
      <li>Able to manage time effectively and meet deadlines</li>
      <li>Strong critical thinking and problem-solving skills</li>
      <li>Knowledgeable in programming languages such as C++, Javascript, Python, HTML, and CSS</li>
      <li>Experienced in teamwork and collaboration on projects</li>
      <li>Quick to adapt and eager to learn new technologies</li>
    </ul>
  </div>;
}


function RightContainer() {
  return <div className="rightContainer">
    <RightHeader />
    <Education title="Education"/>
    <EducationContainer />
    <Experience title="Experience"/>
    <ExperienceContainer />
  </div>;
}

function RightHeader() {
  return <div className="rightHeader">
    <p>A motivated STEM graduate and now a college student who is eager to grow in the IT field. My work immersion at Global Aseana Business Corporation gave me hands-on experience with office tasks and teamwork, while my role as 3rd Year Representative and Sports Coordinator in SSITE helped me build leadership and organizational skills. I’m currently improving my programming and web development skills, and I’m passionate about pursuing a future career in technology where I can contribute and continue learning.</p>
  </div>;
}

function Education(props) {
  return <div className="education">{props.title}</div>;
}

function EducationContainer() {
  return <div className="educationContainer">
    <EducationLeft />
    <EducationRight />
  </div>;
}

function EducationRight() {
  return <div className="educationRight">
    <b>Junior High School: Graduated with High Honors</b>
    <p>San Luis National High School - San Luis, Pampanga</p>
    <b>Senior High School (STEM Strand): Graduated with High Honors</b>
    <p>San Luis National High School - San Luis, Pampanga</p>
  </div>;
}

function EducationLeft() {
  return <div className="educationLeft"></div>;
}

function Experience(props) {
  return <div className="experience">{props.title}</div>;
}

function ExperienceContainer() {
  return <div className="experienceContainer">
    <ExperienceEntryContainer />
  </div>;
}

function ExperienceEntryContainer() {
  return <div className="experienceEntryContainer">
    <div className="experienceEntry">
    <ExperienceLeft text="2022"/>
    <ExperienceRight 
      title="Work Immersion Trainee"
      company="Global Aseana Business Corporation"
      item1="Assisted in basic IT and administrative tasks such as data encoding, filing, and document management."
      item2="Observed and supported day-to-day operations of the company’s business processes."
      item3="Gained exposure to professional workplace practices, teamwork, and organizational systems."
    />
    </div>

    <div className="experienceEntry">
    <ExperienceLeft text="2024 - Current"/>
    <ExperienceRight 
      title="3rd Year Representative / Sports Coordinator"
      company="Student Society on Information Technology (SSITE) - University of the Assumption"
      item1="Coordinated sports-related activities and events within the organization."
      item2="Represented students’ concerns, fostering collaboration between members and officers."
      item3="Promoted teamwork, discipline, and leadership among peers."
    />
    </div>

    <div className="experienceEntry">
    <ExperienceLeft text="2025 - Current"/>
    <ExperienceRight 
      title="Aspiring IT Professional (Personal Development & Career Goals)"
      company="University of the Assumption, San Fernando, Pampanga"
      item1="Currently developing skills in programming (HTML, CSS, JavaScript, React, and Vite)."
      item2="Passionate about software development, network administration, and system security."
      item3="Interested in pursuing roles such as Web Developer, or IT Project Manager in the future."
    />
    </div>

  </div>
}

function ExperienceRight(props) {
  return <div className="experienceRight">
    <b>{props.title}</b>
    <p>{props.company}</p>
    <ul>
      <li>{props.item1}</li>
      <li>{props.item2}</li>
      <li>{props.item3}</li>
    </ul>
  </div>;
}

function ExperienceLeft(props) {
  return <div className="experienceLeft">{props.text}</div>;
}

function App() {
  return (
    <div class="mainContainer">
      <LeftContainer />
      <RightContainer />
    </div>
  )
}

export default App