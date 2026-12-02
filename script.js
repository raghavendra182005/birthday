/* =====================================
   FLOATING HEARTS
===================================== */

function createHeart() {
  const container = document.getElementById("heartsBg");
  if (!container) return;

  const heart = document.createElement("span");
  heart.className = "floating-heart";

  heart.textContent = ["♡", "♥", "✿", "💕"][
    Math.floor(Math.random() * 4)
  ];

  heart.style.left = Math.random() * 100 + "%";
  heart.style.fontSize = (12 + Math.random() * 17) + "px";
  heart.style.animationDuration = (7 + Math.random() * 6) + "s";

  container.appendChild(heart);
  setTimeout(() => heart.remove(), 14000);
}

if (document.getElementById("heartsBg")) {
  setInterval(createHeart, 650);
}


/* =====================================
   BIRTHDAY CAKE
===================================== */

function blowCandles() {
  const cake = document.getElementById("cake");
  const message = document.getElementById("cakeMessage");
  const button = document.getElementById("blowBtn");

  if (!cake || cake.classList.contains("blown")) return;

  cake.classList.add("blown");

  if (message) {
    message.textContent = "Yay! Your wish is on its way! ✨";
  }

  if (button) {
    button.textContent = "♡ Candles blown!";
  }

  const note = document.getElementById("wishNote");

  if (note) {
    note.classList.add("show");
  }

  celebrate();
}


function cutCake() {
  const cake = document.getElementById("cake");
  const message = document.getElementById("cakeMessage");
  const button = document.getElementById("cutBtn");

  if (!cake || cake.classList.contains("cut")) return;

  cake.classList.add("cut");

  if (message) {
    message.textContent = "Here's your sweetest slice! 🍰";
  }

  if (button) {
    button.textContent = "♡ Cake cut!";
  }

  celebrate();
}


function celebrate() {
  const container = document.getElementById("heartsBg");
  if (!container) return;

  for (let i = 0; i < 18; i++) {
    setTimeout(() => {
      const heart = document.createElement("span");
      heart.className = "floating-heart";

      heart.textContent = ["💗", "✨", "💕", "🎀"][i % 4];

      heart.style.left = (15 + Math.random() * 70) + "%";
      heart.style.bottom = "20px";
      heart.style.fontSize = "22px";
      heart.style.animationDuration = "4s";

      container.appendChild(heart);
      setTimeout(() => heart.remove(), 4500);
    }, i * 70);
  }
}


/* =====================================
   HER PHOTO GALLERY
===================================== */

const photos = [
  { src: "images/varshitha-1.jpg", caption: "A little sunshine ♡" },
  { src: "images/varshitha-2.jpg", caption: "That beautiful smile 🌷" },
  { src: "images/varshitha-3.jpg", caption: "Simply lovely ✨" },
  { src: "images/varshitha-4.jpg", caption: "Always glowing 💗" },
  { src: "images/varshitha-5.jpg", caption: "Keep being you 🎀" },
  { src: "images/varshitha-6.jpg", caption: "Always cute ♡" },
  { src: "images/varshitha-7.jpg", caption: "Pure charm 🌷" },
  { src: "images/varshitha-8.jpg", caption: "Pretty little moment 🦋" },
  { src: "images/varshitha-9.jpg", caption: "Too adorable to handle 💕" },
  { src: "images/varshitha-10.jpg", caption: "Absolute showstopper ❤️‍🔥" },
  { src: "images/varshitha-11.jpg", caption: "So effortlessly pretty ♡" },
  { src: "images/varshitha-12.jpg", caption: "Grace in every frame 🌷" },
  { src: "images/varshitha-13.jpg", caption: "Looking like a dream 🌸" },
  { src: "images/varshitha-14.jpg", caption: "Festive queen vibes ✨" },
  { src: "images/varshitha-15.jpg", caption: "Coolest vibe around 😎" },
  { src: "images/varshitha-16.jpg", caption: "Born to shine 💖" }
];

/* Preload photos so the next image is ready before it is displayed. */
const preloadedPhotos = photos.map((photo) => {
  const image = new Image();
  image.decoding = "async";
  image.src = photo.src;
  return image;
});

let currentPhoto = 0;
let galleryIsAnimating = false;
let galleryIsDragging = false;
let galleryTouchStartX = 0;
let galleryTouchCurrentX = 0;

const SWIPE_THRESHOLD = 65;
const GALLERY_TRANSITION_MS = 480;

