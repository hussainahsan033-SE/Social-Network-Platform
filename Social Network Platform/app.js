// ===============================
// SOCIALX ULTIMATE JS CONTROLLER
// ===============================

document.addEventListener("DOMContentLoaded", () => {

  // ===============================
  // DROPDOWNS (Notifications/Profile)
  // ===============================
  const dropdowns = document.querySelectorAll(".dropdown");

  dropdowns.forEach(drop => {
    drop.addEventListener("click", (e) => {
      e.stopPropagation();
      drop.classList.toggle("active");

      // close others
      dropdowns.forEach(d => {
        if (d !== drop) d.classList.remove("active");
      });
    });
  });

  document.addEventListener("click", () => {
    dropdowns.forEach(d => d.classList.remove("active"));
  });


  // ===============================
  // LIKE BUTTON TOGGLE
  // ===============================
  document.querySelectorAll(".post-actions button").forEach(btn => {
    if (btn.innerText.includes("Like")) {
      btn.addEventListener("click", () => {
        btn.classList.toggle("liked");

        const icon = btn.querySelector("i");
        if (btn.classList.contains("liked")) {
          icon.classList.remove("fa-regular");
          icon.classList.add("fa-solid");
        } else {
          icon.classList.add("fa-regular");
          icon.classList.remove("fa-solid");
        }
      });
    }
  });


  // ===============================
  // COMPOSER (NEW POST)
  // ===============================
  const postBtn = document.querySelector(".post-btn");
  const textarea = document.querySelector(".composer textarea");

  postBtn.addEventListener("click", () => {
    const text = textarea.value.trim();
    if (!text) return;

    const post = createPost(text);
    document.querySelector("main").prepend(post);

    textarea.value = "";
  });

  function createPost(text) {
    const post = document.createElement("section");
    post.className = "post";

    post.innerHTML = `
      <div class="post-header">
        <div class="post-user">
          <img src="https://i.pravatar.cc/50">
          <div>
            <h4>You</h4>
            <span class="time">just now</span>
          </div>
        </div>
      </div>

      <div class="post-caption">${text}</div>

      <div class="post-stats">
        <span>👍 0</span>
        <span>💬 0</span>
        <span>👁 1</span>
      </div>

      <div class="post-actions">
        <button><i class="fa-regular fa-thumbs-up"></i> Like</button>
        <button><i class="fa-regular fa-comment"></i> Comment</button>
        <button><i class="fa-solid fa-share"></i> Share</button>
      </div>
    `;

    return post;
  }


  // ===============================
  // FILTER BUTTONS
  // ===============================
  document.querySelectorAll(".filters button").forEach(btn => {
    btn.addEventListener("click", () => {

      document.querySelectorAll(".filters button")
        .forEach(b => b.classList.remove("active"));

      btn.classList.add("active");

      const type = btn.innerText.toLowerCase();

      document.querySelectorAll(".post").forEach(post => {
        if (type === "all") {
          post.style.display = "block";
        } else {
          const text = post.innerText.toLowerCase();
          post.style.display = text.includes(type) ? "block" : "none";
        }
      });
    });
  });


  // ===============================
  // STORIES CLICK EFFECT
  // ===============================
  document.querySelectorAll(".story-card").forEach(story => {
    story.addEventListener("click", () => {
      story.classList.toggle("viewed");
    });
  });


  // ===============================
  // REELS PLAY/PAUSE ON HOVER
  // ===============================
  document.querySelectorAll(".reel-card video").forEach(video => {

    video.addEventListener("mouseenter", () => {
      video.play();
    });

    video.addEventListener("mouseleave", () => {
      video.pause();
    });

    video.addEventListener("click", () => {
      if (video.paused) video.play();
      else video.pause();
    });
  });


  // ===============================
  // CHAT ACTIVE SWITCH
  // ===============================
  document.querySelectorAll(".chat-user").forEach(user => {
    user.addEventListener("click", () => {

      document.querySelectorAll(".chat-user")
        .forEach(u => u.classList.remove("active"));

      user.classList.add("active");
    });
  });


  // ===============================
  // MOBILE NAV ACTIVE STATE
  // ===============================
  document.querySelectorAll(".mobile-nav i").forEach(icon => {
    icon.addEventListener("click", () => {

      document.querySelectorAll(".mobile-nav i")
        .forEach(i => i.classList.remove("active"));

      icon.classList.add("active");
    });
  });


 

    // ======================
    // VIEW PROFILE
    // ======================
    if (action === "view profile") {

      document.querySelector(".profile-page")?.classList.add("active");

      // hide feed posts if needed
      document.querySelectorAll(".post").forEach(p => {
        p.style.display = "none";
      });

    }

    // ======================
    // SETTINGS
    // ======================
    if (action === "settings") {

      alert("Settings page coming soon 🚀");

      // OR you can show settings section
      // document.getElementById("settingsPage").classList.add("active");

    }

    // ======================
    // LOGOUT
    // ======================
    if (action === "logout") {

      alert("Logged out successfully");

      // demo behavior
      location.reload();
    }

  });
document.addEventListener("DOMContentLoaded", () => {

  const fab = document.querySelector(".fab");
  const chatBox = document.getElementById("chatBox");

  if (!fab || !chatBox) {
    console.log("FAB or ChatBox missing");
    return;
  }

  // OPEN CHAT ON PLUS BUTTON
  fab.addEventListener("click", () => {
    chatBox.classList.add("active");
  });

});

// CLOSE CHAT
function closeChat() {
  document.getElementById("chatBox").classList.remove("active");
}

