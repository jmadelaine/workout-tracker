import React from 'react'
import { Typography } from '@material-ui/core'

const Heading = props => {
    const { text } = props
    return (
        <Typography component="h1" variant="h5">
            {text}
        </Typography>
    )
}

export default Heading
