import {Component} from 'react'
import './index.css'

class Browsertem extends Component {
  ondelete = () => {
    const {initialHistoryListItem, id, onDelete} = this.props
    onDelete(id)
  }
  render() {
    const {initialHistoryListItem} = this.props
    const {timeAccessed, logoUrl, title, domainUrl} = initialHistoryListItem
    return (
      <li className="list-item">
        <div className="all-details">
          <p className="time">{timeAccessed}</p>
          <img className="image" src={logoUrl} alt="domain logo" />
          <p className="title">{title}</p>
          <p className="domain-url">{domainUrl}</p>
        </div>
        <button className="bro" data-testid="delete" onClick={this.ondelete}>
          <img
            className="del-icon"
            src="https://assets.ccbp.in/frontend/react-js/delete-img.png"
            alt="delete"
          />
        </button>
      </li>
    )
  }
}
export default Browsertem
