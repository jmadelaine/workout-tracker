import React from 'react'
import Notification from './notification'

class NotificationContainer extends React.Component {
    getNotifications = () => {
        const notifications =
            this.props.notifications.length > 0
                ? this.props.notifications.map(n => (
                      <Notification
                          key={n.id}
                          notification={n}
                          handleCloseClick={this.props.removeNotification}
                      />
                  ))
                : false

        return notifications
    }

    render = () => {
        const notifications = this.getNotifications()

        return <div className="notification-container">{notifications}</div>
    }
}

export default NotificationContainer
