import './index.css'
import {withRouter, Link} from 'react-router-dom'
import Cookies from 'js-cookie'
const Header = props => {
  const logoutButton = () => {
    Cookies.remove('jwt_token')
    const {history} = props
    history.replace('/login')
  }
  return (
    <nav className="headerMain">
      <ul className="header">
        <li>
          <Link to="/">
            <img
              src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
              alt="website logo"
              className="websiteLogo"
            />
          </Link>
        </li>
        <li>
          {' '}
          <Link className="homeLink" to="/">
            Home
          </Link>
          <Link to="/jobs" className="jobsLink">
            Jobs
          </Link>
        </li>
        <li>
          <button className="logout-btn" onClick={logoutButton}>
            Logout
          </button>
        </li>
      </ul>
    </nav>
  )
}
export default withRouter(Header)
