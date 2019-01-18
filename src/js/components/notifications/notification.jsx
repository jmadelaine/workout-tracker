import React from 'react'
import { NOTIFICATION_TYPES } from '../../constants'

class Notification extends React.Component {
    state = {
        secondsToDisplayFor: 20000,
        timer: null,
    }

    componentDidMount = () => {
        const timer = setInterval(this.tick, 1000)
        this.setState({
            timer: timer,
        })
    }

    componentWillUnmount = () => {
        clearInterval(this.state.timer)
    }

    tick = () => {
        this.setState(prevState => ({
            secondsToDisplayFor: prevState.secondsToDisplayFor - 1,
        }))

        if (this.state.secondsToDisplayFor < 1) {
            this.handleCloseClick()
        }
    }

    handleCloseClick = () => {
        clearInterval(this.state.timer)
        this.props.handleCloseClick(this.props.notification.id)
    }

    getClassName = notificationType => {
        switch (notificationType) {
            case NOTIFICATION_TYPES.ERROR:
                return 'error-notification'
            case NOTIFICATION_TYPES.SUCCESS:
                return 'success-notification'
            case NOTIFICATION_TYPES.INFO:
            default:
                return 'info-notification'
        }
    }

    getIcon = notificationType => {
        // switch (notificationType) {
        //     case NOTIFICATION_TYPES.ERROR:
        //         return ICONS.ERROR
        //     case NOTIFICATION_TYPES.SUCCESS:
        //         return ICONS.CHECK_CIRCLE
        //     case NOTIFICATION_TYPES.INFO:
        //     default:
        //         return ICONS.INFO
        // }
        // TODO: use material ui
    }

    render = () => {
        const n = this.props.notification
        const className = this.getClassName(n.notificationType)

        return (
            <div className={className}>
                {/* put close button here */}
                {/* put icon here */}
                <div className="notification-text-container">
                    <div className="notification-heading">
                        {n.notificationType}
                    </div>
                    <div className="notification-message">{n.message}</div>
                </div>
            </div>
        )
    }
}

export default Notification
