function App() {
  const name = "zubair";
  const profession = "developer";
  const experience = 5;
  const Skills = ["HTML","CSS","JavaScript", "React", "Node.js"];
  return (
    <>
    <div className="profile-card">
      <img className="profile-image" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTz2xbkqY0Vsqd1sGBtIwXxGZqPqvKDrYHLGXODp9vAoA&s" alt="profile" />
      <h1>Welcome, {name}!</h1>
      <p>You are a {profession} with {experience} years of experience.</p>
      <h3>Skills</h3>
      <ul>
        {Skills.map((skill, index) => (
          <li key={index}>{skill}</li>
        ))}
      </ul>
      <button className="contact-button">Contact Me</button>
      </div>
    </>
  );
}

export default App;