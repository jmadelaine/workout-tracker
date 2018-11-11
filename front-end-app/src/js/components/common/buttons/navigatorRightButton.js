import React from 'react'
import IconButtonBase from './IconButtonBase'
import { ICONS } from '../../../constants'

const NavigatorRightButton = (props) => {
    return (
        <IconButtonBase
            className="icon-button-navigator"
            handleClick={props.handleClick}
            icon={ICONS.RIGHT} />
    )
}

export default NavigatorRightButton