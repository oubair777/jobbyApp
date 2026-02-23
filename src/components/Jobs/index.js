import './index.css'
import Header from '../Header'
import {Component} from 'react'
import Cookies from 'js-cookie'
import {BsSearch} from 'react-icons/bs'
import JobItem from '../JobItem'
import Loader from 'react-loader-spinner'

const employmentTypesList = [
  {label: 'Full Time', employmentTypeId: 'FULLTIME'},
  {label: 'Part Time', employmentTypeId: 'PARTTIME'},
  {label: 'Freelance', employmentTypeId: 'FREELANCE'},
  {label: 'Internship', employmentTypeId: 'INTERNSHIP'},
]

const salaryRangesList = [
  {salaryRangeId: '1000000', label: '10 LPA and above'},
  {salaryRangeId: '2000000', label: '20 LPA and above'},
  {salaryRangeId: '3000000', label: '30 LPA and above'},
  {salaryRangeId: '4000000', label: '40 LPA and above'},
]

const apiConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class Jobs extends Component {
  state = {
    profileData: {},
    jobsData: [],
    searchInput: '',
    profileApiStatus: apiConstants.initial,
    jobsApiStatus: apiConstants.initial,
    minimumSalary: '',
    employmentType: [],
  }

  componentDidMount() {
    this.getProfileData()
    this.getJobData()
  }

  getProfileData = async () => {
    this.setState({profileApiStatus: apiConstants.inProgress})
    const jwtToken = Cookies.get('jwt_token')

    const response = await fetch('https://apis.ccbp.in/profile', {
      headers: {Authorization: `Bearer ${jwtToken}`},
    })

    if (response.ok) {
      const data = await response.json()
      //map method only used for array not object mistake done below before
      const profile = {
        name: data.profile_details.name,
        profileImageUrl: data.profile_details.profile_image_url,
        shortBio: data.profile_details.short_bio,
      }

      this.setState({
        profileData: profile,
        profileApiStatus: apiConstants.success,
      })
    } else {
      this.setState({profileApiStatus: apiConstants.failure})
    }
  }

  getJobData = async () => {
    this.setState({jobsApiStatus: apiConstants.inProgress})
    const jwtToken = Cookies.get('jwt_token')
    const {employmentType, minimumSalary, searchInput} = this.state

    const url = `https://apis.ccbp.in/jobs/?employment_type=${employmentType.join(
      ',',
    )}&minimum_package=${minimumSalary}&search=${searchInput}`

    const response = await fetch(url, {
      headers: {Authorization: `Bearer ${jwtToken}`},
    })

    if (response.ok) {
      const data = await response.json()
      //object "." use array "map" use
      const formattedJobs = data.jobs.map(each => ({
        id: each.id,
        title: each.title,
        rating: each.rating,
        companyLogoUrl: each.company_logo_url,
        employmentType: each.employment_type,
        location: each.location,
        packagePerAnnum: each.package_per_annum,
        jobDescription: each.job_description,
      }))

      this.setState({
        jobsData: formattedJobs,
        jobsApiStatus: apiConstants.success,
      })
    } else {
      this.setState({jobsApiStatus: apiConstants.failure})
    }
  }

  onChangeEmployment = event => {
    const {employmentType} = this.state
    const value = event.target.value

    const updatedList = employmentType.includes(value)
      ? employmentType.filter(each => each !== value)
      : [...employmentType, value]

    this.setState({employmentType: updatedList}, this.getJobData)
  }

  onChangeSalary = salary => {
    this.setState({minimumSalary: salary}, this.getJobData)
  }

  searchInputChange = event => {
    this.setState({searchInput: event.target.value})
  }

  onClickSearch = () => {
    this.getJobData()
  }

  onEnterButton = event => {
    if (event.key === 'Enter') {
      this.getJobData()
    }
  }

  renderLoader = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#0b69ff" height="50" width="50" />
    </div>
  )

  renderFailureViewProfile = () => (
    <div className="noJobs">
      <img
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
        alt="failure view"
      />
      <h1>Oops! Something Went Wrong</h1>
      <p>We cannot seem to find the page you are looking for</p>
      <button className="retry" onClick={this.getProfileData}>
        Retry
      </button>
    </div>
  )
  renderFailureViewJobs = () => (
    <div className="noJobs">
      <img
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
        alt="failure view"
      />
      <h1>Oops! Something Went Wrong</h1>
      <p>We cannot seem to find the page you are looking for</p>
      <button className="retry" onClick={this.getJobData}>
        Retry
      </button>
    </div>
  )

  renderStaticSection = () => {
    const {profileApiStatus, profileData} = this.state
    const {name, profileImageUrl, shortBio} = profileData

    return (
      <div className="profileAndFilterContainer">
        <div className="profile">
          {profileApiStatus === apiConstants.inProgress && this.renderLoader()}
          {profileApiStatus === apiConstants.failure &&
            this.renderFailureViewProfile()}
          {profileApiStatus === apiConstants.success && (
            <div>
              <img
                src={profileImageUrl}
                alt="profile"
                className="profileImageUrl"
              />
              <h1>{name}</h1>
              <p>{shortBio}</p>
            </div>
          )}
        </div>

        <h1 className="employmentText">Type of Employment</h1>
        <ul>
          {employmentTypesList.map(each => (
            <li key={each.employmentTypeId}>
              <input
                type="checkbox"
                id={each.employmentTypeId}
                value={each.employmentTypeId}
                onChange={this.onChangeEmployment}
              />
              <label htmlFor={each.employmentTypeId}>{each.label}</label>
            </li>
          ))}
        </ul>

        <h1 className="salaryText">Salary Range</h1>
        <ul>
          {salaryRangesList.map(each => (
            <li key={each.salaryRangeId}>
              <input
                type="radio"
                id={each.salaryRangeId}
                name="salary"
                value={each.salaryRangeId}
                onChange={() => this.onChangeSalary(each.salaryRangeId)}
              />
              <label htmlFor={each.salaryRangeId}>{each.label}</label>
            </li>
          ))}
        </ul>
      </div>
    )
  }
  renderJobsSection = () => {
    const {jobsApiStatus, jobsData} = this.state

    if (jobsApiStatus === apiConstants.inProgress) {
      return this.renderLoader()
    }

    if (jobsApiStatus === apiConstants.failure) {
      return this.renderFailureViewJobs()
    }

    if (jobsData.length === 0) {
      return (
        <div className="noJobs">
          <img
            src="https://assets.ccbp.in/frontend/react-js/no-jobs-img.png"
            alt="no jobs"
          />
          <h1>No Jobs Found</h1>
          <p>We could not find any jobs. Try other filters</p>
        </div>
      )
    }

    return (
      <ul className="jobsList">
        {jobsData.map(each => (
          <JobItem key={each.id} each={each} />
        ))}
      </ul>
    )
  }

  render() {
    const {searchInput} = this.state

    return (
      <div className="jobsContainer">
        <Header />
        <div className="subContainer">
          {this.renderStaticSection()}

          <div className="jobDetailsContainer">
            <div className="searchContainer">
              <input
                type="search"
                placeholder="Search"
                value={searchInput}
                onChange={this.searchInputChange}
                onKeyDown={this.onEnterButton}
              />
              <button
                type="button"
                data-testid="searchButton"
                className="searchBtn"
                onClick={this.onClickSearch}
              >
                <BsSearch />
              </button>
            </div>

            {this.renderJobsSection()}
          </div>
        </div>
      </div>
    )
  }
}

export default Jobs
