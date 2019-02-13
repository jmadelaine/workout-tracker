import React from 'react'
import { FormControl, Input, InputLabel } from '@material-ui/core'

const UsernameFormControl = props => {
    const { username, isError, onValueChange } = props
    return (
        <FormControl error={isError} margin="normal" required fullWidth>
            <InputLabel htmlFor="username">Username</InputLabel>
            <Input id="username" name="username" type="username" value={username} onChange={onValueChange} />
        </FormControl>
    )
}

export default UsernameFormControl
