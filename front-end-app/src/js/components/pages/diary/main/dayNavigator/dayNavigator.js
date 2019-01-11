import React from 'react'

const DayNavigator = (props) => {
    return (
        <div className="day-navigator">
            {/* <NavigatorLeftButton handleClick={props.decrementDay} /> */}
            <div className="day-navigator-text">{props.text}</div>
            {/* <NavigatorRightButton handleClick={props.incrementDay} /> */}
        </div>
    )
}

export default DayNavigator