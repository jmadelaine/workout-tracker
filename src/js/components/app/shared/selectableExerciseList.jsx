import React, { Fragment } from 'react'
import { withStyles, ListItem, ListItemIcon, ListItemText } from '@material-ui/core'
import PersonIcon from '@material-ui/icons/Person'
import PersonOutlineIcon from '@material-ui/icons/PersonOutline'

const styles = theme => ({
    item: {
        cursor: 'pointer',
        '&:hover': {
            background: theme.palette.grey[200],
        },
        '&:active': {
            background: theme.palette.primary.main,
            color: theme.palette.common.white,
        },
    },
    itemText: {
        color: 'inherit',
    },
})

const SelectableExerciseList = props => {
    const { classes, exercises, handleOnClick } = props

    return (
        <Fragment>
            {exercises.map(e => (
                <ListItem key={e.name} className={classes.item} onClick={() => handleOnClick(e.name)}>
                    <ListItemText
                        primary={e.name}
                        secondary="Used 16 times"
                        color="inherit"
                        classes={{
                            primary: classes.itemText,
                        }}
                    />
                    <ListItemIcon>
                        <PersonIcon />
                    </ListItemIcon>
                    <ListItemIcon>
                        <PersonOutlineIcon />
                    </ListItemIcon>
                </ListItem>
            ))}
        </Fragment>
    )
}

export default withStyles(styles)(SelectableExerciseList)
