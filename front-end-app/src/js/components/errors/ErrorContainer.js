import React from 'react';
import ErrorPopup from './ErrorPopup.js';

class ErrorContainer extends React.Component {
    getErrorPopups = () => {
        let errorPopups = (this.props.errors.length > 0) ?
            this.props.errors.map((e) => (
                <ErrorPopup
                    key={e.id}
                    error={e}
                    removeError={this.props.removeError} />))
            :
            false;

        return errorPopups;
    };

    render() {
        let errorPopups = this.getErrorPopups();

        return (
            <div className="error-popup-container">
                {errorPopups}
            </div>
        );
    }
}

export default ErrorContainer;