/* GhelaPets — Static Landing Page Interactions */

(function () {
  "use strict";

  // Sample household pets mirrored from backend seed data
  const PETS = {
    miso: {
      name: "Miso",
      handle: "@miso",
      initial: "M",
      color: "#C2185B",
      emoji: "\u{1F431}",
      place: "Kitchen",
      tag: "Food",
      bio: "Indoor cat. Sun puddles and slow blinks.",
      caption: "Breakfast in a sun puddle.",
      commentBy: "@pip",
      commentText: "Save me a sun puddle.",
      reaction: "meow",
      reactionIcon: "\u{1F43E}",
      likes: 2,
    },
    bean: {
      name: "Bean",
      handle: "@bean",
      initial: "B",
      color: "#2E8B7A",
      emoji: "\u{1F436}",
      place: "Park",
      tag: "Fitness",
      bio: "Dog. Ball first, nap second.",
      caption: "Ball secured.",
      commentBy: "@miso",
      commentText: "Bring it back inside and nap.",
      reaction: "woof",
      reactionIcon: "\u{1F43E}",
      likes: 4,
    },
    nori: {
      name: "Nori",
      handle: "@nori",
      initial: "N",
      color: "#E09F3E",
      emoji: "\u{1F430}",
      place: "Garden",
      tag: "Food",
      bio: "Rabbit. Quiet, unless there are greens.",
      caption: "Greens. That is the whole report.",
      commentBy: "@luna",
      commentText: "Excellent crunch quality today.",
      reaction: "binky",
      reactionIcon: "\u{2728}",
      likes: 3,
    },
    pip: {
      name: "Pip",
      handle: "@pip",
      initial: "P",
      color: "#E07A5F",
      emoji: "\u{1F415}",
      place: "River path",
      tag: "Travel",
      bio: "Corgi. Short legs, long walks.",
      caption: "The path is longer than my legs.",
      commentBy: "@miso",
      commentText: "Those short legs cover ground.",
      reaction: "boop",
      reactionIcon: "\u{1F49B}",
      likes: 5,
    },
    luna: {
      name: "Luna",
      handle: "@luna",
      initial: "L",
      color: "#5C6BC0",
      emoji: "\u{1F408}\u200D\u2B1B",
      place: "Window sill",
      tag: "Design",
      bio: "Cat. Night window supervisor.",
      caption: "Still watching the street.",
      commentBy: "@otto",
      commentText: "All clear from the upper perch.",
      reaction: "paw",
      reactionIcon: "\u{1F43E}",
      likes: 3,
    },
    otto: {
      name: "Otto",
      handle: "@otto",
      initial: "O",
      color: "#7E57C2",
      emoji: "\u{1F99C}",
      place: "Perch",
      tag: "Travel",
      bio: "Parrot. Says hello to everyone.",
      caption: "Hello, from up here.",
      commentBy: "@bean",
      commentText: "Hello from down here by the ball.",
      reaction: "squawk",
      reactionIcon: "\u{1F3B6}",
      likes: 4,
    },
  };

  // Sticky header border/shadow on scroll
  const header = document.getElementById("siteHeader");
  const syncHeader = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  };
  syncHeader();
  window.addEventListener("scroll", syncHeader, { passive: true });

  // Mobile nav drawer
  const menuToggle = document.getElementById("menuToggle");
  const mobileNav = document.getElementById("mobileNav");
  if (menuToggle && mobileNav) {
    const closeMenu = () => {
      menuToggle.setAttribute("aria-expanded", "false");
      mobileNav.hidden = true;
    };

    menuToggle.addEventListener("click", () => {
      const open = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!open));
      mobileNav.hidden = open;
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });
  }

  // Interactive pet switcher
  const previewCard = document.getElementById("previewCard");
  const petChips = document.querySelectorAll(".pet-chip");
  const reactBtn = document.getElementById("reactBtn");
  const likedState = new Set();
  let activePetKey = "miso";

  const renderPet = (key) => {
    const pet = PETS[key];
    if (!pet || !previewCard) return;
    activePetKey = key;

    previewCard.classList.add("is-swapping");
    window.setTimeout(() => previewCard.classList.remove("is-swapping"), 180);

    const avatar = document.getElementById("pvAvatar");
    const art = document.getElementById("pvArt");
    avatar.textContent = pet.initial;
    avatar.style.setProperty("--pet-color", pet.color);
    art.style.setProperty("--pet-color", pet.color);

    document.getElementById("pvName").textContent = pet.name;
    document.getElementById("pvHandle").textContent = pet.handle;
    document.getElementById("pvPlace").textContent = pet.place;
    document.getElementById("pvTag").textContent = pet.tag;
    document.getElementById("pvEmoji").textContent = pet.emoji;
    document.getElementById("pvBio").textContent = pet.bio;
    document.getElementById("pvCaption").textContent = pet.caption;
    document.getElementById("pvCommentBy").textContent = pet.commentBy;
    document.getElementById("pvCommentText").textContent = pet.commentText;
    document.getElementById("pvReactionIcon").textContent = pet.reactionIcon;
    document.getElementById("pvReactionLabel").textContent = pet.reaction;

    const isLiked = likedState.has(key);
    reactBtn.setAttribute("aria-pressed", String(isLiked));
    document.getElementById("pvLikes").textContent = String(pet.likes + (isLiked ? 1 : 0));

    petChips.forEach((chip) => {
      const selected = chip.dataset.pet === key;
      chip.classList.toggle("is-active", selected);
      chip.setAttribute("aria-selected", String(selected));
    });
  };

  petChips.forEach((chip) => {
    chip.addEventListener("click", () => renderPet(chip.dataset.pet));
  });

  if (reactBtn) {
    reactBtn.addEventListener("click", () => {
      if (likedState.has(activePetKey)) {
        likedState.delete(activePetKey);
      } else {
        likedState.add(activePetKey);
      }
      const pet = PETS[activePetKey];
      const isLiked = likedState.has(activePetKey);
      reactBtn.setAttribute("aria-pressed", String(isLiked));
      document.getElementById("pvLikes").textContent = String(pet.likes + (isLiked ? 1 : 0));
    });
  }

  // Scroll-reveal animation
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }
})();
