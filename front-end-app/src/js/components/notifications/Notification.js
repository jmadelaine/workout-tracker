import React from 'react'
import IconBase from '../common/icons/IconBase'
import NotificationCloseButton from '../common/buttons/NotificationCloseButton'
import notificationTypes from './../../enums/notificationTypes'
import { ICONS } from '../../constants'

class Notification extends React.Component {
    state = {
        secondsToDisplayFor: 20000,
        timer: null
    }

    componentDidMount = () => {
        const timer = setInterval(this.tick, 1000)
        this.setState({
            timer: timer
        })
    }

    componentWillUnmount = () => {
        clearInterval(this.state.timer)
    }

    tick = () => {
        this.setState((prevState) => ({
            secondsToDisplayFor: prevState.secondsToDisplayFor - 1
        }))

        if (this.state.secondsToDisplayFor < 1) {
            this.handleCloseClick()
        }
    }

    handleCloseClick = () => {
        clearInterval(this.state.timer)
        this.props.handleCloseClick(this.props.notification.id)
    }

    getClassName = (notificationType) => {
        switch (notificationType) {
            case notificationTypes.error:
                return 'error-notification'
            case notificationTypes.success:
                return 'success-notification'
            case notificationTypes.warning:
                return 'warning-notification'
            case notificationTypes.info:
            default:
                return 'info-notification'
        }
    }

    getIcon = (notificationType) => {
        switch (notificationType) {
            case notificationTypes.error:
                return ICONS.ERROR
            case notificationTypes.success:
                return ICONS.CHECK_CIRCLE
            case notificationTypes.warning:
                return ICONS.WARNING
            case notificationTypes.info:
            default:
                return ICONS.INFO
        }
    }

    render = () => {
        const n = this.props.notification
        const className = this.getClassName(n.notificationType)
        const icon = this.getIcon(n.notificationType)

        return (
            <div className={className}>
                <NotificationCloseButton handleClick={this.handleCloseClick} />
                <div className="notification-icon-container">
                    <IconBase className="notification-icon" icon={icon} />
                </div>
                <div className="notification-text-container">
                    <div className="notification-heading">{n.notificationType}</div>
                    <div className="notification-message">{n.message}</div>
                </div>
            </div>
        )
    }
}

export default Notification