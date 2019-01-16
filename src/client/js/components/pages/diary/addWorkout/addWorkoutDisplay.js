import React from 'react'

import {
    ClickAwayListener,
    Menu,
    MenuItem,
    Typography,
    IconButton,
    Table,
    TableHead,
    TableBody,
    TableRow,
    TableCell,
    ExpansionPanel,
    ExpansionPanelSummary,
    ExpansionPanelDetails,
} from '@material-ui/core'
import MoreVertIcon from '@material-ui/icons/MoreVert'
import ExpandMoreIcon from '@material-ui/icons/ExpandMore'
import ExpandLessIcon from '@material-ui/icons/ExpandLess'

import EditExerciseDialog from './addWorkout/editExerciseDialog'

export default class ExerciseRow extends React.Component {
    state = {
        expanded: false,
        menuAnchorEl: null,
    }

    toggleExpandPanel = () => {
        this.setState(prevState => ({
            expanded: !prevState.expanded,
        }))
    }

    showMenu = event => {
        this.setState({
            menuAnchorEl: event.target,
        })
    }

    hideMenu = () => {
        this.setState({
            menuAnchorEl: null,
        })
    }

    menuEditClick = () => {
        this.hideMenu()
        this.props.onEditExercise(this.props.workoutExercise)
    }

    render = () => {
        return (
            <ExpansionPanel expanded={this.state.expanded}>
                <ExpansionPanelSummary onClick={e => e.stopPropagation()}>
                    <Typography
                        variant="body1"
                        style={{ display: 'inline-block' }}
                    >
                        {this.props.workoutExercise.name}
                    </Typography>
                    <Typography
                        variant="body1"
                        style={{ display: 'inline-block' }}
                    >
                        {this.props.workoutExercise.sets.length} sets
                    </Typography>
                    <IconButton
                        onClick={this.showMenu}
                        aria-label="More"
                        aria-owns={this.state.menuAnchorEl}
                        aria-haspopup="true"
                    >
                        <MoreVertIcon />
                    </IconButton>
                    <ClickAwayListener onClickAway={this.hideMenu}>
                        <div>
                            <Menu
                                id="more-menu"
                                open={Boolean(this.state.menuAnchorEl)}
                                anchorEl={this.state.menuAnchorEl}
                                anchorOrigin={{
                                    vertical: 'bottom',
                                    horizontal: 'left',
                                }}
                            >
                                <MenuItem onClick={this.menuEditClick}>
                                    Edit
                                </MenuItem>
                                <MenuItem onClick={this.hideMenu}>
                                    Delete
                                </MenuItem>
                            </Menu>
                        </div>
                    </ClickAwayListener>
                    <IconButton
                        onClick={this.toggleExpandPanel}
                        aria-label="Expand"
                        style={{ paddingRight: '12px' }}
                    >
                        {this.state.expanded ? (
                            <ExpandLessIcon />
                        ) : (
                            <ExpandMoreIcon />
                        )}
                    </IconButton>
                </ExpansionPanelSummary>
                <ExpansionPanelDetails>
                    <Table>
                        <TableHead>
                            <TableRow>
                                <TableCell>Set</TableCell>
                                <TableCell>Reps</TableCell>
                                <TableCell>Weight (kg)</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {this.props.workoutExercise.sets.map((s, i) => {
                                return (
                                    <TableRow key={i}>
                                        <TableCell>{i + 1}</TableCell>
                                        <TableCell>{s.reps}</TableCell>
                                        <TableCell>{s.weightInKg}</TableCell>
                                    </TableRow>
                                )
                            })}
                        </TableBody>
                    </Table>
                </ExpansionPanelDetails>
            </ExpansionPanel>
        )
    }
}
