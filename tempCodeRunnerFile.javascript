const arr = [
    {
        name: 'a',
        hasUserImplemented: true,
        usersWhoImplementedCount: 1000,
    },
    {
        name: 'b',
        hasUserImplemented: false,
        usersWhoImplementedCount: 2000,
    },
    {
        name: 'd',
        hasUserImplemented: false,
        usersWhoImplementedCount: 6000,
    },
    {
        name: 'c',
        hasUserImplemented: false,
        usersWhoImplementedCount: 6000,
    },
    {
        name: 'e',
        hasUserImplemented: true,
        usersWhoImplementedCount: 3000,
    },
    {
        name: 'f',
        hasUserImplemented: false,
        usersWhoImplementedCount: 6000,
    },
]

const sortByProps = arr => {
    return arr.sort((a, b) => {
        return b.hasUserImplemented !== a.hasUserImplemented
            ? b.hasUserImplemented
                ? 1
                : -1
            : b.usersWhoImplementedCount !== a.usersWhoImplementedCount
            ? b.usersWhoImplementedCount > a.usersWhoImplementedCount
                ? 1
                : -1
            : b.name < a.name
    })
}

console.log(sortByProps(arr))