function updateGalleryContent(index) {
  const image = document.getElementById("galleryImage");
  const caption = document.getElementById("photoCaption");
  const count = document.getElementById("photoCount");
  const progress = document.getElementById("progressFill");

  if (!image || !caption) return;

  currentPhoto = (index + photos.length) % photos.length;

  image.src = photos[currentPhoto].src;
  image.alt = "Varshitha - Photo " + (currentPhoto + 1);
  caption.textContent = photos[currentPhoto].caption;

  if (count) {
    count.textContent =
      String(currentPhoto + 1).padStart(2, "0") +
      " / " +
      String(photos.length).padStart(2, "0");
  }

  if (progress) {
    progress.style.width =
      ((currentPhoto + 1) / photos.length * 100) + "%";
  }
}

/*
  The photo card follows the finger while dragging.
  Once the swipe is released, the outgoing card completes
  its slide. Only then is the photo content updated.
  The new photo then slides smoothly into the frame.
*/
function animateGalleryChange(direction) {
  const frame = document.getElementById("photoFrame");

  if (!frame || galleryIsAnimating) return;

  galleryIsAnimating = true;

  const nextIndex =
    (currentPhoto + direction + photos.length) % photos.length;

  const outgoingX = direction > 0 ? "-110%" : "110%";
  const incomingX = direction > 0 ? "110%" : "-110%";
  const outgoingRotation = direction > 0 ? "3deg" : "-3deg";
  const incomingRotation = direction > 0 ? "-3deg" : "3deg";

  frame.classList.remove("is-dragging");

  // Slide the current photo out.
  frame.style.transition =
    `transform ${GALLERY_TRANSITION_MS}ms cubic-bezier(0.22, 0.61, 0.36, 1), opacity ${GALLERY_TRANSITION_MS}ms ease`;

  frame.style.transform =
    `translate3d(${outgoingX}, 0, 0) rotate(${outgoingRotation})`;

  frame.style.opacity = "0.35";

  // Wait until the outgoing swipe has fully completed.
  setTimeout(() => {
    updateGalleryContent(nextIndex);

    // Position the new photo just outside the opposite side.
    frame.style.transition = "none";
    frame.style.transform =
      `translate3d(${incomingX}, 0, 0) rotate(${incomingRotation})`;
    frame.style.opacity = "0.35";

    // Animate the new photo into the center.
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        frame.style.transition =
          `transform ${GALLERY_TRANSITION_MS}ms cubic-bezier(0.22, 0.61, 0.36, 1), opacity ${GALLERY_TRANSITION_MS}ms ease`;

        frame.style.transform = "translate3d(0, 0, 0) rotate(-1.5deg)";
        frame.style.opacity = "1";
      });
    });

    setTimeout(() => {
      frame.style.transition = "";
      frame.style.transform = "";
      frame.style.opacity = "";
      galleryIsAnimating = false;
    }, GALLERY_TRANSITION_MS + 40);

  }, GALLERY_TRANSITION_MS);
}

function showPhoto(index) {
  const direction = index >= currentPhoto ? 1 : -1;
  const wrappedIndex = (index + photos.length) % photos.length;

  if (wrappedIndex === currentPhoto || galleryIsAnimating) return;

  // Handle wrap-around direction correctly.
  let actualDirection = direction;

  if (currentPhoto === photos.length - 1 && wrappedIndex === 0) {
    actualDirection = 1;
  } else if (currentPhoto === 0 && wrappedIndex === photos.length - 1) {
    actualDirection = -1;
  }

  animateGalleryChange(actualDirection);
}

function changePhoto(direction) {
  if (direction === 0) return;
  animateGalleryChange(direction > 0 ? 1 : -1);
}


/* =====================================
   GALLERY SWIPE SUPPORT
===================================== */

const gallery = document.getElementById("galleryContainer");
const photoFrame = document.getElementById("photoFrame");

