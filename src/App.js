import {Component} from 'react'
import {v4} from 'uuid'
import './App.css'

const colourList = [
  'yellow',
  'green',
  'red',
  'light-green',
  'yellow-orange',
  'blue-dark',
]
class App extends Component {
  state = {
    isTrue: false,
    websiteInput: '',
    usernameInput: '',
    passwordInput: '',
    isShowPassword: false,
    contantList: [],
    searchInput: '',
  }

  onAddContent = event => {
    event.preventDefault()
    const {websiteInput, usernameInput, passwordInput} = this.state
    const colourAdd = colourList[Math.floor(Math.random() * colourList.length)]
    const newValue = {
      id: v4(),
      websiteName: websiteInput,
      username: usernameInput,
      password: passwordInput,
      classAdd: colourAdd,
    }

    this.setState(prevState => ({
      contantList: [...prevState.contantList, newValue],
      websiteInput: '',
      usernameInput: '',
      passwordInput: '',
    }))
  }

  onChangeWebsiteInput = event => {
    this.setState({websiteInput: event.target.value})
  }

  onChangeUsernameInput = event => {
    this.setState({usernameInput: event.target.value})
  }

  onChangePasswordInput = event => {
    this.setState({passwordInput: event.target.value})
  }

  onTogglePassword = () => {
    this.setState(prevState => ({
      isShowPassword: !prevState.isShowPassword,
    }))
  }

  onChangeSearchInput = event => {
    this.setState({searchInput: event.target.value})
  }

  deleteItem = id => {
    const {contantList} = this.state
    const newList = contantList.filter(eachValue => eachValue.id !== id)
    const caseOf = newList.length !== 0
    this.setState({contantList: newList, isTrue: caseOf})
  }

  render() {
    const {
      isShowPassword,
      websiteInput,
      usernameInput,
      passwordInput,
      searchInput,
      contantList,
    } = this.state
    let {isTrue} = this.state
    const newList = contantList.filter(eachValue =>
      eachValue.websiteName.toLowerCase().includes(searchInput.toLowerCase()),
    )

    if (newList.length === 0) {
      isTrue = false
    } else {
      isTrue = true
    }
    return (
      <div className="main-container">
        <img
          src="https://assets.ccbp.in/frontend/react-js/password-manager-logo-img.png"
          alt="app logo"
          className="app-logo"
        />
        <div className="adding-password-container">
          <div className="form-container">
            <form onSubmit={this.onAddContent}>
              <h1 className="heading-password">Add New Password</h1>
              <div className="input-user-container">
                <img
                  src="https://assets.ccbp.in/frontend/react-js/password-manager-website-img.png"
                  className="input-img"
                  alt="website"
                />
                <input
                  type="text"
                  className="website-input"
                  placeholder="Enter Website"
                  value={websiteInput}
                  onChange={this.onChangeWebsiteInput}
                />
              </div>

              <div className="input-user-container">
                <img
                  src="https://assets.ccbp.in/frontend/react-js/password-manager-username-img.png"
                  className="input-img"
                  alt="username"
                />
                <input
                  type="text"
                  className="website-input"
                  placeholder="Enter Username"
                  value={usernameInput}
                  onChange={this.onChangeUsernameInput}
                />
              </div>

              <div className="input-user-container">
                <img
                  src="https://assets.ccbp.in/frontend/react-js/password-manager-password-img.png"
                  className="input-img"
                  alt="password"
                />
                <input
                  type={isShowPassword ? 'text' : 'password'}
                  className="website-input"
                  placeholder="Enter Password"
                  value={passwordInput}
                  onChange={this.onChangePasswordInput}
                />
              </div>
              <div className="button-container">
                <button type="submit" className="button">
                  Add
                </button>
              </div>
            </form>
          </div>
          <img
            src="https://assets.ccbp.in/frontend/react-js/password-manager-lg-img.png"
            className="password-manager-img"
            alt="password manager"
          />
        </div>
        <div className="your-password-container">
          <div className="top-your-password-container">
            <h1 className="description-your-password">Your Passwords</h1>
            <p className="list-count">{newList.length}</p>
            <div className="input-user-container-search">
              <img
                src="https://assets.ccbp.in/frontend/react-js/password-manager-search-img.png"
                className="input-img"
                alt="search"
              />
              <input
                type="search"
                className="website-input-search"
                onChange={this.onChangeSearchInput}
                value={searchInput}
                placeholder="Search"
              />
            </div>
          </div>
          <hr className="line" />
          <div className="show-password-container">
            <label className="show-password">
              <input
                type="checkbox"
                className="checkbox"
                onChange={this.onTogglePassword}
              />
              Show Passwords
            </label>
          </div>
          {!isTrue && (
            <div className="empty-string">
              <img
                src="https://assets.ccbp.in/frontend/react-js/no-passwords-img.png"
                alt="no passwords"
                className="password-manager-img"
              />
              <p className="description-your-password">No Passwords</p>
            </div>
          )}
          {isTrue && (
            <ul className="lists">
              {newList.map(eachList => (
                <li key={eachList.id} id={eachList.id} className="lists">
                  <div className="container">
                    <div className="upper-letter-container">
                      <p className={`upper-value-change ${eachList.classAdd}`}>
                        {eachList.username[0].toUpperCase()}
                      </p>
                    </div>
                    <div>
                      <p className="user-text">{eachList.websiteName}</p>
                      <p className="user-text">{eachList.username}</p>
                      {!isShowPassword && (
                        <img
                          src="https://assets.ccbp.in/frontend/react-js/password-manager-stars-img.png"
                          className="star"
                          alt="stars"
                        />
                      )}
                      {isShowPassword && (
                        <p className="user-text">{eachList.password}</p>
                      )}
                    </div>
                    <div>
                      <button
                        type="button"
                        className="button-delete"
                        onClick={() => this.deleteItem(eachList.id)}
                        data-testid="delete"
                      >
                        <img
                          src="https://assets.ccbp.in/frontend/react-js/password-manager-delete-img.png"
                          className="delete-img"
                          alt="delete"
                        />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    )
  }
}

export default App
