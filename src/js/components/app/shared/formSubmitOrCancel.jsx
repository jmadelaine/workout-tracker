import React from 'react'
import { withStyles, Grid, Button } from '@material-ui/core'

const styles = theme => ({
    container: {
        display: 'flex',
        flex: '1 1 auto',
        padding: `${theme.spacing.unit * 1}px`,
    },
    cancelButton: {
        margin: `0 ${theme.spacing.unit * 2}px 0 0`,
    },
})

const FormSubmitOrCancel = props => {
    const { classes, submitText, onCancel, onSubmit, submitDisabled } = props

    return (
        <Grid container justify="flex-end" className={classes.container}>
            <Grid item>
                <Button className={classes.cancelButton} color="primary" onClick={onCancel}>
                    Cancel
                </Button>
                <Button disabled={submitDisabled} type="submit" variant="contained" color="primary" onClick={onSubmit}>
                    {submitText}
                </Button>
            </Grid>
        </Grid>
    )
}

export default withStyles(styles)(FormSubmitOrCancel)
