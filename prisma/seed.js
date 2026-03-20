

const userData = [
    {
        name: "Pat Sela",
        email: "sela12@gmail.com"
    },
    {
        name: "My My",
        email: "mymy12@gmail.com"
    },
    {
        name: "Ty Ty",
        email: "tyty12@gmail.com"
    },
    {
        name: "Srey Net",
        email: "sreynet12@gmail.com"
    }
];

async function addUser() {
    for (const u of userData) {
        await prisma.user.create({
            data: u
        });
    }
}

addUser()
