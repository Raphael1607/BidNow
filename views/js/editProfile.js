let id;

$(async function () {
  
    let response = await fetch("/api/users/me?token=" + sessionStorage.token);

    if (response.ok) {
        let data = await response.json();
        id = data._id;

        $("#userId").val(data.user_id);
        $("#name").val(data.name);
    } else {
        let err = await response.json();
        alert(err.message);
        history.back(); 
    }


    $("#editProfileForm").on("submit", updateProfile);
      $("#deleteProfileButton").on("click", deleteProfile);

});

async function updateProfile(e) {
    e.preventDefault();

    let data = new FormData(e.target);
    let updates = Object.fromEntries(data.entries());

    let response = await fetch("/api/users/" + id + "?token=" + sessionStorage.token, {
        method: "PUT",
        body: JSON.stringify(updates),
        headers: {
            "Content-Type": "application/json"
        }
    });

    if (response.ok) {
        let data = await response.json();
        $("#statusMessage").text(data.message);
    } else {
        let err = await response.json();
        $("#statusMessage").text(err.message);
    }
}

async function deleteProfile() {
    if (!confirm("Are you sure you want to delete your profile? This action cannot be undone.")) {
        return;
    }

    let response = await fetch("/api/users/" + id + "?token=" + sessionStorage.token, {
        method: "DELETE",
        headers: {
            "Content-Type": "application/json"
        }
    });

    if (response.ok) {
        let data = await response.json();
        $("#statusMessage").text(data.message);
        sessionStorage.clear();
        window.location.href = "/login.html";
    } else {
        let err = await response.json();
        $("#statusMessage").text(err.message);
    }
}
