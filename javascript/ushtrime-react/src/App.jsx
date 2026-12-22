function App() {
  return (
    <div>
      <Messages />
      <Profile/>
    </div>
  )
}

export default App;

function Messages() {
  const messages = ["Hello", "Welcome", "Goodbye"];

  return (
    <div>
      {messages.map((el, index) => (
          <p key={index}>{el}</p>
      ))}
    </div>
  )
}

function Profile() {
  return (
    <div>
      <ProfileInfo emri="Filan Fisteku" profesioni="Profesor" />
    </div>
  )
}

function ProfileInfo({emri, profesioni}) {
  return (
    <div>
      <p>Emri: {emri}</p>
      <p>Profesioni: {profesioni}</p>
    </div>
  )

}