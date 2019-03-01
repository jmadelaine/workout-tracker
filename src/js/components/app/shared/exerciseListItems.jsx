import React, { Fragment } from 'react'
import { withStyles, ListItem, ListItemIcon, ListItemText } from '@material-ui/core'
import PersonIcon from '@material-ui/icons/Person'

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

const ExerciseListItems = props => {
    const { classes, exercises, handleOnClick } = props

    return (
        <Fragment>
            {exercises.map(e => (
                <ListItem key={e.name} className={classes.item} onClick={() => handleOnClick(e.name)}>
                    <ListItemText
                        primary={e.name}
                        secondary={`${e.usersWhoImplementedCount} ${
                            e.usersWhoImplementedCount === 1 ? 'person' : 'people'
                        }`}
                        color="inherit"
                        classes={{
                            primary: classes.itemText,
                        }}
                    />
                    {e.hasUserImplemented && (
                        <ListItemIcon>
                            <PersonIcon color="primary" />
                        </ListItemIcon>
                    )}
                </ListItem>
            ))}
        </Fragment>
    )
}

export default withStyles(styles)(ExerciseListItems)
