import React from 'react'
import { withStyles } from '@material-ui/core/styles'
import { Typography } from '@material-ui/core'

const styles = theme => ({
    message: {
        marginTop: `${theme.spacing.unit * 3}px`,
    },
})

const Message = props => {
    const { classes, text } = props
    return (
        <Typography variant="body1" align="center" className={classes.message}>
            {text}
        </Typography>
    )
}

export default withStyles(styles)(Message)