if (gallery && photoFrame) {
  gallery.addEventListener("touchstart", (event) => {
    if (galleryIsAnimating || event.touches.length !== 1) return;

    galleryTouchStartX = event.touches[0].clientX;
    galleryTouchCurrentX = galleryTouchStartX;
    galleryIsDragging = true;

    photoFrame.classList.add("is-dragging");
    photoFrame.style.transition = "none";
  }, { passive: true });

  gallery.addEventListener("touchmove", (event) => {
    if (!galleryIsDragging || galleryIsAnimating) return;

    galleryTouchCurrentX = event.touches[0].clientX;

    const distance = galleryTouchCurrentX - galleryTouchStartX;
    const rotation = Math.max(-4, Math.min(4, distance / 45));

    // Move the actual photo card with the finger.
    photoFrame.style.transform =
      `translate3d(${distance}px, 0, 0) rotate(${rotation - 1.5}deg)`;
  }, { passive: true });

  gallery.addEventListener("touchend", (event) => {
    if (!galleryIsDragging || galleryIsAnimating) return;

    if (event.changedTouches.length) {
      galleryTouchCurrentX = event.changedTouches[0].clientX;
    }

    galleryIsDragging = false;

    const distance = galleryTouchCurrentX - galleryTouchStartX;
    photoFrame.classList.remove("is-dragging");

    if (Math.abs(distance) >= SWIPE_THRESHOLD) {
      // Finger moved left = next photo; right = previous photo.
      animateGalleryChange(distance < 0 ? 1 : -1);
    } else {
      // Not enough distance: return the same photo to its place.
      photoFrame.style.transition =
        "transform 360ms cubic-bezier(0.22, 0.61, 0.36, 1)";

      photoFrame.style.transform =
        "translate3d(0, 0, 0) rotate(-1.5deg)";

      setTimeout(() => {
        photoFrame.style.transition = "";
        photoFrame.style.transform = "";
      }, 380);
    }
  }, { passive: true });

  gallery.addEventListener("touchcancel", () => {
    if (!galleryIsDragging) return;

    galleryIsDragging = false;
    photoFrame.classList.remove("is-dragging");

    photoFrame.style.transition =
      "transform 360ms cubic-bezier(0.22, 0.61, 0.36, 1)";

    photoFrame.style.transform =
      "translate3d(0, 0, 0) rotate(-1.5deg)";

    setTimeout(() => {
      photoFrame.style.transition = "";
      photoFrame.style.transform = "";
    }, 380);
  }, { passive: true });
}


/* =====================================
   GALLERY KEYBOARD NAVIGATION
===================================== */

document.addEventListener("keydown", (event) => {
  if (!document.getElementById("galleryContainer")) return;

  if (event.key === "ArrowRight") {
    changePhoto(1);
  }

  if (event.key === "ArrowLeft") {
    changePhoto(-1);
  }
});


/* =====================================
   SHOW INITIAL GALLERY IMAGE
===================================== */

if (document.getElementById("galleryContainer")) {
  updateGalleryContent(0);
}


/* =====================================
   OPEN THE FINAL LETTER
===================================== */

function openLetter() {
  const intro = document.getElementById("letterIntro");
  const fullLetter = document.getElementById("fullLetter");
  const button = document.getElementById("openLetterBtn");

  if (
    !intro ||
    !fullLetter ||
    intro.classList.contains("opening")
  ) {
    return;
  }

  intro.classList.add("opening");

  if (button) {
    button.disabled = true;
  }

  setTimeout(() => {
    intro.style.display = "none";
    fullLetter.classList.add("visible");
    fullLetter.scrollTop = 0;
  }, 900);
}


/* =====================================
   FLOATING PETALS AND HEARTS
===================================== */

function createLetterParticle() {
  const container = document.getElementById("letterParticles");
  if (!container) return;

  const particle = document.createElement("span");
  particle.className = "letter-particle";

  const decorations = ["♡", "✿", "♥", "✧", "🌸"];

  particle.textContent =
    decorations[Math.floor(Math.random() * decorations.length)];

  particle.style.left = Math.random() * 100 + "%";
  particle.style.fontSize = (13 + Math.random() * 17) + "px";
  particle.style.animationDuration = (8 + Math.random() * 7) + "s";

  container.appendChild(particle);
  setTimeout(() => particle.remove(), 16000);
}

if (document.getElementById("letterParticles")) {
  setInterval(createLetterParticle, 500);
}


/* =====================================
   VIDEO AND PARENT MUSIC CONTROL
===================================== */

// Background music and controls belong to the parent index.html.
// This page only communicates video playback status.

const birthdayVideo =
  document.getElementById("birthdayVideo") ||
  document.querySelector("video");


function sendMusicMessage(type) {
  if (window.parent && window.parent !== window) {
    window.parent.postMessage(
      { type: type },
      window.location.origin
    );
  }
}


if (birthdayVideo) {
  birthdayVideo.addEventListener("play", () => {
    sendMusicMessage("VIDEO_PLAYING");
  });

  birthdayVideo.addEventListener("pause", () => {
    if (!birthdayVideo.ended) {
      sendMusicMessage("VIDEO_STOPPED");
    }
  });

  birthdayVideo.addEventListener("ended", () => {
    sendMusicMessage("VIDEO_STOPPED");
  });
}


/* =====================================
   BIRTHDAY WEBSITE LOCK SYSTEM
===================================== */

const correctPassword = "0712";
const pinInputs = document.querySelectorAll(".pin-digit");


/* =====================================
   AUTOMATIC FIRST PIN FOCUS
===================================== */

function focusFirstPinBox() {
  const firstPin = document.querySelector(".pin-digit");

  if (firstPin) {
    firstPin.focus();
  }
}


if (document.readyState === "loading") {
  document.addEventListener(
    "DOMContentLoaded",
    focusFirstPinBox,
    { once: true }
  );
} else {
  focusFirstPinBox();
}


