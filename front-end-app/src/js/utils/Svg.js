import React from 'react';
import SVG from 'react-inlinesvg';

// A wrapper around react-inlinesvg which extends an onClick function
class Svg extends React.Component {
  svgWrapper = ({ dangerouslySetInnerHTML, className }) => {
    return (
      <span
        onClick={this.props.onClick}
        dangerouslySetInnerHTML={dangerouslySetInnerHTML}
        className={className}
      />
    );
  }

  render() {
    return <SVG src={this.props.src} className={this.props.className} wrapper={this.svgWrapper} />
  }
}

export default Svg;