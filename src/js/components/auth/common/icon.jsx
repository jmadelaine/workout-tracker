import React from 'react'
import { Avatar, withStyles } from '@material-ui/core'

const styles = theme => ({
    avatar: {
        margin: theme.spacing.unit,
        backgroundColor: theme.palette.primary.main,
    },
})

const Icon = props => {
    const { classes, icon } = props
    return <Avatar className={classes.avatar}>{icon}</Avatar>
}

export default withStyles(styles)(Icon)
