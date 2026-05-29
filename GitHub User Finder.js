async function findUser(){

  const username =
    document.getElementById("username").value;

  const profile =
    document.getElementById("profile");

  const error =
    document.getElementById("error");

  profile.style.display = "none";
  error.style.display = "none";

  try{

    const response = await fetch(
      `https://api.github.com/users/${username}`
    );

    if(!response.ok){
      throw new Error("User not found");
    }

    const data = await response.json();

    document.getElementById("avatar").src =
      data.avatar_url;

    document.getElementById("name").innerHTML =
      data.name || data.login;

    document.getElementById("bio").innerHTML =
      data.bio || "No bio available";

    document.getElementById("followers").innerHTML =
      data.followers;

    document.getElementById("following").innerHTML =
      data.following;

    document.getElementById("repos").innerHTML =
      data.public_repos;

    document.getElementById("profileLink").href =
      data.html_url;

    profile.style.display = "block";

  }

  catch{

    error.style.display = "block";

  }

}