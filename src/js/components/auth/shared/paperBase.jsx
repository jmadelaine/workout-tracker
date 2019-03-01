import React from 'react'
import { Paper, withStyles } from '@material-ui/core'

const styles = theme => ({
    paper: {
        marginTop: theme.spacing.unit * 8,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        marginLeft: `${theme.spacing.unit * 2}px`,
        marginRight: `${theme.spacing.unit * 2}px`,
        padding: `${theme.spacing.unit * 2}px ${theme.spacing.unit * 3}px ${theme.spacing.unit * 3}px`,
        [theme.breakpoints.up(400 + theme.spacing.unit * 4)]: {
            width: 400,
            marginLeft: 'auto',
            marginRight: 'auto',
        },
    },
})

const PaperBase = props => {
    const { classes, children } = props
    return <Paper className={classes.paper}>{children}</Paper>
}

export default withStyles(styles)(PaperBase)