/* =====================================
   AUTOMATIC PIN BOX MOVEMENT
===================================== */

pinInputs.forEach((input, index) => {
  input.addEventListener("input", () => {
    input.value = input.value.replace(/\D/g, "").slice(0, 1);

    if (input.value && index < pinInputs.length - 1) {
      pinInputs[index + 1].focus();
    }
  });

  input.addEventListener("keydown", (event) => {
    if (
      event.key === "Backspace" &&
      !input.value &&
      index > 0
    ) {
      pinInputs[index - 1].focus();
    }

    if (event.key === "Enter") {
      unlockWebsite();
    }
  });
});


/* =====================================
   UNLOCK FUNCTION
===================================== */

function unlockWebsite() {
  const enteredPassword = [...document.querySelectorAll(".pin-digit")]
    .map(input => input.value)
    .join("");

  if (enteredPassword === correctPassword) {
    sessionStorage.setItem(
      "birthdayWebsiteUnlocked",
      "true"
    );

    // Start the music through the parent index.html.
    if (window.parent && window.parent !== window) {
      if (
        typeof window.parent.startBirthdayMusic === "function"
      ) {
        window.parent.startBirthdayMusic();
      }

      sendMusicMessage("BIRTHDAY_UNLOCKED");
    }

    const lockScreen = document.querySelector(".lock-screen");
    const website = document.getElementById("websiteContent");

    if (lockScreen) {
      lockScreen.classList.add("unlocking");
    }

    setTimeout(() => {
      if (lockScreen) {
        lockScreen.style.display = "none";
      }

      if (website) {
        website.style.display = "block";
      }
    }, 800);

  } else {
    alert("Oops! Wrong PIN. Try again 💗");
  }
}


/* =====================================
   KEEP WEBSITE UNLOCKED
===================================== */

function checkWebsiteUnlock() {
  if (
    sessionStorage.getItem("birthdayWebsiteUnlocked") === "true"
  ) {
    const lockScreen =
      document.getElementById("lockScreen") ||
      document.querySelector(".lock-screen");

    const website = document.getElementById("websiteContent");

    if (lockScreen) {
      lockScreen.style.display = "none";
    }

    if (website) {
      website.style.display = "block";
    }

    // Do not restart music here.
    // The parent index.html maintains the music state.
  }
}


if (document.readyState === "loading") {
  document.addEventListener(
    "DOMContentLoaded",
    checkWebsiteUnlock
  );
} else {
  checkWebsiteUnlock();
}


/* =====================================
   LIVE AGE COUNTER
   Date of birth: 07 December 2005
===================================== */

function updateAgeTimer() {
  const yearsElement = document.getElementById("years");
  const monthsElement = document.getElementById("months");
  const daysElement = document.getElementById("days");
  const hoursElement = document.getElementById("hours");
  const minutesElement = document.getElementById("minutes");
  const secondsElement = document.getElementById("seconds");

  if (
    !yearsElement ||
    !monthsElement ||
    !daysElement ||
    !hoursElement ||
    !minutesElement ||
    !secondsElement
  ) {
    return;
  }

  const birthDate = new Date(2005, 11, 7, 0, 0, 0);
  const now = new Date();

  if (now < birthDate) return;

  let cursor = new Date(birthDate);

  // Calculate completed years
  let years = now.getFullYear() - cursor.getFullYear();

  let yearCheck = new Date(cursor);
  yearCheck.setFullYear(yearCheck.getFullYear() + years);

  if (yearCheck > now) {
    years--;
  }

  cursor.setFullYear(birthDate.getFullYear() + years);

  // Calculate completed months
  let months =
    (now.getFullYear() - cursor.getFullYear()) * 12 +
    (now.getMonth() - cursor.getMonth());

  let monthCheck = new Date(cursor);
  monthCheck.setMonth(monthCheck.getMonth() + months);

  if (monthCheck > now) {
    months--;
  }

  cursor.setMonth(cursor.getMonth() + months);

  // Calculate remaining time
  let remaining = now - cursor;

  const days = Math.floor(remaining / 86400000);
  remaining %= 86400000;

  const hours = Math.floor(remaining / 3600000);
  remaining %= 3600000;

  const minutes = Math.floor(remaining / 60000);
  remaining %= 60000;

  const seconds = Math.floor(remaining / 1000);

  // Update display
  yearsElement.textContent = years;
  monthsElement.textContent = months;
  daysElement.textContent = days;

  hoursElement.textContent = String(hours).padStart(2, "0");
  minutesElement.textContent = String(minutes).padStart(2, "0");
  secondsElement.textContent = String(seconds).padStart(2, "0");
}


/* =====================================
   START THE TIMER
===================================== */

updateAgeTimer();
setInterval(updateAgeTimer, 1000);