import React, { useState } from 'react'
import { FormControl, Input, InputLabel, InputAdornment, withStyles } from '@material-ui/core'
import VisibilityIcon from '@material-ui/icons/Visibility'
import VisibilityOffIcon from '@material-ui/icons/VisibilityOff'

const styles = theme => ({
    eye: {
        cursor: 'pointer',
    },
})

const PasswordFormControl = props => {
    const { classes, password, isError, onValueChange } = props
    const [isPasswordVisible, setIsPasswordVisible] = useState(false)

    return (
        <FormControl error={isError} margin="normal" required fullWidth>
            <InputLabel htmlFor="password">Password</InputLabel>
            <Input
                id="password"
                name="password"
                type={isPasswordVisible ? 'text' : 'password'}
                value={password}
                onChange={onValueChange}
                autoComplete="current-password"
                endAdornment={
                    <InputAdornment position="end">
                        {isPasswordVisible ? (
                            <VisibilityOffIcon
                                color={isError ? 'error' : 'primary'}
                                onClick={() => setIsPasswordVisible(false)}
                                className={classes.eye}
                            />
                        ) : (
                            <VisibilityIcon
                                color={isError ? 'error' : 'primary'}
                                onClick={() => setIsPasswordVisible(true)}
                                className={classes.eye}
                            />
                        )}
                    </InputAdornment>
                }
            />
        </FormControl>
    )
}

export default withStyles(styles)(PasswordFormControl)
