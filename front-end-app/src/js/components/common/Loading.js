import React from 'react';

class Loading extends React.Component {
    state = {
        frame: 1
    };

    componentDidMount = () => {
        this.interval = setInterval(() => {
            this.setState((prevState) => ({
                frame: prevState.frame + 1
            }));
        }, 50);
    };

    componentWillUnmount = () => {
        clearInterval(this.interval);
    }

    render() {
        let dots = this.state.frame % (10);
        let text = '.';
        while (dots > 0) {
            text += '..';
            --dots;
        }

        return(
            <div className="loading">{text}</div>
        );
    }
}

export default Loading;