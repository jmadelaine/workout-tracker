import React from 'react'
import NavigatorLeftButton from '../../../common/buttons/navigatorLeftButton'
import NavigatorRightButton from '../../../common/buttons/navigatorRightButton'

const DayNavigator = (props) => {
    return (
        <div className="day-navigator">
            <NavigatorLeftButton handleClick={props.decrementDay} />
            <div className="day-navigator-text">{props.text}</div>
            <NavigatorRightButton handleClick={props.incrementDay} />
        </div>
    )
}

export default DayNavigator