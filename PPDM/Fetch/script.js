fetch("https://jsonplaceholder.typicode.com/users/")

    .then(response => response.json())
    .then(user => {
        const allUsers = document.getElementById("userList");
        user.forEach((user) => {
            const u = document.createElement("li");
            u.textContent = user.name + " | " + user.email + user.email;
            allUsers.appendChild(u)
        })
    })
    .catch(error => {
        document.getElementById("userList").innerHTML = "Erro na requisição: " + error.message;});