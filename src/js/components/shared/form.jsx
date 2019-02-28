import React from 'react'
import { withStyles } from '@material-ui/core'

const styles = theme => ({
    root: {
        width: '100%', // Fix IE 11 issue.
        marginTop: theme.spacing.unit,
    },
})

const Form = props => {
    const { classes, children } = props
    return (
        <form className={classes.root} onSubmit={e => e.preventDefault()} noValidate>
            {children}
        </form>
    )
}

export default withStyles(styles)(Form)
