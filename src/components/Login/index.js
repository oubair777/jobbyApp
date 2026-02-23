import {Component} from 'react'
import './index.css'
import {Redirect} from 'react-router-dom'
import Cookies from 'js-cookie'
class Login extends Component {
  state = {username: '', password: '', showErrMsg: false, errMsg: ''}
  usernameChange = event => {
    this.setState({username: event.target.value})
  }
  passwordChange = event => {
    this.setState({password: event.target.value})
  }
  submitSuccess = jwtToken => {
    const {history} = this.props
    Cookies.set('jwt_token', jwtToken, {expires: 30})
    console.log(jwtToken)
    history.replace('/')
  }
  submitFailure = errMsg => {
    this.setState({showErrMsg: true, errMsg: errMsg})
  }

  submitData = async event => {
    event.preventDefault()

    const {username, password} = this.state

    const usernameDetails = {
      username,
      password,
    }
    const url = 'https://apis.ccbp.in/login'
    const options = {
      method: 'POST',
      body: JSON.stringify(usernameDetails),
    }
    const response = await fetch(url, options)
    const data = await response.json()
    if (response.ok === true) {
      this.submitSuccess(data.jwt_token)
    } else {
      this.submitFailure(data.error_msg)
    }
  }
  render() {
    const {showErrMsg, errMsg} = this.state
    const jwtToken = Cookies.get('jwt_token')
    if (jwtToken !== undefined) {
      return <Redirect to="/" />
    }
    return (
      <div className="login-container">
        <form className="login-inputs" onSubmit={this.submitData}>
          <div className="logo-image">
            <img
              src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
              alt="website logo"
              className="website-logo"
            />
          </div>

          <label htmlFor="username">USERNAME</label>
          <input
            id="username"
            type="text"
            placeholder="Username"
            onChange={this.usernameChange}
          />
          <label htmlFor="password">PASSWORD</label>
          <input
            id="password"
            type="password"
            placeholder="Password"
            onChange={this.passwordChange}
          />
          <button className="login-btn" type="submit">
            Login
          </button>
          {showErrMsg && <p className="err-msg">{errMsg}</p>}
        </form>
      </div>
    )
  }
}
export default Login
