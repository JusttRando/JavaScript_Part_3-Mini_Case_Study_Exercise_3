const modal = document.querySelector(".modal");

document.getElementById("login-form").addEventListener("submit", function (e) {
    e.preventDefault();

    const username = document.getElementById("uname").value.trim();
    const password = document.getElementById("pwd").value.trim();

    if (username === "james" && password === "gun") {
        window.location.href = "Index.html";
    } else {
        modal.style.display = "block";
    }
});



function dismissModal() 
{
    modal.style.display = "none";
}

function toggleNav() {
  const sidebar = document.querySelector(".nav-sidebar");
  const toggleBtn = document.querySelector(".btn-toggle-nav");
  const links = sidebar.querySelector("ul");

  sidebar.classList.toggle("open");
  toggleBtn.classList.toggle("rotated");

  if (sidebar.classList.contains("open")) {
    
    links.style.visibility = "visible";
    links.style.opacity = "1";
  } else {
    
    links.style.opacity = "0";
    setTimeout(() => {
      if (!sidebar.classList.contains("open")) {
        links.style.visibility = "hidden";
      }
    }, 300);
  }
}