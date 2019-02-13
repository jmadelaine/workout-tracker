import React from 'react'
import { Link as RouterLink } from 'react-router-dom'
import { Link as MaterialLink } from '@material-ui/core'
import { withStyles } from '@material-ui/core/styles'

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
    const { classes, text, routeTo, handleOnClick, isDisabled } = props
    return (
        <MaterialLink
            disabled={isDisabled !== undefined ? isDisabled : false}
            component={routeTo !== undefined ? RouterLink : 'button'}
            to={routeTo !== undefined ? routeTo : ''}
            onClick={handleOnClick !== undefined ? handleOnClick : () => false}
            variant="body1"
            className={classes.link}
        >
            {text}
        </MaterialLink>
    )
}

export default withStyles(styles)(Link)
