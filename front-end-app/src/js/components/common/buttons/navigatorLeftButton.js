import React from 'react'
import IconButtonBase from './IconButtonBase'
import { ICONS } from '../../../constants'

const NavigatorLeftButton = (props) => {
    return (
        <IconButtonBase
            className="icon-button-navigator"
            handleClick={props.handleClick}
            icon={ICONS.LEFT} />
    )
}

export default NavigatorLeftButton