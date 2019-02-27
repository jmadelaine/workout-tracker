import React from 'react'
import { Link as MaterialLink, withStyles } from '@material-ui/core'

const styles = theme => ({
    link: {
        borderRadius: '4px',
        padding: '0 4px',
        '&:focus': {
            backgroundColor: theme.palette.grey[200],
        },
    },
})

const Link = props => {
    const { classes, text, handleOnClick, isDisabled } = props
    return (
        <MaterialLink
            disabled={Boolean(isDisabled)}
            component={'button'}
            onClick={handleOnClick}
            variant="body1"
            className={classes.link}
        >
            {text}
        </MaterialLink>
    )
}

export default withStyles(styles)(Link)
