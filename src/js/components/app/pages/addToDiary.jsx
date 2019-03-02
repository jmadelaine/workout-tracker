import React, { useState } from 'react'

import { withStyles, Paper, Grid, FormControlLabel, FormControl, Checkbox, Button } from '@material-ui/core'
import AddIcon from '@material-ui/icons/Add'

import PageBase from '../shared/pageBase'
import Form from '../../shared/form'
import { TextField } from 'material-ui'

const styles = theme => ({
    root: {
        display: 'flex',
        margin: `0`,
        flex: '1 1 auto',
    },
    flexFill: {
        display: 'flex',
        flexFlow: 'column',
        flex: '1 0 auto',
    },
    flexContent: {
        display: 'flex',
        flexFlow: 'column',
        flex: '0 0 auto',
    },
    listFlexContainer: {
        display: 'flex',
        flexFlow: 'column',
        flex: '1 0 0',
    },
})

const AddToDiaryPage = props => {
    const { classes } = props
    const [saveAsWorkout, setSaveAsWorkout] = useState(false)

    return (
        <PageBase heading="Diary - Add">
            <div className={classes.root}>
                <Grid container className={classes.flexFill}>
                    <Grid item xs={12} className={classes.flexContent}>
                        <Paper square className={classes.formPaper}>
                            <Button color="primary">Add</Button>

                            <Form>
                                <FormControl>
                                    <FormControlLabel
                                        label="Save as workout"
                                        control={
                                            <Checkbox
                                                color="primary"
                                                checked={saveAsWorkout}
                                                onChange={() => setSaveAsWorkout(!saveAsWorkout)}
                                            />
                                        }
                                    />
                                </FormControl>
                            </Form>
                        </Paper>
                    </Grid>
                    <Grid item xs={12} className={classes.listFlexContainer}>
                        <Paper square className={classes.listFlexContainer} />
                    </Grid>
                </Grid>
            </div>
        </PageBase>
    )
}

export default withStyles(styles)(AddToDiaryPage)
