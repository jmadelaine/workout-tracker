import React from 'react'
import { Paper, withStyles, List, ListItem, ListItemIcon, ListItemText } from '@material-ui/core'
import PersonIcon from '@material-ui/icons/Person'

const styles = theme => ({})

const SelectableExerciseList = props => {
    const { classes, exercises, handleOnClick } = props

    return (
        <Paper>
            <List dense>
                {exercises.map(e => (
                    <ListItem key={e.name} onClick={() => handleOnClick(e.name)}>
                        <ListItemIcon>
                            <PersonIcon />
                        </ListItemIcon>
                        <ListItemIcon>
                            <PersonIcon />
                        </ListItemIcon>
                        <ListItemText primary={e.name} />
                    </ListItem>
                ))}
            </List>
        </Paper>
    )
}

export default withStyles(styles)(SelectableExerciseList)
