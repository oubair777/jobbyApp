import './index.css'
import {Link} from 'react-router-dom'
import {MdLocationOn} from 'react-icons/md'

import {BsStarFill} from 'react-icons/bs'
import {BsFillBriefcaseFill} from 'react-icons/bs'
const JobItem = props => {
  const {each} = props
  const {
    companyLogoUrl,
    employmentType,
    id,
    jobDescription,
    location,
    packagePerAnnum,
    rating,
    title,
  } = each
  return (
    <Link to={`/jobs/${id}`} className="linkContent">
      <li className="jobItem">
        <div className="diplayOrder">
          <img
            src={companyLogoUrl}
            width="50px"
            height="50px"
            alt="company logo"
            className="logoImage"
          />
          <div>
            {' '}
            <h1>{title}</h1>
            <div className="icons">
              <BsStarFill className="star" />
              <p>{rating}</p>
            </div>
          </div>
        </div>

        <div className="details">
          <div className="location">
            <div className="icons">
              <MdLocationOn className="mdLocation" />
              <p>{location}</p>
            </div>
            <div className="icons">
              <BsFillBriefcaseFill className="briefCase" />
              <p>{employmentType}</p>
            </div>
          </div>
          <p>{packagePerAnnum}</p>
        </div>

        <hr />
        <h1 className="descriptionHeading">Description</h1>

        <p className="jobDescription">{jobDescription}</p>
      </li>
    </Link>
  )
}
export default JobItem
