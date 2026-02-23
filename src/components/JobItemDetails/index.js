
import {Component} from 'react'
import './index.css'
import Cookies from 'js-cookie'
import {MdLocationOn} from 'react-icons/md'
import {FaExternalLinkAlt} from 'react-icons/fa'
import Loader from 'react-loader-spinner'

import {BsStarFill} from 'react-icons/bs'
import Header from '../Header'
import {BsFillBriefcaseFill} from 'react-icons/bs'
const apiConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}
class JobItemDetails extends Component {
  state = {
    jobItemDetailsObject: {},
    similarData: [],
    apiStatus: apiConstants.initial,
  }
  
  componentDidMount() {
    this.getData()
  }
  renderFailureView = () => (
    <div className="noJobs">
      <img
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
        alt="failure view"
      />
      <h1>Oops! Something Went Wrong</h1>
      <p>We cannot seem to find the page you are looking for</p>

      <button className="retry" onClick={this.getData}>
        Retry
      </button>
    </div>
  )

  getFormattedData = data => ({
    companyLogoUrl: data.company_logo_url,
    companyWebsiteUrl: data.company_website_url,
    employmentType: data.employment_type,
    id: data.id,
    jobDescription: data.job_description,
    lifeAtCompany: {
      description: data.life_at_company.description,
      imageUrl: data.life_at_company.image_url,
    },
    location: data.location,
    rating: data.rating,
    title: data.title,
    packagePerAnnum: data.package_per_annum,
    skills: data.skills.map(each => ({
      imageUrl: each.image_url,
      name: each.name,
    })),
  })
  getFormattedSimilarData = data => ({
    companyLogoUrl: data.company_logo_url,
    employmentType: data.employment_type,
    id: data.id,
    jobDescription: data.job_description,
    location: data.location,
    rating: data.rating,
    title: data.title,
  })

  getData = async () => {
    this.setState({apiStatus: apiConstants.inProgress})
    const {match} = this.props
    const {params} = match
    const {id} = params
    const url = `https://apis.ccbp.in/jobs/${id}`
    const jwtToken = Cookies.get('jwt_token')
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }
    const response = await fetch(url, options)
    if (response.ok) {
      const data = await response.json()
      const updatedData = this.getFormattedData(data.job_details)
      const updatedSimilarData = data.similar_jobs.map(each =>
        this.getFormattedSimilarData(each),
      )
      this.setState({
        jobItemDetailsObject: updatedData,
        similarData: updatedSimilarData,
        apiStatus: apiConstants.success,
      })
    } else {
      this.setState({apiStatus: apiConstants.failure})
    }
  }
  renderJobDetails = () => {
    const {apiStatus} = this.state
    switch (apiStatus) {
      case apiConstants.success:
        return this.renderSuccess()
      case apiConstants.failure:
        return this.renderFailureView()
      case apiConstants.inProgress:
        return this.renderLoader()
      default:
        return null
    }
  }
  renderLoader = () => {
    return (
      <div className="loader-container" data-testid="loader">
        <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
      </div>
    )
  }
  renderSuccess = () => {
    const {jobItemDetailsObject, similarData} = this.state
    const {
      companyLogoUrl,
      companyWebsiteUrl,
      employmentType,
      jobDescription,
      skills,
      lifeAtCompany,
      location,
      packagePerAnnum,
      rating,
      title,
    } = jobItemDetailsObject
    return (
      <>
        <div className="jobItemDetailsContentSubContainer">
          <div className="diplayOrder">
            <img
              src={companyLogoUrl}
              alt="job details company logo"
              width="50px"
              height="50px"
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
                <p key={location}>{location}</p>
              </div>
              <div className="icons">
                <BsFillBriefcaseFill className="briefCase" />
                <p key={employmentType}>{employmentType}</p>
              </div>
            </div>
            <p>{packagePerAnnum}</p>
          </div>

          <hr />
          <div className="companyWebsiteUrl">
            <h1 className="descriptionText">Description</h1>
            <div className="visitContainer">
              {' '}
              <a href={companyWebsiteUrl} className="visit">
                Visit
              </a>
              <FaExternalLinkAlt id="visitIcon" />
            </div>
          </div>

          <p>{jobDescription}</p>

          <h1 className="skillsText">Skills</h1>
          <ul className="skills">
            {skills &&
              skills.map(each => (
                <li className="skill-item" key={each.name}>
                  <img
                    src={each.imageUrl}
                    className="skill-image"
                    alt={each.name}
                  />
                  <p>{each.name}</p>
                </li>
              ))}
          </ul>
          <h1 className="lifeText">Life at Company</h1>
          <div className="life-section">
            {lifeAtCompany && (
              <div className="life-item" key={lifeAtCompany.description}>
                <p>{lifeAtCompany.description}</p>
                <img
                  src={lifeAtCompany.imageUrl}
                  alt="life at company"
                  className="life-image"
                />
              </div>
            )}
          </div>
        </div>
        <div>
          <h1 className="similarText">Similar Jobs</h1>
          <ul className="similarJobs">
            {similarData &&
              similarData.map(eachSimilarItem => (
                <li className="similar-section" key={eachSimilarItem.id}>
                  <div className="sub-similar-section">
                    <div className="diplayOrder">
                      <img
                        src={eachSimilarItem.companyLogoUrl}
                        width="50px"
                        height="50px"
                        className="logoImage"
                        alt="similar job company logo"
                      />
                      <div>
                        <h1 className="similarTitle">
                          {eachSimilarItem.title}
                        </h1>
                        <div className="icons">
                          <BsStarFill className="star" />
                          <p>{eachSimilarItem.rating}</p>
                        </div>
                      </div>
                    </div>
                    <h1 className="descriptionText">Description</h1>
                    <p>{eachSimilarItem.jobDescription}</p>
                    <div className="similarLocation">
                      <div className="icons">
                        <MdLocationOn className="mdLocation" />
                        <p className="similarLocationText">
                          {eachSimilarItem.location}
                        </p>
                      </div>
                      <div className="icons">
                        <BsFillBriefcaseFill className="briefCase" />
                        <p>{eachSimilarItem.employmentType}</p>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
          </ul>
        </div>
      </>
    )
  }
  render() {
    return (
      <>
        <div className="jobItemDetailsContent">
          <Header />
          {this.renderJobDetails()}
        </div>
      </>
    )
  }
}
export default JobItemDetails
