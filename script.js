function maskPassword(pass) {
    return "*".repeat(pass.length);
}

function copyText(txt) {
    const showCopyAlert = () => {
        const alertBox = document.getElementById("alert");
        alertBox.style.display = "inline";
        setTimeout(() => alertBox.style.display = "none", 1500);
    };

    if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(txt).then(showCopyAlert).catch(() => {
            window.prompt("Copy this text:", txt);
        });
        return;
    }

    window.prompt("Copy this text:", txt);
}

function deletePassword(website) {
    if (confirm(`Delete password for ${website}?`)) {
        let arr = JSON.parse(localStorage.getItem("passwords")) || [];
        arr = arr.filter(e => e.website !== website);
        localStorage.setItem("passwords", JSON.stringify(arr));
        showPasswords();
    }
}

function showPasswords() {
    const table = document.getElementById("passwordTable");
    let data = JSON.parse(localStorage.getItem("passwords"));

    if (!data || data.length === 0) {
        table.innerHTML = "<tr><td colspan='4' style='text-align:center;padding:15px;'>No saved passwords</td></tr>";
        return;
    }

    table.innerHTML = `
        <tr>
            <th>Website</th>
            <th>Username</th>
            <th>Password</th>
            <th>Action</th>
        </tr>`;

    data.forEach(item => {
        table.innerHTML += `
        <tr>
            <td>${item.website} <img src="./copy.svg" width="14" onclick="copyText('${item.website}')"></td>
            <td>${item.username} <img src="./copy.svg" width="14" onclick="copyText('${item.username}')"></td>
            <td>${maskPassword(item.password)} <img src="./copy.svg" width="14" onclick="copyText('${item.password}')"></td>
            <td><button class="btnsm" onclick="deletePassword('${item.website}')">Delete</button></td>
        </tr>`;
    });
}

showPasswords();

// Form Submit Handler
document.getElementById("passwordForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const site = website.value.trim();
    const user = username.value.trim();
    const pass = password.value.trim();
    const error = document.getElementById("formError");

    if (!site || !user || !pass) {
        error.style.display = "block";
        return;
    }
    error.style.display = "none";

    let arr = JSON.parse(localStorage.getItem("passwords")) || [];
    arr.push({ website: site, username: user, password: pass });
    localStorage.setItem("passwords", JSON.stringify(arr));

    showPasswords();

    website.value = "";
    username.value = "";
    password.value = "";
});
