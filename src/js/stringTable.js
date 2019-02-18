const STRING_TABLE = {
    FORMS: {
        ERRORS: {
            CREDENTIALS: 'Incorrect email or password',
            SUBMIT: 'An error occurred, please try again',
            USER_DEACTIVATED: 'User is deactivated',
            USER_LOCKED: 'User is locked out. Use the forgot password link to send a reset email',
        },
        FIELDS: {
            EMAIL: {
                COMPLEXITY: 'Enter a valid email',
                EMPTY_FIELD: 'Enter an email',
                IN_USE: 'Email already in use',
                LABEL: 'Email',
                PLACEHOLDER: '',
            },
            PASSWORD: {
                COMPLEXITY: 'Use 8 or more characters',
                EMPTY_FIELD: 'Enter a password',
                LABEL: 'Password',
                PLACEHOLDER: '',
            },
            USERNAME: {
                COMPLEXITY: 'Enter a username',
                EMPTY_FIELD: 'Enter a username',
                IN_USE: 'Username already in use',
                LABEL: 'Username',
                PLACEHOLDER: '',
            },
        },
    },
    PAGES: {
        EMAIL_NOT_VERIFIED: {
            HEADING: 'Email not verified',
            LINKS: {
                SIGN_IN: 'Back to sign in',
                EMAIL_VERIFICATION: "Email didn't arrive?",
            },
            MESSAGE:
                'Before signing in you need to verify your email address. Click the link in the verification email to continue.',
        },
        EMAIL_VERIFICATION: {
            HEADING: 'Email verification',
            LINKS: {
                SIGN_IN: 'Go to sign in',
            },
            MESSAGE: "Type your email and we'll send you a verification link.",
        },
        EMAIL_VERIFICATION_SENT: {
            HEADING: 'Verify your email',
            LINKS: {
                SIGN_IN: 'Go to sign in',
                EMAIL_VERIFICATION: "Email didn't arrive?",
            },
            MESSAGE: 'A verification email is on its way to $email. Click the link in the email to sign in.',
        },
        EMAIL_VERIFIED: {
            HEADING: 'Email verified',
            LINKS: {
                SIGN_IN: 'Go to sign in',
            },
            MESSAGE: 'Thanks for verifying your email! You can now sign in.',
        },
        FORGOT_PASSWORD: {
            HEADING: 'Forgot password',
            LINKS: {
                SIGN_IN: 'Back to sign in',
            },
            MESSAGE: "Type your email and we'll send you a link to reset your password.",
        },
        FORGOT_PASSWORD_SENT: {
            HEADING: 'Reset email sent',
            LINKS: {
                SIGN_IN: 'Back to sign in',
            },
            MESSAGE: 'A password reset email is on its way. Click the link in the email to set a new password.',
        },
        PASSWORD_RESET: {
            HEADING: 'Password was reset',
            LINKS: {
                SIGN_IN: 'Go to sign in',
            },
            MESSAGE: 'Your password was reset. You can now use it to sign in.',
        },
        RESET_PASSWORD: {
            HEADING: 'Reset your password',
            MESSAGE: "Enter a new password that you'll remember.",
        },
        SIGN_IN: {
            HEADING: 'Sign in',
            LINKS: {
                SIGN_UP: 'Sign up instead',
                FORGOT_PASSWORD: 'Forgot password?',
            },
        },
        SIGN_UP: {
            HEADING: 'Sign up',
            LINKS: {
                SIGN_IN: 'Sign in instead',
            },
        },
    },
}

// prevents values being changed
Object.freeze(STRING_TABLE)

export default STRING_TABLE
