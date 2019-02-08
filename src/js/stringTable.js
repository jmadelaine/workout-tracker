const STRING_TABLE = {
    AUTHENTICATION: {
        CREDENTIALS: {
            INCORRECT: 'Incorrect email or password',
        },
        EMAIL: {
            COMPLEXITY: 'Enter a valid email',
            EMPTY_FIELD: 'Enter an email',
            IN_USE: 'Email already in use',
        },
        PASSWORD: {
            COMPLEXITY: 'Use 8 or more characters',
            EMPTY_FIELD: 'Enter a password',
        },
        USERNAME: {
            COMPLEXITY: 'Enter a username',
            EMPTY_FIELD: 'Enter a username',
            IN_USE: 'Username already in use',
        },
        USER: {
            DEACTIVATED: 'User is deactivated',
            LOCKED:
                'User is locked out. Use the forgot password link to send a reset email',
        },
    },
    GENERIC: {
        UNKNOWN_SUBMIT_ERROR: 'An error occurred, please try again',
    },
    PAGES: {
        SIGN_UP: {
            HEADING: 'Sign up',
            LINKS: {
                SIGN_IN: 'Sign in instead',
            },
        },
        SIGN_IN: {
            HEADING: 'Sign in',
            LINKS: {
                SIGN_UP: 'Sign up instead',
                FORGOT_PASSWORD: 'Forgot password?',
            },
        },
        FORGOT_PASSWORD: {
            HEADING: 'Forgot password',
            MESSAGE:
                "Type your email and we'll send you a link to reset your password.",
            LINKS: {
                SIGN_IN: 'Back to sign in',
            },
        },
        FORGOT_PASSWORD_SENT: {
            HEADING: 'Reset email sent',
            MESSAGE:
                'A password reset email is on its way. Click the link in the email to set a new password.',
            LINKS: {
                SIGN_IN: 'Back to sign in',
            },
        },
        RESET_PASSWORD: {
            HEADING: 'Reset your password',
            MESSAGE: "Enter a new password that you'll remember.",
        },
        PASSWORD_RESET: {
            HEADING: 'Password was reset',
            MESSAGE: 'Your password was reset. You can now use it to sign in.',
            LINKS: {
                SIGN_IN: 'Go to sign in',
            },
        },
        EMAIL_VERIFICATION: {
            HEADING: 'Email verification',
            MESSAGE: "Type your email and we'll send you a verification link.",
            LINKS: {
                SIGN_IN: 'Go to sign in',
            },
        },
        EMAIL_VERIFICATION_SENT: {
            HEADING: 'Verify your email',
            MESSAGE:
                'A verification email is on its way. Click the link in the email to sign in.',
            LINKS: {
                SIGN_IN: 'Go to sign in',
                EMAIL_VERIFICATION: "Email didn't arrive?",
            },
        },
        EMAIL_VERIFICATION_REQUIRED: {
            HEADING: 'Email not verified',
            MESSAGE:
                'Before signing in you need to verify your email address. Click the link in the verification email to continue.',
            LINKS: {
                SIGN_IN: 'Back to sign in',
                EMAIL_VERIFICATION: "Email didn't arrive?",
            },
        },
        EMAIL_VERIFIED: {
            HEADING: 'Email verified',
            MESSAGE:
                'Your email has been verified. You can now sign in to your account.',
            LINKS: {
                SIGN_IN: 'Go to sign in',
            },
        },
    },
}

export default STRING_TABLE
