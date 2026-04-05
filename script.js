let users = {'artem':'password1', 'olga':'password2', 'max':'password3'};

function check() {
    let user = prompt('Enter user name');
    if (users[user]) {
        alert('User exists');
        // todo check password
    } else {
        alert('User not found');
    }
}

function add() {
    let user = prompt('Enter user name');
    let password = prompt('Enter password');
    users[user] = password;
    alert('User added');
}

// show all users
//alert(users['artem']);