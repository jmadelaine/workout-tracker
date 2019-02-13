import React, { Fragment } from 'react'
import { Typography } from '@material-ui/core'

const Error = props => {
    const { text, isVisible } = props
    return (
        isVisible && (
            <Typography color="error" variant="caption">
                {text}
            </Typography>
        )
    )
}

export default Error
