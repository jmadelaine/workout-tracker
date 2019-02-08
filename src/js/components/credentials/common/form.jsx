import React from 'react'
import { withStyles } from '@material-ui/core/styles'

const styles = theme => ({
    form: {
        width: '100%', // Fix IE 11 issue.
        marginTop: theme.spacing.unit,
    },
})

const Form = props => {
    const { classes, children } = props
    return (
        <form className={classes.form} onSubmit={e => e.preventDefault()} noValidate>
            {children}
        </form>
    )
}

export default withStyles(styles)(Form)
