import InputField from "./components/InputField"
import SocialLogin from "./components/SocialLogin"

const App = () => {
  return (
    <div className="login-container">
      <h2 className = "form-title">Log in with your email</h2>
      <SocialLogin/>

      <p className="separador"><span>or</span></p>

      <form action= "#" className= "login-form">
      <InputField type="email" placeholder="Email Address" icon="mail"/>
      <InputField type="password" placeholder="Password" icon="lock"/>

        <a href="#" className="forgot-pass-link">forgot password?</a>
        <button className="login-button">Log in</button>
      </form>

      <p className = "signup-text">Don't have an account? <a href="#">Sign up</a></p>
    </div>
  )
}

export default App