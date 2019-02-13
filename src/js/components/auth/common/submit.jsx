import React from 'react'
import { withStyles } from '@material-ui/core/styles'
import { Button } from '@material-ui/core'

const styles = theme => ({
    submit: {
        marginTop: theme.spacing.unit * 3,
        marginBottom: theme.spacing.unit * 2,
    },
})

const Submit = props => {
    const { classes, text, isDisabled, handleOnClick } = props
    return (
        <Button
            type="submit"
            disabled={isDisabled}
            onClick={handleOnClick}
            fullWidth
            variant="contained"
            color="primary"
            className={classes.submit}
        >
            {text}
        </Button>
    )
}

export default withStyles(styles)(Submit)
