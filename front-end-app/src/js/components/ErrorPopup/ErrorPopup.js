import React from 'react';

class ErrorPopup extends React.Component {
    state = {
        counter: 6,
        timer: null
    };

    componentDidMount = () => {
        let timer = setInterval(this.tick, 1000);
        this.setState({
            timer: timer
        });
    }

    componentWillMount = () => {
        clearInterval(this.state.timer);
    }

    tick = () => {
        this.setState({
            counter: this.state.counter - 1
        });

        if (this.state.counter < 1) {
            this.removeError();
        }
    }

    removeError = () => {
        clearInterval(this.state.timer);
        this.props.removeError(this.props.error.id);
    }

    handleClick = () => {
        this.removeError();
    };

    render() {
        const e = this.props.error;
        return (
            <div className="error-popup">
                <div className="error-popup-close-button" onClick={this.handleClick}>x</div>
                <span className="error-popup-message">Error</span>
                <span className="error-popup-message">Task: {e.action}</span>
                <span className="error-popup-message">Reason: {e.reason}</span>
            </div>
        );
    }
}

export default ErrorPopup;