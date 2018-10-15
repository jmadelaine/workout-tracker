import React from 'react';
import ErrorPopup from './ErrorPopup.js';

class ErrorPopupContainer extends React.Component {
    state = {};

    getAllErrorDialogs = () => {
        return (
            this.props.errors.map((e) => (
                <ErrorPopup key={e.id} error={e} removeError={this.props.removeError} />
            )));
    };

    render() {
        const errorDialogs = this.getAllErrorDialogs();

        return (
            <div className="error-popup-container">
                {errorDialogs}
            </div>
        );
    }
}

export default ErrorPopupContainer;