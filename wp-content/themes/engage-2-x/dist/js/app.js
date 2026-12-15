/******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "./assets/js/app.js"
/*!**************************!*\
  !*** ./assets/js/app.js ***!
  \**************************/
(__unused_webpack_module, __unused_webpack_exports, __webpack_require__) {

(__webpack_require__(/*! es6-promise */ "./node_modules/es6-promise/dist/es6-promise.js").polyfill)();
// require('./components/MenuMobile');

if (!window.location.pathname.includes('annual')) {
  __webpack_require__(/*! ./components/NavBar */ "./assets/js/components/NavBar.js");
}
__webpack_require__(/*! ./components/FeaturedImgLightbox */ "./assets/js/components/FeaturedImgLightbox.js");
__webpack_require__(/*! ./components/PastInternsDropdown */ "./assets/js/components/PastInternsDropdown.js");
__webpack_require__(/*! ./components/Utilities */ "./assets/js/components/Utilities.js");
__webpack_require__(/*! ./components/Animation */ "./assets/js/components/Animation.js");
__webpack_require__(/*! ./components/Sidebar */ "./assets/js/components/Sidebar.js");
__webpack_require__(/*! ./components/FootnoteAccessibility */ "./assets/js/components/FootnoteAccessibility.js");

/***/ },

/***/ "./assets/js/components/Animation.js"
/*!*******************************************!*\
  !*** ./assets/js/components/Animation.js ***!
  \*******************************************/
() {

document.addEventListener("DOMContentLoaded", function () {
  var observerOptions = {
    root: null,
    // Observes the viewport by default
    rootMargin: '0px 0px -20px 0px',
    // Adjust the trigger point if needed
    threshold: 0 // Trigger when 95% of the element is visible
  };
  var fadeInAndUp = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        // Add the 'fade_in_and_up' class to all animating elements
        entry.target.classList.add('fade_in_and_up');

        // The delay class should already be applied based on DOM index
      }
    });
  }, observerOptions);

  // Select all elements with either 'fade-in-up-1' or 'fade-in-up-2' class
  var elementsToFadeInAndUp = document.querySelectorAll('.fade-in-up-1, .fade-in-up-2');
  elementsToFadeInAndUp.forEach(function (element) {
    fadeInAndUp.observe(element); // Observe each element
  });

  // Other animations:

  var parallaxBarScale = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('parallax_bar_scale');
      }
    });
  }, observerOptions);
  var elementsToParallaxBarScale = document.querySelectorAll('.item-parallax-bar-scale');
  elementsToParallaxBarScale.forEach(function (element) {
    parallaxBarScale.observe(element);
  });

  // Slide in fade in FORWARDS
  var slideInFadeIn = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('slide_in_fade_in');
      }
    });
  }, observerOptions);
  var elementsToSlideInFadeIn = document.querySelectorAll('.item-slide-in-fade-in');
  elementsToSlideInFadeIn.forEach(function (element) {
    slideInFadeIn.observe(element);
  });

  // Slide in fade in REVERSE
  var slideInFadeInRev = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('slide_in_fade_in_rev');
      }
    });
  }, observerOptions);
  var elementsToSlideInFadeInRev = document.querySelectorAll('.item-slide-in-fade-in-rev');
  elementsToSlideInFadeInRev.forEach(function (element) {
    slideInFadeInRev.observe(element);
  });
  var scaleUp = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('scale_up');
      }
    });
  }, observerOptions);
  var elementsToScaleUp = document.querySelectorAll('.item-scale-up');
  elementsToScaleUp.forEach(function (element) {
    scaleUp.observe(element);
  });

  // Select all grid items and apply staggered animations
  var gridItems = document.querySelectorAll('.item-animate');
  gridItems.forEach(function (item, index) {
    // Add staggered delay class based on DOM index (index + 1)
    item.classList.add("delay_".concat(index % 4 + 1)); // Cycles through delay_1 to delay_4
    fadeInAndUp.observe(item); // Observe each grid item
  });

  // Add tile animation observer
  var tileObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry, index) {
      if (entry.isIntersecting) {
        // Calculate delay class based on position in current batch
        var delayNum = index % 7 + 1; // Use modulo to cycle through 1-7
        entry.target.classList.add('tile-animate', "delay-".concat(delayNum));
        tileObserver.unobserve(entry.target); // Stop observing once animated
      }
    });
  }, observerOptions);

  // Observe all tiles
  var tiles = document.querySelectorAll('.tile:not(.tile--intro)'); // Exclude intro tile
  tiles.forEach(function (tile) {
    tileObserver.observe(tile);
  });
});

/*
The bottom margin is set to -100px, meaning the visibility trigger happens 100px before the element actually enters the viewport. You can adjust this value to control how early (negative values) or late (positive values) the animation is triggered.

If you want the animation to trigger after the element has fully entered the viewport, you could use something like '0px 0px 100px 0px'.

Threshold:
This ensures the is-visible class is added as soon as any part of the element enters the viewport.

threshold in IntersectionObserver
The threshold value can range between 0 and 1, where:

0 threshold: The observer will trigger as soon as any part of the element is visible in the viewport, even if it's just a single pixel.
1 threshold: The observer will trigger only when the entire element is fully within the viewport (100% visible).
Values in between (like 0.5): The observer will trigger when 50% of the element is visible in the viewport.


*/

/***/ },

/***/ "./assets/js/components/FeaturedImgLightbox.js"
/*!*****************************************************!*\
  !*** ./assets/js/components/FeaturedImgLightbox.js ***!
  \*****************************************************/
() {

function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
// Lightbox for all post images
// add flick to all post images
document.addEventListener("DOMContentLoaded", function () {
  // Find all images inside elements with the ".article" class
  var images = document.querySelectorAll(".article__content img");

  // Add the "flick" class to each found image
  images.forEach(function (image) {
    image.classList.add("flick");

    // Attach a click event handler to each image with the "flick" class
    image.addEventListener("click", openLightbox);
  });
});

// Create a lightbox container
var lightbox = document.createElement("div");
lightbox.className = "lightbox";
lightbox.id = "image-lightbox";

// Create a close button
var closeButton = document.createElement("span");
closeButton.className = "close-button";
closeButton.id = "close-lightbox";
closeButton.innerHTML = "&times;";

// Create an image element
var lightboxImage = document.createElement("img");
lightboxImage.alt = "Lightbox Image";
lightboxImage.id = "lightbox-image";

// Add the close button and image to the lightbox
lightbox.appendChild(closeButton);
lightbox.appendChild(lightboxImage);

// Add the lightbox to the document body
document.body.appendChild(lightbox);

// Function to open the lightbox
function openLightbox(event) {
  // Prevent the default click behavior (e.g., following links)
  event.preventDefault();
  var largestSrc = this.getAttribute("src");
  var srcset = this.getAttribute("srcset");
  if (srcset) {
    // Parse srcset and find the largest width
    var maxWidth = 0;
    srcset.split(',').forEach(function (entry) {
      var _entry$trim$split = entry.trim().split(' '),
        _entry$trim$split2 = _slicedToArray(_entry$trim$split, 2),
        url = _entry$trim$split2[0],
        width = _entry$trim$split2[1];
      if (width && width.endsWith('w')) {
        var w = parseInt(width, 10);
        if (w > maxWidth) {
          maxWidth = w;
          largestSrc = url;
        }
      }
    });
  }

  // Set the image source for the lightbox
  lightboxImage.src = largestSrc;

  // Add the "lightbox-open" class to the lightbox
  lightbox.classList.add("lightbox-open");

  // Check if there is a figcaption element in the lightbox
  var existingFigcaption = lightbox.querySelector("figcaption");

  // Get the figcaption of the clicked image
  var clickedFigcaption = this.nextElementSibling;

  // If an existing figcaption is found, replace it with the clickedFigcaption
  if (existingFigcaption) {
    existingFigcaption.parentNode.removeChild(existingFigcaption);
  }

  // Clone and append the clickedFigcaption element to the lightbox
  if (clickedFigcaption && clickedFigcaption.tagName === "FIGCAPTION") {
    var clonedFigcaption = clickedFigcaption.cloneNode(true);
    clonedFigcaption.setAttribute("class", "lightbox-caption");
    lightbox.appendChild(clonedFigcaption);
  }

  // Add a click event listener to the lightbox background to close it
  lightbox.addEventListener("click", closeLightbox);
}

// Function to close the lightbox
function closeLightbox() {
  // Remove the "lightbox-open" class from the lightbox
  lightbox.classList.remove("lightbox-open");

  // Remove the click event listener to avoid multiple bindings
  lightbox.removeEventListener("click", closeLightbox);
}

// Function to handle the Escape key press
function handleEscapeKey(event) {
  if (event.key === "Escape") {
    closeLightbox();
  }
}

// Attach click event handler to the close button
closeButton.addEventListener("click", closeLightbox);

// Attach the keydown event listener to the document
document.addEventListener("keydown", handleEscapeKey);

/***/ },

/***/ "./assets/js/components/FootnoteAccessibility.js"
/*!*******************************************************!*\
  !*** ./assets/js/components/FootnoteAccessibility.js ***!
  \*******************************************************/
(module) {

/**
 * Enhance footnote links with proper accessibility attributes
 * 
 * This component adds accessibility improvements to footnotes generated by
 * the Footnotes Made Easy plugin (https://divibanks.io/wordpress-plugins/footnotes-made-easy/).
 * It adds appropriate aria-labels to footnote links that open in new tabs to meet WCAG requirements.
 */
var enhanceFootnoteAccessibility = function enhanceFootnoteAccessibility() {
  // Handle footnote reference links (the ones in the content that point to footnotes)
  document.querySelectorAll('.footnote').forEach(function (footnote) {
    var link = footnote.querySelector('a');
    if (link && link.getAttribute('target') === '_blank') {
      // Add aria-label to inform screen readers this opens in new tab
      var existingText = link.textContent || '';
      link.setAttribute('aria-label', "".concat(existingText, " (opens in new tab)"));
    }
  });

  // Handle footnote back links (the ones at bottom that point back to content)
  document.querySelectorAll('.footnote-back-link-wrapper a').forEach(function (backlink) {
    if (backlink.getAttribute('target') === '_blank') {
      backlink.setAttribute('aria-label', 'Return to content (opens in new tab)');
    }
  });
};

// Run enhancement when DOM is ready
document.addEventListener('DOMContentLoaded', enhanceFootnoteAccessibility);

// Export for use in app.js
module.exports = enhanceFootnoteAccessibility;

/***/ },

/***/ "./assets/js/components/NavBar.js"
/*!****************************************!*\
  !*** ./assets/js/components/NavBar.js ***!
  \****************************************/
() {

/**
 * Handles the main navigation functionality including:
 * - Mobile menu toggle
 * - Dropdown menus
 * - Click outside to close
 */

var navbarToggler = document.querySelector(".navbar-toggler");
var navbarDropdown = document.querySelector("#navbarNavDropdown");

// Only run when nav elements exist (skip in wp-admin etc.)
if (navbarToggler && navbarDropdown) {
  /**
   * Helper function to add event listeners to multiple elements
   * @param {string} className - CSS class to target
   * @param {string} event - Event type to listen for
   * @param {Function} fn - Callback function
   */
  var getTogglerId = function getTogglerId(className, event, fn) {
    var list = document.querySelectorAll(className);
    for (var i = 0, len = list.length; i < len; i++) {
      list[i].addEventListener(event, fn, false);
    }
  };
  /**
   * Closes all open dropdown menus
   */
  var closeMenus = function closeMenus() {
    for (var j = 0; j < dropdownMenus.length; j++) {
      dropdownMenus[j].classList.remove("show");
    }
    for (var k = 0; k < dropdownTogglers.length; k++) {
      dropdownTogglers[k].classList.remove("show");
      dropdownTogglers[k].setAttribute("aria-expanded", "false");
    }
  };
  /**
   * Toggles dropdown menu visibility
   * @param {Event} e - Click event
   */
  var toggleDropdown = function toggleDropdown(e) {
    var isOpen = this.classList.contains("show");
    if (!isOpen) {
      closeMenus();
      document.querySelector("[aria-labelledby=".concat(this.id, "]")).classList.add("show");
      this.classList.add("show");
      this.setAttribute("aria-expanded", "true");
    } else if (isOpen) {
      closeMenus();
    }
    e.preventDefault();
  };
  /**
   * Closes the mobile menu and resets its state
   */
  var closeMobileMenu = function closeMobileMenu() {
    if (!isMobileMenu()) return;
    setMobileMenuState(false);
  };
  var isMobileMenu = function isMobileMenu() {
    return window.matchMedia("(max-width: 1199px)").matches;
  };
  var setMobileMenuState = function setMobileMenuState(isOpen) {
    navbarDropdown.classList.toggle("show", isOpen);
    navbarToggler.classList.toggle("is-open", isOpen);
    navbarToggler.setAttribute("aria-expanded", isOpen ? "true" : "false");
    navbarDropdown.setAttribute("aria-hidden", isOpen ? "false" : "true");
    if (isOpen) {
      navbarDropdown.removeAttribute("inert");
    } else {
      navbarDropdown.setAttribute("inert", "");
    }
  };
  var syncMenuState = function syncMenuState() {
    if (!isMobileMenu()) {
      navbarDropdown.removeAttribute("aria-hidden");
      navbarDropdown.removeAttribute("inert");
      navbarToggler.setAttribute("aria-expanded", "false");
      return;
    }
    setMobileMenuState(navbarDropdown.classList.contains("show"));
  };
  syncMenuState();
  window.addEventListener("resize", syncMenuState);

  // Mobile menu toggle
  navbarToggler.addEventListener("click", function () {
    if (!isMobileMenu()) return;
    var isOpen = navbarDropdown.classList.contains("show");
    setMobileMenuState(!isOpen);
  });
  var dropdownMenus = document.querySelectorAll(".dropdown-menu");
  var dropdownTogglers = document.querySelectorAll(".dropdown-toggle");
  getTogglerId(".dropdown-toggle", "click", toggleDropdown);
  var navbar = document.querySelector(".navbar");
  navbar.addEventListener("focusout", function () {
    window.onclick = function (event) {
      if (document.querySelector(".navbar").contains(event.target)) {
        return;
      } else {
        closeMenus();
      }
    };
  });

  // Close mobile menu when clicking outside
  document.addEventListener("click", function (event) {
    if (!navbar.contains(event.target) && !navbarDropdown.contains(event.target)) {
      closeMobileMenu();
    }
  });
}

/***/ },

/***/ "./assets/js/components/PastInternsDropdown.js"
/*!*****************************************************!*\
  !*** ./assets/js/components/PastInternsDropdown.js ***!
  \*****************************************************/
() {

var teamFilters = document.querySelector(".filter--team-menu");

// Show or hide the past-interns list for a given slug (e.g. "alumni").
function toggleSemester(arg) {
  var class_name_1 = "past-interns-title__" + arg;
  var class_name_2 = "past-interns-list__" + arg;
  var title = document.getElementsByClassName(class_name_1);
  var content = document.getElementsByClassName(class_name_2);
  if (!title[0] || !content[0]) {
    return;
  }
  var x = title[0].getAttribute("aria-expanded");
  var y = content[0].getAttribute("aria-hidden");
  if (x == "true") {
    x = "false";
    y = "true";
    content[0].style.visibility = "hidden";
    content[0].style.marginTop = "0px";
    content[0].style.marginBottom = "0px";
    content[0].style.maxHeight = 0;
    content[0].style.overflow = "hidden";
  } else {
    x = "true";
    y = "false";
    content[0].style.visibility = "visible";
    content[0].style.marginTop = "20px";
    content[0].style.marginBottom = "20px";
    content[0].style.maxHeight = 100 + "%";
    content[0].style.overflow = "auto";
  }
  title[0].setAttribute("aria-expanded", x);
  content[0].setAttribute("aria-hidden", y);
}

// Flip the arrow on a past-interns title for the given slug.
function changeArrowDirection(arg) {
  var class_name = "past-interns-title__" + arg;
  var title = document.getElementsByClassName(class_name);
  if (!title[0]) {
    return;
  }
  var x = title[0].getAttribute("aria-expanded");
  if (x == "true") {
    title[0].setAttribute("data-toggle-arrow", "\u25BC");
  } else {
    title[0].setAttribute("data-toggle-arrow", "\u25BA");
  }
}

// Bind every past-interns title on the page; slug comes from past-interns-title__{slug}.
document.querySelectorAll(".past-interns-title").forEach(function (titleElement) {
  var slugClass = Array.from(titleElement.classList).find(function (className) {
    return className.indexOf("past-interns-title__") === 0;
  });
  if (!slugClass) {
    return;
  }
  var semester = slugClass.replace("past-interns-title__", "");
  titleElement.addEventListener("click", function () {
    toggleSemester(semester);
    changeArrowDirection(semester);
  }, false);
  titleElement.addEventListener("keydown", function (e) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleSemester(semester);
      changeArrowDirection(semester);
    }
  }, false);
});

// Modal pause video
jQuery(function () {
  jQuery("a[data-modal]").on("click", function () {
    jQuery(jQuery(this).data("modal")).modal();
    jQuery(".current, .close-modal").on("click", function (event) {
      jQuery("video").each(function (index) {
        jQuery(this).get(0).pause();
      });
    });
    jQuery(document).on("keyup", function (event) {
      if (event.key == "Escape") {
        jQuery("video").each(function (index) {
          jQuery(this).get(0).pause();
        });
      }
    });
    return false;
  });
});
if (teamFilters) {
  var boardItem = document.querySelector(".filter__item--board");
  var teamCategories = document.querySelector(".filters--team-menu");
  teamCategories.removeChild(boardItem);
  teamCategories.appendChild(boardItem);
}

/***/ },

/***/ "./assets/js/components/Sidebar.js"
/*!*****************************************!*\
  !*** ./assets/js/components/Sidebar.js ***!
  \*****************************************/
() {

/**
 * Handles the mobile sidebar functionality including:
 * - Toggle sidebar visibility
 * - Overlay management
 * - Click outside to close
 */
document.addEventListener('DOMContentLoaded', function () {
  var filterToggle = document.querySelector('.filter__toggle');
  var sidebar = document.querySelector('.archive__sidebar');
  var closeBtn = document.querySelector('.filter__close');
  var overlay = document.querySelector('.sidebar-overlay');
  if (filterToggle && sidebar) {
    var isMobileSidebar = function isMobileSidebar() {
      return window.matchMedia('(max-width: 799px)').matches;
    };
    var setSidebarState = function setSidebarState(isOpen) {
      sidebar.classList.toggle('is-open', isOpen);
      sidebar.setAttribute('aria-hidden', isOpen ? 'false' : 'true');
      if (isOpen) {
        sidebar.removeAttribute('inert');
      } else {
        sidebar.setAttribute('inert', '');
      }
      filterToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      if (overlay) overlay.classList.toggle('is-visible', isOpen);
    };
    var syncSidebarState = function syncSidebarState() {
      if (!isMobileSidebar()) {
        sidebar.removeAttribute('aria-hidden');
        sidebar.removeAttribute('inert');
        sidebar.classList.remove('is-open');
        filterToggle.setAttribute('aria-expanded', 'false');
        if (overlay) overlay.classList.remove('is-visible');
        return;
      }
      setSidebarState(sidebar.classList.contains('is-open'));
    };
    syncSidebarState();
    window.addEventListener('resize', syncSidebarState);
    filterToggle.style.display = 'flex';
    filterToggle.addEventListener('click', function () {
      if (!isMobileSidebar()) return;
      var isOpen = sidebar.classList.contains('is-open');
      setSidebarState(!isOpen);
    });
  }
  if (closeBtn && sidebar && filterToggle) {
    closeBtn.style.display = 'block';
    closeBtn.addEventListener('click', function () {
      sidebar.classList.remove('is-open');
      sidebar.setAttribute('aria-hidden', 'true');
      sidebar.setAttribute('inert', '');
      filterToggle.setAttribute('aria-expanded', 'false');
      if (overlay) overlay.classList.remove('is-visible');
    });
  }

  // Close sidebar when clicking outside
  document.addEventListener('click', function (e) {
    if (sidebar && sidebar.classList.contains('is-open') && !sidebar.contains(e.target) && !filterToggle.contains(e.target)) {
      sidebar.classList.remove('is-open');
      sidebar.setAttribute('aria-hidden', 'true');
      sidebar.setAttribute('inert', '');
      if (filterToggle) filterToggle.setAttribute('aria-expanded', 'false');
      if (overlay) overlay.classList.remove('is-visible');
    }
  });
});

/***/ },

/***/ "./assets/js/components/Utilities.js"
/*!*******************************************!*\
  !*** ./assets/js/components/Utilities.js ***!
  \*******************************************/
() {

// Adds functionality to automatically copy embed code to keyboard on button click
if (document.getElementById("copy-embed-code")) {
  document.getElementById("copy-embed-code").onclick = function (e) {
    // Get reference to the button we just clicked and then give it the 'active' class to show the 'COPIED!' text
    var button = e.target;
    button.classList.add("active");
    // After 1 second, we take away the active class to hide the text
    setTimeout(function () {
      button.classList.remove("active");
    }, 1000);
    // Call the function that actually copies the text to the keyboard
    copyEmbedCode();
  };
}
function copyEmbedCode() {
  // Get a reference to the textarea element that has the embed code in it
  var codeText = document.getElementById("embed-code");
  // Manually select the code and copy it to keyboard
  codeText.select();
  document.execCommand("copy");
  // Clear our selection after we copy it
  window.getSelection().removeAllRanges();
}

/*
	Code for making the timeline events appear/disappear on scroll on the quiz creator landing page
	Currrently commented out because it's pretty inefficient and don't want to include it in this release.
	If I find a better way to implement it

	window.onscroll = function() {updateScroll()};

	function updateScroll() {
		var startAnchor = (document.getElementById("startAnchor").getBoundingClientRect().top + windowHeight); // Height in px of start of scroll
		var windowHeight = window.scrollY;
		var curHeight = $(document).scrollTop() + (windowHeight / 2);
		var scrolled = 0;

		// Set vars to 1 if we've scrolled past, 0 otherwise
		var stepOneAnchor = curHeight > (document.getElementById("stepOneAnchor").getBoundingClientRect().top + windowHeight) ? 1 : 0;
		var stepTwoAnchor = curHeight > (document.getElementById("stepTwoAnchor").getBoundingClientRect().top + windowHeight) ? 1 : 0;
		var stepThreeAnchor = curHeight > (document.getElementById("stepThreeAnchor").getBoundingClientRect().top + windowHeight) ? 1 : 0;

		// Update the opactity of the images
		$("#stepOneAnchor").css("opacity", stepOneAnchor);
		$("#stepTwoAnchor").css("opacity", stepTwoAnchor);
		$("#stepThreeAnchor").css("opacity", stepThreeAnchor);

		if (curHeight > startAnchor){ // Only change the height if we've scrolled past anchr
			scrolled = curHeight - startAnchor;
		}

		document.getElementById("myBar").style.height = scrolled + "px"; // Change the height of progress bar
	}
*/

// This loop dynamically sets the background color of the dropdowns, since it varies page by page
// let dropdowns = document.querySelectorAll(".menu__sublist");
// let backgroundColor = getComputedStyle(document.querySelector(".header")).backgroundColor;
// for(let i = 0; i < dropdowns.length; i++){
// 	dropdowns[i].style.backgroundColor = backgroundColor;
// }

// TEMPORARY CLOSE FOR BANNER
// let announcementBannerClosed = sessionStorage.getItem('announcementBannerClosed');
// if(announcementBannerClosed !== 'true') {
// 		$('.main-body-wrapper').prepend('<div class="announcement-banner"><div class="container"><p style="margin-bottom: 0;">The Engaging Quiz tool will be down temporarily for maintenance from 2-4 pm CST. During this time embedded quizzes may not log user interaction.</p><button class="announcement__close"><span class="screen-reader-text">Close Banner</span></button></div></div>');
// }
//
// $(document).on('click', '.announcement__close', function() {
// 		// set session storage that they've closed it
// 		sessionStorage.setItem('announcementBannerClosed', 'true');
// 		$('.announcement-banner').remove();
// });

/***/ },

/***/ "./node_modules/es6-promise/dist/es6-promise.js"
/*!******************************************************!*\
  !*** ./node_modules/es6-promise/dist/es6-promise.js ***!
  \******************************************************/
(module, __unused_webpack_exports, __webpack_require__) {

/* provided dependency */ var process = __webpack_require__(/*! process/browser.js */ "./node_modules/process/browser.js");
/*!
 * @overview es6-promise - a tiny implementation of Promises/A+.
 * @copyright Copyright (c) 2014 Yehuda Katz, Tom Dale, Stefan Penner and contributors (Conversion to ES6 API by Jake Archibald)
 * @license   Licensed under MIT license
 *            See https://raw.githubusercontent.com/stefanpenner/es6-promise/master/LICENSE
 * @version   v4.2.8+1e68dce6
 */

(function (global, factory) {
	 true ? module.exports = factory() :
	0;
}(this, (function () { 'use strict';

function objectOrFunction(x) {
  var type = typeof x;
  return x !== null && (type === 'object' || type === 'function');
}

function isFunction(x) {
  return typeof x === 'function';
}



var _isArray = void 0;
if (Array.isArray) {
  _isArray = Array.isArray;
} else {
  _isArray = function (x) {
    return Object.prototype.toString.call(x) === '[object Array]';
  };
}

var isArray = _isArray;

var len = 0;
var vertxNext = void 0;
var customSchedulerFn = void 0;

var asap = function asap(callback, arg) {
  queue[len] = callback;
  queue[len + 1] = arg;
  len += 2;
  if (len === 2) {
    // If len is 2, that means that we need to schedule an async flush.
    // If additional callbacks are queued before the queue is flushed, they
    // will be processed by this flush that we are scheduling.
    if (customSchedulerFn) {
      customSchedulerFn(flush);
    } else {
      scheduleFlush();
    }
  }
};

function setScheduler(scheduleFn) {
  customSchedulerFn = scheduleFn;
}

function setAsap(asapFn) {
  asap = asapFn;
}

var browserWindow = typeof window !== 'undefined' ? window : undefined;
var browserGlobal = browserWindow || {};
var BrowserMutationObserver = browserGlobal.MutationObserver || browserGlobal.WebKitMutationObserver;
var isNode = typeof self === 'undefined' && typeof process !== 'undefined' && {}.toString.call(process) === '[object process]';

// test for web worker but not in IE10
var isWorker = typeof Uint8ClampedArray !== 'undefined' && typeof importScripts !== 'undefined' && typeof MessageChannel !== 'undefined';

// node
function useNextTick() {
  // node version 0.10.x displays a deprecation warning when nextTick is used recursively
  // see https://github.com/cujojs/when/issues/410 for details
  return function () {
    return process.nextTick(flush);
  };
}

// vertx
function useVertxTimer() {
  if (typeof vertxNext !== 'undefined') {
    return function () {
      vertxNext(flush);
    };
  }

  return useSetTimeout();
}

function useMutationObserver() {
  var iterations = 0;
  var observer = new BrowserMutationObserver(flush);
  var node = document.createTextNode('');
  observer.observe(node, { characterData: true });

  return function () {
    node.data = iterations = ++iterations % 2;
  };
}

// web worker
function useMessageChannel() {
  var channel = new MessageChannel();
  channel.port1.onmessage = flush;
  return function () {
    return channel.port2.postMessage(0);
  };
}

function useSetTimeout() {
  // Store setTimeout reference so es6-promise will be unaffected by
  // other code modifying setTimeout (like sinon.useFakeTimers())
  var globalSetTimeout = setTimeout;
  return function () {
    return globalSetTimeout(flush, 1);
  };
}

var queue = new Array(1000);
function flush() {
  for (var i = 0; i < len; i += 2) {
    var callback = queue[i];
    var arg = queue[i + 1];

    callback(arg);

    queue[i] = undefined;
    queue[i + 1] = undefined;
  }

  len = 0;
}

function attemptVertx() {
  try {
    var vertx = Function('return this')().require('vertx');
    vertxNext = vertx.runOnLoop || vertx.runOnContext;
    return useVertxTimer();
  } catch (e) {
    return useSetTimeout();
  }
}

var scheduleFlush = void 0;
// Decide what async method to use to triggering processing of queued callbacks:
if (isNode) {
  scheduleFlush = useNextTick();
} else if (BrowserMutationObserver) {
  scheduleFlush = useMutationObserver();
} else if (isWorker) {
  scheduleFlush = useMessageChannel();
} else if (browserWindow === undefined && "function" === 'function') {
  scheduleFlush = attemptVertx();
} else {
  scheduleFlush = useSetTimeout();
}

function then(onFulfillment, onRejection) {
  var parent = this;

  var child = new this.constructor(noop);

  if (child[PROMISE_ID] === undefined) {
    makePromise(child);
  }

  var _state = parent._state;


  if (_state) {
    var callback = arguments[_state - 1];
    asap(function () {
      return invokeCallback(_state, child, callback, parent._result);
    });
  } else {
    subscribe(parent, child, onFulfillment, onRejection);
  }

  return child;
}

/**
  `Promise.resolve` returns a promise that will become resolved with the
  passed `value`. It is shorthand for the following:

  ```javascript
  let promise = new Promise(function(resolve, reject){
    resolve(1);
  });

  promise.then(function(value){
    // value === 1
  });
  ```

  Instead of writing the above, your code now simply becomes the following:

  ```javascript
  let promise = Promise.resolve(1);

  promise.then(function(value){
    // value === 1
  });
  ```

  @method resolve
  @static
  @param {Any} value value that the returned promise will be resolved with
  Useful for tooling.
  @return {Promise} a promise that will become fulfilled with the given
  `value`
*/
function resolve$1(object) {
  /*jshint validthis:true */
  var Constructor = this;

  if (object && typeof object === 'object' && object.constructor === Constructor) {
    return object;
  }

  var promise = new Constructor(noop);
  resolve(promise, object);
  return promise;
}

var PROMISE_ID = Math.random().toString(36).substring(2);

function noop() {}

var PENDING = void 0;
var FULFILLED = 1;
var REJECTED = 2;

function selfFulfillment() {
  return new TypeError("You cannot resolve a promise with itself");
}

function cannotReturnOwn() {
  return new TypeError('A promises callback cannot return that same promise.');
}

function tryThen(then$$1, value, fulfillmentHandler, rejectionHandler) {
  try {
    then$$1.call(value, fulfillmentHandler, rejectionHandler);
  } catch (e) {
    return e;
  }
}

function handleForeignThenable(promise, thenable, then$$1) {
  asap(function (promise) {
    var sealed = false;
    var error = tryThen(then$$1, thenable, function (value) {
      if (sealed) {
        return;
      }
      sealed = true;
      if (thenable !== value) {
        resolve(promise, value);
      } else {
        fulfill(promise, value);
      }
    }, function (reason) {
      if (sealed) {
        return;
      }
      sealed = true;

      reject(promise, reason);
    }, 'Settle: ' + (promise._label || ' unknown promise'));

    if (!sealed && error) {
      sealed = true;
      reject(promise, error);
    }
  }, promise);
}

function handleOwnThenable(promise, thenable) {
  if (thenable._state === FULFILLED) {
    fulfill(promise, thenable._result);
  } else if (thenable._state === REJECTED) {
    reject(promise, thenable._result);
  } else {
    subscribe(thenable, undefined, function (value) {
      return resolve(promise, value);
    }, function (reason) {
      return reject(promise, reason);
    });
  }
}

function handleMaybeThenable(promise, maybeThenable, then$$1) {
  if (maybeThenable.constructor === promise.constructor && then$$1 === then && maybeThenable.constructor.resolve === resolve$1) {
    handleOwnThenable(promise, maybeThenable);
  } else {
    if (then$$1 === undefined) {
      fulfill(promise, maybeThenable);
    } else if (isFunction(then$$1)) {
      handleForeignThenable(promise, maybeThenable, then$$1);
    } else {
      fulfill(promise, maybeThenable);
    }
  }
}

function resolve(promise, value) {
  if (promise === value) {
    reject(promise, selfFulfillment());
  } else if (objectOrFunction(value)) {
    var then$$1 = void 0;
    try {
      then$$1 = value.then;
    } catch (error) {
      reject(promise, error);
      return;
    }
    handleMaybeThenable(promise, value, then$$1);
  } else {
    fulfill(promise, value);
  }
}

function publishRejection(promise) {
  if (promise._onerror) {
    promise._onerror(promise._result);
  }

  publish(promise);
}

function fulfill(promise, value) {
  if (promise._state !== PENDING) {
    return;
  }

  promise._result = value;
  promise._state = FULFILLED;

  if (promise._subscribers.length !== 0) {
    asap(publish, promise);
  }
}

function reject(promise, reason) {
  if (promise._state !== PENDING) {
    return;
  }
  promise._state = REJECTED;
  promise._result = reason;

  asap(publishRejection, promise);
}

function subscribe(parent, child, onFulfillment, onRejection) {
  var _subscribers = parent._subscribers;
  var length = _subscribers.length;


  parent._onerror = null;

  _subscribers[length] = child;
  _subscribers[length + FULFILLED] = onFulfillment;
  _subscribers[length + REJECTED] = onRejection;

  if (length === 0 && parent._state) {
    asap(publish, parent);
  }
}

function publish(promise) {
  var subscribers = promise._subscribers;
  var settled = promise._state;

  if (subscribers.length === 0) {
    return;
  }

  var child = void 0,
      callback = void 0,
      detail = promise._result;

  for (var i = 0; i < subscribers.length; i += 3) {
    child = subscribers[i];
    callback = subscribers[i + settled];

    if (child) {
      invokeCallback(settled, child, callback, detail);
    } else {
      callback(detail);
    }
  }

  promise._subscribers.length = 0;
}

function invokeCallback(settled, promise, callback, detail) {
  var hasCallback = isFunction(callback),
      value = void 0,
      error = void 0,
      succeeded = true;

  if (hasCallback) {
    try {
      value = callback(detail);
    } catch (e) {
      succeeded = false;
      error = e;
    }

    if (promise === value) {
      reject(promise, cannotReturnOwn());
      return;
    }
  } else {
    value = detail;
  }

  if (promise._state !== PENDING) {
    // noop
  } else if (hasCallback && succeeded) {
    resolve(promise, value);
  } else if (succeeded === false) {
    reject(promise, error);
  } else if (settled === FULFILLED) {
    fulfill(promise, value);
  } else if (settled === REJECTED) {
    reject(promise, value);
  }
}

function initializePromise(promise, resolver) {
  try {
    resolver(function resolvePromise(value) {
      resolve(promise, value);
    }, function rejectPromise(reason) {
      reject(promise, reason);
    });
  } catch (e) {
    reject(promise, e);
  }
}

var id = 0;
function nextId() {
  return id++;
}

function makePromise(promise) {
  promise[PROMISE_ID] = id++;
  promise._state = undefined;
  promise._result = undefined;
  promise._subscribers = [];
}

function validationError() {
  return new Error('Array Methods must be provided an Array');
}

var Enumerator = function () {
  function Enumerator(Constructor, input) {
    this._instanceConstructor = Constructor;
    this.promise = new Constructor(noop);

    if (!this.promise[PROMISE_ID]) {
      makePromise(this.promise);
    }

    if (isArray(input)) {
      this.length = input.length;
      this._remaining = input.length;

      this._result = new Array(this.length);

      if (this.length === 0) {
        fulfill(this.promise, this._result);
      } else {
        this.length = this.length || 0;
        this._enumerate(input);
        if (this._remaining === 0) {
          fulfill(this.promise, this._result);
        }
      }
    } else {
      reject(this.promise, validationError());
    }
  }

  Enumerator.prototype._enumerate = function _enumerate(input) {
    for (var i = 0; this._state === PENDING && i < input.length; i++) {
      this._eachEntry(input[i], i);
    }
  };

  Enumerator.prototype._eachEntry = function _eachEntry(entry, i) {
    var c = this._instanceConstructor;
    var resolve$$1 = c.resolve;


    if (resolve$$1 === resolve$1) {
      var _then = void 0;
      var error = void 0;
      var didError = false;
      try {
        _then = entry.then;
      } catch (e) {
        didError = true;
        error = e;
      }

      if (_then === then && entry._state !== PENDING) {
        this._settledAt(entry._state, i, entry._result);
      } else if (typeof _then !== 'function') {
        this._remaining--;
        this._result[i] = entry;
      } else if (c === Promise$1) {
        var promise = new c(noop);
        if (didError) {
          reject(promise, error);
        } else {
          handleMaybeThenable(promise, entry, _then);
        }
        this._willSettleAt(promise, i);
      } else {
        this._willSettleAt(new c(function (resolve$$1) {
          return resolve$$1(entry);
        }), i);
      }
    } else {
      this._willSettleAt(resolve$$1(entry), i);
    }
  };

  Enumerator.prototype._settledAt = function _settledAt(state, i, value) {
    var promise = this.promise;


    if (promise._state === PENDING) {
      this._remaining--;

      if (state === REJECTED) {
        reject(promise, value);
      } else {
        this._result[i] = value;
      }
    }

    if (this._remaining === 0) {
      fulfill(promise, this._result);
    }
  };

  Enumerator.prototype._willSettleAt = function _willSettleAt(promise, i) {
    var enumerator = this;

    subscribe(promise, undefined, function (value) {
      return enumerator._settledAt(FULFILLED, i, value);
    }, function (reason) {
      return enumerator._settledAt(REJECTED, i, reason);
    });
  };

  return Enumerator;
}();

/**
  `Promise.all` accepts an array of promises, and returns a new promise which
  is fulfilled with an array of fulfillment values for the passed promises, or
  rejected with the reason of the first passed promise to be rejected. It casts all
  elements of the passed iterable to promises as it runs this algorithm.

  Example:

  ```javascript
  let promise1 = resolve(1);
  let promise2 = resolve(2);
  let promise3 = resolve(3);
  let promises = [ promise1, promise2, promise3 ];

  Promise.all(promises).then(function(array){
    // The array here would be [ 1, 2, 3 ];
  });
  ```

  If any of the `promises` given to `all` are rejected, the first promise
  that is rejected will be given as an argument to the returned promises's
  rejection handler. For example:

  Example:

  ```javascript
  let promise1 = resolve(1);
  let promise2 = reject(new Error("2"));
  let promise3 = reject(new Error("3"));
  let promises = [ promise1, promise2, promise3 ];

  Promise.all(promises).then(function(array){
    // Code here never runs because there are rejected promises!
  }, function(error) {
    // error.message === "2"
  });
  ```

  @method all
  @static
  @param {Array} entries array of promises
  @param {String} label optional string for labeling the promise.
  Useful for tooling.
  @return {Promise} promise that is fulfilled when all `promises` have been
  fulfilled, or rejected if any of them become rejected.
  @static
*/
function all(entries) {
  return new Enumerator(this, entries).promise;
}

/**
  `Promise.race` returns a new promise which is settled in the same way as the
  first passed promise to settle.

  Example:

  ```javascript
  let promise1 = new Promise(function(resolve, reject){
    setTimeout(function(){
      resolve('promise 1');
    }, 200);
  });

  let promise2 = new Promise(function(resolve, reject){
    setTimeout(function(){
      resolve('promise 2');
    }, 100);
  });

  Promise.race([promise1, promise2]).then(function(result){
    // result === 'promise 2' because it was resolved before promise1
    // was resolved.
  });
  ```

  `Promise.race` is deterministic in that only the state of the first
  settled promise matters. For example, even if other promises given to the
  `promises` array argument are resolved, but the first settled promise has
  become rejected before the other promises became fulfilled, the returned
  promise will become rejected:

  ```javascript
  let promise1 = new Promise(function(resolve, reject){
    setTimeout(function(){
      resolve('promise 1');
    }, 200);
  });

  let promise2 = new Promise(function(resolve, reject){
    setTimeout(function(){
      reject(new Error('promise 2'));
    }, 100);
  });

  Promise.race([promise1, promise2]).then(function(result){
    // Code here never runs
  }, function(reason){
    // reason.message === 'promise 2' because promise 2 became rejected before
    // promise 1 became fulfilled
  });
  ```

  An example real-world use case is implementing timeouts:

  ```javascript
  Promise.race([ajax('foo.json'), timeout(5000)])
  ```

  @method race
  @static
  @param {Array} promises array of promises to observe
  Useful for tooling.
  @return {Promise} a promise which settles in the same way as the first passed
  promise to settle.
*/
function race(entries) {
  /*jshint validthis:true */
  var Constructor = this;

  if (!isArray(entries)) {
    return new Constructor(function (_, reject) {
      return reject(new TypeError('You must pass an array to race.'));
    });
  } else {
    return new Constructor(function (resolve, reject) {
      var length = entries.length;
      for (var i = 0; i < length; i++) {
        Constructor.resolve(entries[i]).then(resolve, reject);
      }
    });
  }
}

/**
  `Promise.reject` returns a promise rejected with the passed `reason`.
  It is shorthand for the following:

  ```javascript
  let promise = new Promise(function(resolve, reject){
    reject(new Error('WHOOPS'));
  });

  promise.then(function(value){
    // Code here doesn't run because the promise is rejected!
  }, function(reason){
    // reason.message === 'WHOOPS'
  });
  ```

  Instead of writing the above, your code now simply becomes the following:

  ```javascript
  let promise = Promise.reject(new Error('WHOOPS'));

  promise.then(function(value){
    // Code here doesn't run because the promise is rejected!
  }, function(reason){
    // reason.message === 'WHOOPS'
  });
  ```

  @method reject
  @static
  @param {Any} reason value that the returned promise will be rejected with.
  Useful for tooling.
  @return {Promise} a promise rejected with the given `reason`.
*/
function reject$1(reason) {
  /*jshint validthis:true */
  var Constructor = this;
  var promise = new Constructor(noop);
  reject(promise, reason);
  return promise;
}

function needsResolver() {
  throw new TypeError('You must pass a resolver function as the first argument to the promise constructor');
}

function needsNew() {
  throw new TypeError("Failed to construct 'Promise': Please use the 'new' operator, this object constructor cannot be called as a function.");
}

/**
  Promise objects represent the eventual result of an asynchronous operation. The
  primary way of interacting with a promise is through its `then` method, which
  registers callbacks to receive either a promise's eventual value or the reason
  why the promise cannot be fulfilled.

  Terminology
  -----------

  - `promise` is an object or function with a `then` method whose behavior conforms to this specification.
  - `thenable` is an object or function that defines a `then` method.
  - `value` is any legal JavaScript value (including undefined, a thenable, or a promise).
  - `exception` is a value that is thrown using the throw statement.
  - `reason` is a value that indicates why a promise was rejected.
  - `settled` the final resting state of a promise, fulfilled or rejected.

  A promise can be in one of three states: pending, fulfilled, or rejected.

  Promises that are fulfilled have a fulfillment value and are in the fulfilled
  state.  Promises that are rejected have a rejection reason and are in the
  rejected state.  A fulfillment value is never a thenable.

  Promises can also be said to *resolve* a value.  If this value is also a
  promise, then the original promise's settled state will match the value's
  settled state.  So a promise that *resolves* a promise that rejects will
  itself reject, and a promise that *resolves* a promise that fulfills will
  itself fulfill.


  Basic Usage:
  ------------

  ```js
  let promise = new Promise(function(resolve, reject) {
    // on success
    resolve(value);

    // on failure
    reject(reason);
  });

  promise.then(function(value) {
    // on fulfillment
  }, function(reason) {
    // on rejection
  });
  ```

  Advanced Usage:
  ---------------

  Promises shine when abstracting away asynchronous interactions such as
  `XMLHttpRequest`s.

  ```js
  function getJSON(url) {
    return new Promise(function(resolve, reject){
      let xhr = new XMLHttpRequest();

      xhr.open('GET', url);
      xhr.onreadystatechange = handler;
      xhr.responseType = 'json';
      xhr.setRequestHeader('Accept', 'application/json');
      xhr.send();

      function handler() {
        if (this.readyState === this.DONE) {
          if (this.status === 200) {
            resolve(this.response);
          } else {
            reject(new Error('getJSON: `' + url + '` failed with status: [' + this.status + ']'));
          }
        }
      };
    });
  }

  getJSON('/posts.json').then(function(json) {
    // on fulfillment
  }, function(reason) {
    // on rejection
  });
  ```

  Unlike callbacks, promises are great composable primitives.

  ```js
  Promise.all([
    getJSON('/posts'),
    getJSON('/comments')
  ]).then(function(values){
    values[0] // => postsJSON
    values[1] // => commentsJSON

    return values;
  });
  ```

  @class Promise
  @param {Function} resolver
  Useful for tooling.
  @constructor
*/

var Promise$1 = function () {
  function Promise(resolver) {
    this[PROMISE_ID] = nextId();
    this._result = this._state = undefined;
    this._subscribers = [];

    if (noop !== resolver) {
      typeof resolver !== 'function' && needsResolver();
      this instanceof Promise ? initializePromise(this, resolver) : needsNew();
    }
  }

  /**
  The primary way of interacting with a promise is through its `then` method,
  which registers callbacks to receive either a promise's eventual value or the
  reason why the promise cannot be fulfilled.
   ```js
  findUser().then(function(user){
    // user is available
  }, function(reason){
    // user is unavailable, and you are given the reason why
  });
  ```
   Chaining
  --------
   The return value of `then` is itself a promise.  This second, 'downstream'
  promise is resolved with the return value of the first promise's fulfillment
  or rejection handler, or rejected if the handler throws an exception.
   ```js
  findUser().then(function (user) {
    return user.name;
  }, function (reason) {
    return 'default name';
  }).then(function (userName) {
    // If `findUser` fulfilled, `userName` will be the user's name, otherwise it
    // will be `'default name'`
  });
   findUser().then(function (user) {
    throw new Error('Found user, but still unhappy');
  }, function (reason) {
    throw new Error('`findUser` rejected and we're unhappy');
  }).then(function (value) {
    // never reached
  }, function (reason) {
    // if `findUser` fulfilled, `reason` will be 'Found user, but still unhappy'.
    // If `findUser` rejected, `reason` will be '`findUser` rejected and we're unhappy'.
  });
  ```
  If the downstream promise does not specify a rejection handler, rejection reasons will be propagated further downstream.
   ```js
  findUser().then(function (user) {
    throw new PedagogicalException('Upstream error');
  }).then(function (value) {
    // never reached
  }).then(function (value) {
    // never reached
  }, function (reason) {
    // The `PedgagocialException` is propagated all the way down to here
  });
  ```
   Assimilation
  ------------
   Sometimes the value you want to propagate to a downstream promise can only be
  retrieved asynchronously. This can be achieved by returning a promise in the
  fulfillment or rejection handler. The downstream promise will then be pending
  until the returned promise is settled. This is called *assimilation*.
   ```js
  findUser().then(function (user) {
    return findCommentsByAuthor(user);
  }).then(function (comments) {
    // The user's comments are now available
  });
  ```
   If the assimliated promise rejects, then the downstream promise will also reject.
   ```js
  findUser().then(function (user) {
    return findCommentsByAuthor(user);
  }).then(function (comments) {
    // If `findCommentsByAuthor` fulfills, we'll have the value here
  }, function (reason) {
    // If `findCommentsByAuthor` rejects, we'll have the reason here
  });
  ```
   Simple Example
  --------------
   Synchronous Example
   ```javascript
  let result;
   try {
    result = findResult();
    // success
  } catch(reason) {
    // failure
  }
  ```
   Errback Example
   ```js
  findResult(function(result, err){
    if (err) {
      // failure
    } else {
      // success
    }
  });
  ```
   Promise Example;
   ```javascript
  findResult().then(function(result){
    // success
  }, function(reason){
    // failure
  });
  ```
   Advanced Example
  --------------
   Synchronous Example
   ```javascript
  let author, books;
   try {
    author = findAuthor();
    books  = findBooksByAuthor(author);
    // success
  } catch(reason) {
    // failure
  }
  ```
   Errback Example
   ```js
   function foundBooks(books) {
   }
   function failure(reason) {
   }
   findAuthor(function(author, err){
    if (err) {
      failure(err);
      // failure
    } else {
      try {
        findBoooksByAuthor(author, function(books, err) {
          if (err) {
            failure(err);
          } else {
            try {
              foundBooks(books);
            } catch(reason) {
              failure(reason);
            }
          }
        });
      } catch(error) {
        failure(err);
      }
      // success
    }
  });
  ```
   Promise Example;
   ```javascript
  findAuthor().
    then(findBooksByAuthor).
    then(function(books){
      // found books
  }).catch(function(reason){
    // something went wrong
  });
  ```
   @method then
  @param {Function} onFulfilled
  @param {Function} onRejected
  Useful for tooling.
  @return {Promise}
  */

  /**
  `catch` is simply sugar for `then(undefined, onRejection)` which makes it the same
  as the catch block of a try/catch statement.
  ```js
  function findAuthor(){
  throw new Error('couldn't find that author');
  }
  // synchronous
  try {
  findAuthor();
  } catch(reason) {
  // something went wrong
  }
  // async with promises
  findAuthor().catch(function(reason){
  // something went wrong
  });
  ```
  @method catch
  @param {Function} onRejection
  Useful for tooling.
  @return {Promise}
  */


  Promise.prototype.catch = function _catch(onRejection) {
    return this.then(null, onRejection);
  };

  /**
    `finally` will be invoked regardless of the promise's fate just as native
    try/catch/finally behaves
  
    Synchronous example:
  
    ```js
    findAuthor() {
      if (Math.random() > 0.5) {
        throw new Error();
      }
      return new Author();
    }
  
    try {
      return findAuthor(); // succeed or fail
    } catch(error) {
      return findOtherAuther();
    } finally {
      // always runs
      // doesn't affect the return value
    }
    ```
  
    Asynchronous example:
  
    ```js
    findAuthor().catch(function(reason){
      return findOtherAuther();
    }).finally(function(){
      // author was either found, or not
    });
    ```
  
    @method finally
    @param {Function} callback
    @return {Promise}
  */


  Promise.prototype.finally = function _finally(callback) {
    var promise = this;
    var constructor = promise.constructor;

    if (isFunction(callback)) {
      return promise.then(function (value) {
        return constructor.resolve(callback()).then(function () {
          return value;
        });
      }, function (reason) {
        return constructor.resolve(callback()).then(function () {
          throw reason;
        });
      });
    }

    return promise.then(callback, callback);
  };

  return Promise;
}();

Promise$1.prototype.then = then;
Promise$1.all = all;
Promise$1.race = race;
Promise$1.resolve = resolve$1;
Promise$1.reject = reject$1;
Promise$1._setScheduler = setScheduler;
Promise$1._setAsap = setAsap;
Promise$1._asap = asap;

/*global self*/
function polyfill() {
  var local = void 0;

  if (typeof __webpack_require__.g !== 'undefined') {
    local = __webpack_require__.g;
  } else if (typeof self !== 'undefined') {
    local = self;
  } else {
    try {
      local = Function('return this')();
    } catch (e) {
      throw new Error('polyfill failed because global object is unavailable in this environment');
    }
  }

  var P = local.Promise;

  if (P) {
    var promiseToString = null;
    try {
      promiseToString = Object.prototype.toString.call(P.resolve());
    } catch (e) {
      // silently ignored
    }

    if (promiseToString === '[object Promise]' && !P.cast) {
      return;
    }
  }

  local.Promise = Promise$1;
}

// Strange compat..
Promise$1.polyfill = polyfill;
Promise$1.Promise = Promise$1;

return Promise$1;

})));



//# sourceMappingURL=es6-promise.map


/***/ },

/***/ "./assets/scss/app.scss"
/*!******************************!*\
  !*** ./assets/scss/app.scss ***!
  \******************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ },

/***/ "./assets/scss/editor-style.scss"
/*!***************************************!*\
  !*** ./assets/scss/editor-style.scss ***!
  \***************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ },

/***/ "./assets/scss/flickity-inline.scss"
/*!******************************************!*\
  !*** ./assets/scss/flickity-inline.scss ***!
  \******************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ },

/***/ "./node_modules/process/browser.js"
/*!*****************************************!*\
  !*** ./node_modules/process/browser.js ***!
  \*****************************************/
(module) {

// shim for using process in browser
var process = module.exports = {};

// cached from whatever global is present so that test runners that stub it
// don't break things.  But we need to wrap it in a try catch in case it is
// wrapped in strict mode code which doesn't define any globals.  It's inside a
// function because try/catches deoptimize in certain engines.

var cachedSetTimeout;
var cachedClearTimeout;

function defaultSetTimout() {
    throw new Error('setTimeout has not been defined');
}
function defaultClearTimeout () {
    throw new Error('clearTimeout has not been defined');
}
(function () {
    try {
        if (typeof setTimeout === 'function') {
            cachedSetTimeout = setTimeout;
        } else {
            cachedSetTimeout = defaultSetTimout;
        }
    } catch (e) {
        cachedSetTimeout = defaultSetTimout;
    }
    try {
        if (typeof clearTimeout === 'function') {
            cachedClearTimeout = clearTimeout;
        } else {
            cachedClearTimeout = defaultClearTimeout;
        }
    } catch (e) {
        cachedClearTimeout = defaultClearTimeout;
    }
} ())
function runTimeout(fun) {
    if (cachedSetTimeout === setTimeout) {
        //normal enviroments in sane situations
        return setTimeout(fun, 0);
    }
    // if setTimeout wasn't available but was latter defined
    if ((cachedSetTimeout === defaultSetTimout || !cachedSetTimeout) && setTimeout) {
        cachedSetTimeout = setTimeout;
        return setTimeout(fun, 0);
    }
    try {
        // when when somebody has screwed with setTimeout but no I.E. maddness
        return cachedSetTimeout(fun, 0);
    } catch(e){
        try {
            // When we are in I.E. but the script has been evaled so I.E. doesn't trust the global object when called normally
            return cachedSetTimeout.call(null, fun, 0);
        } catch(e){
            // same as above but when it's a version of I.E. that must have the global object for 'this', hopfully our context correct otherwise it will throw a global error
            return cachedSetTimeout.call(this, fun, 0);
        }
    }


}
function runClearTimeout(marker) {
    if (cachedClearTimeout === clearTimeout) {
        //normal enviroments in sane situations
        return clearTimeout(marker);
    }
    // if clearTimeout wasn't available but was latter defined
    if ((cachedClearTimeout === defaultClearTimeout || !cachedClearTimeout) && clearTimeout) {
        cachedClearTimeout = clearTimeout;
        return clearTimeout(marker);
    }
    try {
        // when when somebody has screwed with setTimeout but no I.E. maddness
        return cachedClearTimeout(marker);
    } catch (e){
        try {
            // When we are in I.E. but the script has been evaled so I.E. doesn't  trust the global object when called normally
            return cachedClearTimeout.call(null, marker);
        } catch (e){
            // same as above but when it's a version of I.E. that must have the global object for 'this', hopfully our context correct otherwise it will throw a global error.
            // Some versions of I.E. have different rules for clearTimeout vs setTimeout
            return cachedClearTimeout.call(this, marker);
        }
    }



}
var queue = [];
var draining = false;
var currentQueue;
var queueIndex = -1;

function cleanUpNextTick() {
    if (!draining || !currentQueue) {
        return;
    }
    draining = false;
    if (currentQueue.length) {
        queue = currentQueue.concat(queue);
    } else {
        queueIndex = -1;
    }
    if (queue.length) {
        drainQueue();
    }
}

function drainQueue() {
    if (draining) {
        return;
    }
    var timeout = runTimeout(cleanUpNextTick);
    draining = true;

    var len = queue.length;
    while(len) {
        currentQueue = queue;
        queue = [];
        while (++queueIndex < len) {
            if (currentQueue) {
                currentQueue[queueIndex].run();
            }
        }
        queueIndex = -1;
        len = queue.length;
    }
    currentQueue = null;
    draining = false;
    runClearTimeout(timeout);
}

process.nextTick = function (fun) {
    var args = new Array(arguments.length - 1);
    if (arguments.length > 1) {
        for (var i = 1; i < arguments.length; i++) {
            args[i - 1] = arguments[i];
        }
    }
    queue.push(new Item(fun, args));
    if (queue.length === 1 && !draining) {
        runTimeout(drainQueue);
    }
};

// v8 likes predictible objects
function Item(fun, array) {
    this.fun = fun;
    this.array = array;
}
Item.prototype.run = function () {
    this.fun.apply(null, this.array);
};
process.title = 'browser';
process.browser = true;
process.env = {};
process.argv = [];
process.version = ''; // empty string to avoid regexp issues
process.versions = {};

function noop() {}

process.on = noop;
process.addListener = noop;
process.once = noop;
process.off = noop;
process.removeListener = noop;
process.removeAllListeners = noop;
process.emit = noop;
process.prependListener = noop;
process.prependOnceListener = noop;

process.listeners = function (name) { return [] }

process.binding = function (name) {
    throw new Error('process.binding is not supported');
};

process.cwd = function () { return '/' };
process.chdir = function (dir) {
    throw new Error('process.chdir is not supported');
};
process.umask = function() { return 0; };


/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			var e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId].call(module.exports, module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/******/ 	// expose the modules object (__webpack_modules__)
/******/ 	__webpack_require__.m = __webpack_modules__;
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/chunk loaded */
/******/ 	(() => {
/******/ 		var deferred = [];
/******/ 		__webpack_require__.O = (result, chunkIds, fn, priority) => {
/******/ 			if(chunkIds) {
/******/ 				priority = priority || 0;
/******/ 				for(var i = deferred.length; i > 0 && deferred[i - 1][2] > priority; i--) deferred[i] = deferred[i - 1];
/******/ 				deferred[i] = [chunkIds, fn, priority];
/******/ 				return;
/******/ 			}
/******/ 			var notFulfilled = Infinity;
/******/ 			for (var i = 0; i < deferred.length; i++) {
/******/ 				var [chunkIds, fn, priority] = deferred[i];
/******/ 				var fulfilled = true;
/******/ 				for (var j = 0; j < chunkIds.length; j++) {
/******/ 					if ((priority & 1 === 0 || notFulfilled >= priority) && Object.keys(__webpack_require__.O).every((key) => (__webpack_require__.O[key](chunkIds[j])))) {
/******/ 						chunkIds.splice(j--, 1);
/******/ 					} else {
/******/ 						fulfilled = false;
/******/ 						if(priority < notFulfilled) notFulfilled = priority;
/******/ 					}
/******/ 				}
/******/ 				if(fulfilled) {
/******/ 					deferred.splice(i--, 1)
/******/ 					var r = fn();
/******/ 					if (r !== undefined) result = r;
/******/ 				}
/******/ 			}
/******/ 			return result;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/global */
/******/ 	(() => {
/******/ 		__webpack_require__.g = (function() {
/******/ 			if (typeof globalThis === 'object') return globalThis;
/******/ 			try {
/******/ 				return this || new Function('return this')();
/******/ 			} catch (e) {
/******/ 				if (typeof window === 'object') return window;
/******/ 			}
/******/ 		})();
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/jsonp chunk loading */
/******/ 	(() => {
/******/ 		// no baseURI
/******/ 		
/******/ 		// object to store loaded and loading chunks
/******/ 		// undefined = chunk not loaded, null = chunk preloaded/prefetched
/******/ 		// [resolve, reject, Promise] = chunk loading, 0 = chunk loaded
/******/ 		var installedChunks = {
/******/ 			"/js/app": 0,
/******/ 			"css/flickity-inline": 0,
/******/ 			"css/editor-style": 0,
/******/ 			"css/app": 0
/******/ 		};
/******/ 		
/******/ 		// no chunk on demand loading
/******/ 		
/******/ 		// no prefetching
/******/ 		
/******/ 		// no preloaded
/******/ 		
/******/ 		// no HMR
/******/ 		
/******/ 		// no HMR manifest
/******/ 		
/******/ 		__webpack_require__.O.j = (chunkId) => (installedChunks[chunkId] === 0);
/******/ 		
/******/ 		// install a JSONP callback for chunk loading
/******/ 		var webpackJsonpCallback = (parentChunkLoadingFunction, data) => {
/******/ 			var [chunkIds, moreModules, runtime] = data;
/******/ 			// add "moreModules" to the modules object,
/******/ 			// then flag all "chunkIds" as loaded and fire callback
/******/ 			var moduleId, chunkId, i = 0;
/******/ 			if(chunkIds.some((id) => (installedChunks[id] !== 0))) {
/******/ 				for(moduleId in moreModules) {
/******/ 					if(__webpack_require__.o(moreModules, moduleId)) {
/******/ 						__webpack_require__.m[moduleId] = moreModules[moduleId];
/******/ 					}
/******/ 				}
/******/ 				if(runtime) var result = runtime(__webpack_require__);
/******/ 			}
/******/ 			if(parentChunkLoadingFunction) parentChunkLoadingFunction(data);
/******/ 			for(;i < chunkIds.length; i++) {
/******/ 				chunkId = chunkIds[i];
/******/ 				if(__webpack_require__.o(installedChunks, chunkId) && installedChunks[chunkId]) {
/******/ 					installedChunks[chunkId][0]();
/******/ 				}
/******/ 				installedChunks[chunkId] = 0;
/******/ 			}
/******/ 			return __webpack_require__.O(result);
/******/ 		}
/******/ 		
/******/ 		var chunkLoadingGlobal = self["webpackChunkengage_2_x"] = self["webpackChunkengage_2_x"] || [];
/******/ 		chunkLoadingGlobal.forEach(webpackJsonpCallback.bind(null, 0));
/******/ 		chunkLoadingGlobal.push = webpackJsonpCallback.bind(null, chunkLoadingGlobal.push.bind(chunkLoadingGlobal));
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module depends on other loaded chunks and execution need to be delayed
/******/ 	__webpack_require__.O(undefined, ["css/flickity-inline","css/editor-style","css/app"], () => (__webpack_require__("./assets/js/app.js")))
/******/ 	__webpack_require__.O(undefined, ["css/flickity-inline","css/editor-style","css/app"], () => (__webpack_require__("./assets/scss/app.scss")))
/******/ 	__webpack_require__.O(undefined, ["css/flickity-inline","css/editor-style","css/app"], () => (__webpack_require__("./assets/scss/editor-style.scss")))
/******/ 	var __webpack_exports__ = __webpack_require__.O(undefined, ["css/flickity-inline","css/editor-style","css/app"], () => (__webpack_require__("./assets/scss/flickity-inline.scss")))
/******/ 	__webpack_exports__ = __webpack_require__.O(__webpack_exports__);
/******/ 	
/******/ })()
;
//# sourceMappingURL=data:application/json;charset=utf-8;base64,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SjtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxRQUFRO0FBQ1I7QUFDQTtBQUNBLEtBQUs7QUFDTDtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBLEtBQUs7O0FBRUw7QUFDQTtBQUNBO0FBQ0E7QUFDQSxHQUFHO0FBQ0g7O0FBRUE7QUFDQTtBQUNBO0FBQ0EsSUFBSTtBQUNKO0FBQ0EsSUFBSTtBQUNKO0FBQ0E7QUFDQSxLQUFLO0FBQ0w7QUFDQSxLQUFLO0FBQ0w7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQSxJQUFJO0FBQ0o7QUFDQTtBQUNBLE1BQU07QUFDTjtBQUNBLE1BQU07QUFDTjtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQSxJQUFJO0FBQ0o7QUFDQTtBQUNBO0FBQ0EsTUFBTTtBQUNOO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsSUFBSTtBQUNKO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBOzs7QUFHQTs7QUFFQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7O0FBRUEsa0JBQWtCLHdCQUF3QjtBQUMxQztBQUNBOztBQUVBO0FBQ0E7QUFDQSxNQUFNO0FBQ047QUFDQTtBQUNBOztBQUVBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQSxNQUFNO0FBQ047QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsSUFBSTtBQUNKO0FBQ0E7O0FBRUE7QUFDQTtBQUNBLElBQUk7QUFDSjtBQUNBLElBQUk7QUFDSjtBQUNBLElBQUk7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Q0E7QUFDQTtBQUNBO0FBQ0E7OztBQUdBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBLEdBQUc7O0FBRUg7QUFDQTtBQUNBLEdBQUc7QUFDSDtBQUNBLEdBQUc7QUFDSDs7QUFFQTtBQUNBOztBQUVBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLFlBQVk7QUFDWjtBQUNBO0FBQ0E7QUFDQTtBQUNBLEtBQUs7QUFDTDs7QUFFQTtBQUNBO0FBQ0EsR0FBRztBQUNIO0FBQ0EsR0FBRztBQUNIOztBQUVBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0EsR0FBRztBQUNIOztBQUVBO0FBQ0EsVUFBVSxVQUFVO0FBQ3BCO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxHQUFHO0FBQ0g7QUFDQSxHQUFHO0FBQ0g7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsR0FBRztBQUNIO0FBQ0EsR0FBRztBQUNIO0FBQ0E7QUFDQSxHQUFHO0FBQ0g7QUFDQTtBQUNBLEdBQUc7QUFDSDtBQUNBLEdBQUc7QUFDSDtBQUNBLEdBQUc7QUFDSDtBQUNBO0FBQ0EsR0FBRztBQUNIO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxHQUFHO0FBQ0g7QUFDQSxHQUFHO0FBQ0g7QUFDQSxHQUFHO0FBQ0g7QUFDQSxHQUFHO0FBQ0g7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxHQUFHO0FBQ0g7QUFDQSxHQUFHO0FBQ0g7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLEdBQUc7QUFDSDtBQUNBLEdBQUc7QUFDSDtBQUNBLEdBQUc7QUFDSDtBQUNBO0FBQ0E7QUFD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LEdBQUc7V0FDSDtXQUNBO1dBQ0EsQ0FBQyxJOzs7OztXQ1BELHdGOzs7OztXQ0FBO1dBQ0E7V0FDQTtXQUNBLHVEQUF1RCxpQkFBaUI7V0FDeEU7V0FDQSxnREFBZ0QsYUFBYTtXQUM3RCxFOzs7OztXQ05BOztXQUVBO1dBQ0E7V0FDQTtXQUNBO1dBQ0E7V0FDQTtXQUNBO1dBQ0E7V0FDQTs7V0FFQTs7V0FFQTs7V0FFQTs7V0FFQTs7V0FFQTs7V0FFQTs7V0FFQTtXQUNBO1dBQ0E7V0FDQTtXQUNBO1dBQ0E7V0FDQTtXQUNBO1dBQ0E7V0FDQTtXQUNBO1dBQ0E7V0FDQTtXQUNBO1dBQ0E7V0FDQSxNQUFNLHFCQUFxQjtXQUMzQjtXQUNBO1dBQ0E7V0FDQTtXQUNBO1dBQ0E7V0FDQTtXQUNBOztXQUVBO1dBQ0E7V0FDQSw0Rzs7Ozs7VUVuREE7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQSIsInNvdXJjZXMiOlsid2VicGFjazovL2VuZ2FnZS0yLXgvLi9hc3NldHMvanMvYXBwLmpzIiwid2VicGFjazovL2VuZ2FnZS0yLXgvLi9hc3NldHMvanMvY29tcG9uZW50cy9BbmltYXRpb24uanMiLCJ3ZWJwYWNrOi8vZW5nYWdlLTIteC8uL2Fzc2V0cy9qcy9jb21wb25lbnRzL0ZlYXR1cmVkSW1nTGlnaHRib3guanMiLCJ3ZWJwYWNrOi8vZW5nYWdlLTIteC8uL2Fzc2V0cy9qcy9jb21wb25lbnRzL0Zvb3Rub3RlQWNjZXNzaWJpbGl0eS5qcyIsIndlYnBhY2s6Ly9lbmdhZ2UtMi14Ly4vYXNzZXRzL2pzL2NvbXBvbmVudHMvTmF2QmFyLmpzIiwid2VicGFjazovL2VuZ2FnZS0yLXgvLi9hc3NldHMvanMvY29tcG9uZW50cy9QYXN0SW50ZXJuc0Ryb3Bkb3duLmpzIiwid2VicGFjazovL2VuZ2FnZS0yLXgvLi9hc3NldHMvanMvY29tcG9uZW50cy9TaWRlYmFyLmpzIiwid2VicGFjazovL2VuZ2FnZS0yLXgvLi9hc3NldHMvanMvY29tcG9uZW50cy9VdGlsaXRpZXMuanMiLCJ3ZWJwYWNrOi8vZW5nYWdlLTIteC8uL25vZGVfbW9kdWxlcy9lczYtcHJvbWlzZS9kaXN0L2VzNi1wcm9taXNlLmpzIiwid2VicGFjazovL2VuZ2FnZS0yLXgvLi9hc3NldHMvc2Nzcy9hcHAuc2Nzcz9jZWVlIiwid2VicGFjazovL2VuZ2FnZS0yLXgvLi9hc3NldHMvc2Nzcy9lZGl0b3Itc3R5bGUuc2NzcyIsIndlYnBhY2s6Ly9lbmdhZ2UtMi14Ly4vYXNzZXRzL3Njc3MvZmxpY2tpdHktaW5saW5lLnNjc3MiLCJ3ZWJwYWNrOi8vZW5nYWdlLTIteC8uL25vZGVfbW9kdWxlcy9wcm9jZXNzL2Jyb3dzZXIuanMiLCJ3ZWJwYWNrOi8vZW5nYWdlLTIteC93ZWJwYWNrL2Jvb3RzdHJhcCIsIndlYnBhY2s6Ly9lbmdhZ2UtMi14L3dlYnBhY2svcnVudGltZS9jaHVuayBsb2FkZWQiLCJ3ZWJwYWNrOi8vZW5nYWdlLTIteC93ZWJwYWNrL3J1bnRpbWUvZ2xvYmFsIiwid2VicGFjazovL2VuZ2FnZS0yLXgvd2VicGFjay9ydW50aW1lL2hhc093blByb3BlcnR5IHNob3J0aGFuZCIsIndlYnBhY2s6Ly9lbmdhZ2UtMi14L3dlYnBhY2svcnVudGltZS9tYWtlIG5hbWVzcGFjZSBvYmplY3QiLCJ3ZWJwYWNrOi8vZW5nYWdlLTIteC93ZWJwYWNrL3J1bnRpbWUvanNvbnAgY2h1bmsgbG9hZGluZyIsIndlYnBhY2s6Ly9lbmdhZ2UtMi14L3dlYnBhY2svYmVmb3JlLXN0YXJ0dXAiLCJ3ZWJwYWNrOi8vZW5nYWdlLTIteC93ZWJwYWNrL3N0YXJ0dXAiLCJ3ZWJwYWNrOi8vZW5nYWdlLTIteC93ZWJwYWNrL2FmdGVyLXN0YXJ0dXAiXSwic291cmNlc0NvbnRlbnQiOlsicmVxdWlyZSgnZXM2LXByb21pc2UnKS5wb2x5ZmlsbCgpO1xuLy8gcmVxdWlyZSgnLi9jb21wb25lbnRzL01lbnVNb2JpbGUnKTtcblxuaWYgKCF3aW5kb3cubG9jYXRpb24ucGF0aG5hbWUuaW5jbHVkZXMoJ2FubnVhbCcpKSB7XG5cdHJlcXVpcmUoJy4vY29tcG9uZW50cy9OYXZCYXInKTtcbn1cbnJlcXVpcmUoJy4vY29tcG9uZW50cy9GZWF0dXJlZEltZ0xpZ2h0Ym94Jyk7XG5yZXF1aXJlKCcuL2NvbXBvbmVudHMvUGFzdEludGVybnNEcm9wZG93bicpO1xucmVxdWlyZSgnLi9jb21wb25lbnRzL1V0aWxpdGllcycpO1xucmVxdWlyZSgnLi9jb21wb25lbnRzL0FuaW1hdGlvbicpO1xucmVxdWlyZSgnLi9jb21wb25lbnRzL1NpZGViYXInKTtcbnJlcXVpcmUoJy4vY29tcG9uZW50cy9Gb290bm90ZUFjY2Vzc2liaWxpdHknKTsiLCJkb2N1bWVudC5hZGRFdmVudExpc3RlbmVyKFwiRE9NQ29udGVudExvYWRlZFwiLCBmdW5jdGlvbigpIHtcbiAgY29uc3Qgb2JzZXJ2ZXJPcHRpb25zID0ge1xuICAgIHJvb3Q6IG51bGwsICAvLyBPYnNlcnZlcyB0aGUgdmlld3BvcnQgYnkgZGVmYXVsdFxuICAgIHJvb3RNYXJnaW46ICcwcHggMHB4IC0yMHB4IDBweCcsICAvLyBBZGp1c3QgdGhlIHRyaWdnZXIgcG9pbnQgaWYgbmVlZGVkXG4gICAgdGhyZXNob2xkOiAwIC8vIFRyaWdnZXIgd2hlbiA5NSUgb2YgdGhlIGVsZW1lbnQgaXMgdmlzaWJsZVxuICB9XG5cbiAgY29uc3QgZmFkZUluQW5kVXAgPSBuZXcgSW50ZXJzZWN0aW9uT2JzZXJ2ZXIoKGVudHJpZXMpID0+IHtcbiAgICBlbnRyaWVzLmZvckVhY2goZW50cnkgPT4ge1xuICAgICAgaWYgKGVudHJ5LmlzSW50ZXJzZWN0aW5nKSB7XG4gICAgICAgIC8vIEFkZCB0aGUgJ2ZhZGVfaW5fYW5kX3VwJyBjbGFzcyB0byBhbGwgYW5pbWF0aW5nIGVsZW1lbnRzXG4gICAgICAgIGVudHJ5LnRhcmdldC5jbGFzc0xpc3QuYWRkKCdmYWRlX2luX2FuZF91cCcpO1xuXG4gICAgICAgIC8vIFRoZSBkZWxheSBjbGFzcyBzaG91bGQgYWxyZWFkeSBiZSBhcHBsaWVkIGJhc2VkIG9uIERPTSBpbmRleFxuICAgICAgfVxuICAgIH0pO1xuICB9LCBvYnNlcnZlck9wdGlvbnMpO1xuXG4gIC8vIFNlbGVjdCBhbGwgZWxlbWVudHMgd2l0aCBlaXRoZXIgJ2ZhZGUtaW4tdXAtMScgb3IgJ2ZhZGUtaW4tdXAtMicgY2xhc3NcbiAgY29uc3QgZWxlbWVudHNUb0ZhZGVJbkFuZFVwID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbCgnLmZhZGUtaW4tdXAtMSwgLmZhZGUtaW4tdXAtMicpO1xuICBlbGVtZW50c1RvRmFkZUluQW5kVXAuZm9yRWFjaChlbGVtZW50ID0+IHtcbiAgICBmYWRlSW5BbmRVcC5vYnNlcnZlKGVsZW1lbnQpOyAgLy8gT2JzZXJ2ZSBlYWNoIGVsZW1lbnRcbiAgfSk7XG4gIFxuICAvLyBPdGhlciBhbmltYXRpb25zOlxuICBcbiAgY29uc3QgcGFyYWxsYXhCYXJTY2FsZSA9IG5ldyBJbnRlcnNlY3Rpb25PYnNlcnZlcigoZW50cmllcykgPT4ge1xuICAgIGVudHJpZXMuZm9yRWFjaChlbnRyeSA9PiB7XG4gICAgICBpZiAoZW50cnkuaXNJbnRlcnNlY3RpbmcpIHtcbiAgICAgICAgZW50cnkudGFyZ2V0LmNsYXNzTGlzdC5hZGQoJ3BhcmFsbGF4X2Jhcl9zY2FsZScpO1xuICAgICAgfVxuICAgIH0pO1xuICB9LCBvYnNlcnZlck9wdGlvbnMpO1xuXG4gIGNvbnN0IGVsZW1lbnRzVG9QYXJhbGxheEJhclNjYWxlID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbCgnLml0ZW0tcGFyYWxsYXgtYmFyLXNjYWxlJyk7XG4gIGVsZW1lbnRzVG9QYXJhbGxheEJhclNjYWxlLmZvckVhY2goZWxlbWVudCA9PiB7XG4gICAgcGFyYWxsYXhCYXJTY2FsZS5vYnNlcnZlKGVsZW1lbnQpO1xuICB9KTtcbiAgXG4gIC8vIFNsaWRlIGluIGZhZGUgaW4gRk9SV0FSRFNcbiAgY29uc3Qgc2xpZGVJbkZhZGVJbiA9IG5ldyBJbnRlcnNlY3Rpb25PYnNlcnZlcigoZW50cmllcykgPT4ge1xuICAgIGVudHJpZXMuZm9yRWFjaChlbnRyeSA9PiB7XG4gICAgICBpZiAoZW50cnkuaXNJbnRlcnNlY3RpbmcpIHtcbiAgICAgICAgZW50cnkudGFyZ2V0LmNsYXNzTGlzdC5hZGQoJ3NsaWRlX2luX2ZhZGVfaW4nKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfSwgb2JzZXJ2ZXJPcHRpb25zKTtcblxuICBjb25zdCBlbGVtZW50c1RvU2xpZGVJbkZhZGVJbiA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGwoJy5pdGVtLXNsaWRlLWluLWZhZGUtaW4nKTtcbiAgZWxlbWVudHNUb1NsaWRlSW5GYWRlSW4uZm9yRWFjaChlbGVtZW50ID0+IHtcbiAgICBzbGlkZUluRmFkZUluLm9ic2VydmUoZWxlbWVudCk7XG4gIH0pO1xuXG4gIC8vIFNsaWRlIGluIGZhZGUgaW4gUkVWRVJTRVxuICBjb25zdCBzbGlkZUluRmFkZUluUmV2ID0gbmV3IEludGVyc2VjdGlvbk9ic2VydmVyKChlbnRyaWVzKSA9PiB7XG4gICAgZW50cmllcy5mb3JFYWNoKGVudHJ5ID0+IHtcbiAgICAgIGlmIChlbnRyeS5pc0ludGVyc2VjdGluZykge1xuICAgICAgICBlbnRyeS50YXJnZXQuY2xhc3NMaXN0LmFkZCgnc2xpZGVfaW5fZmFkZV9pbl9yZXYnKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfSwgb2JzZXJ2ZXJPcHRpb25zKTtcblxuICBjb25zdCBlbGVtZW50c1RvU2xpZGVJbkZhZGVJblJldiA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGwoJy5pdGVtLXNsaWRlLWluLWZhZGUtaW4tcmV2Jyk7XG4gIGVsZW1lbnRzVG9TbGlkZUluRmFkZUluUmV2LmZvckVhY2goZWxlbWVudCA9PiB7XG4gICAgc2xpZGVJbkZhZGVJblJldi5vYnNlcnZlKGVsZW1lbnQpO1xuICB9KTtcblxuICBjb25zdCBzY2FsZVVwID0gbmV3IEludGVyc2VjdGlvbk9ic2VydmVyKChlbnRyaWVzKSA9PiB7XG4gICAgZW50cmllcy5mb3JFYWNoKGVudHJ5ID0+IHtcbiAgICAgIGlmIChlbnRyeS5pc0ludGVyc2VjdGluZykge1xuICAgICAgICBlbnRyeS50YXJnZXQuY2xhc3NMaXN0LmFkZCgnc2NhbGVfdXAnKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfSwgb2JzZXJ2ZXJPcHRpb25zKTtcblxuICBjb25zdCBlbGVtZW50c1RvU2NhbGVVcCA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGwoJy5pdGVtLXNjYWxlLXVwJyk7XG4gIGVsZW1lbnRzVG9TY2FsZVVwLmZvckVhY2goZWxlbWVudCA9PiB7XG4gICAgc2NhbGVVcC5vYnNlcnZlKGVsZW1lbnQpO1xuICB9KTtcbiAgXG4gIC8vIFNlbGVjdCBhbGwgZ3JpZCBpdGVtcyBhbmQgYXBwbHkgc3RhZ2dlcmVkIGFuaW1hdGlvbnNcbiAgY29uc3QgZ3JpZEl0ZW1zID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbCgnLml0ZW0tYW5pbWF0ZScpO1xuICBncmlkSXRlbXMuZm9yRWFjaCgoaXRlbSwgaW5kZXgpID0+IHtcbiAgICAvLyBBZGQgc3RhZ2dlcmVkIGRlbGF5IGNsYXNzIGJhc2VkIG9uIERPTSBpbmRleCAoaW5kZXggKyAxKVxuICAgIGl0ZW0uY2xhc3NMaXN0LmFkZChgZGVsYXlfJHsoaW5kZXggJSA0KSArIDF9YCk7IC8vIEN5Y2xlcyB0aHJvdWdoIGRlbGF5XzEgdG8gZGVsYXlfNFxuICAgIGZhZGVJbkFuZFVwLm9ic2VydmUoaXRlbSk7ICAvLyBPYnNlcnZlIGVhY2ggZ3JpZCBpdGVtXG4gIH0pO1xuXG4gIC8vIEFkZCB0aWxlIGFuaW1hdGlvbiBvYnNlcnZlclxuICBjb25zdCB0aWxlT2JzZXJ2ZXIgPSBuZXcgSW50ZXJzZWN0aW9uT2JzZXJ2ZXIoKGVudHJpZXMpID0+IHtcbiAgICBlbnRyaWVzLmZvckVhY2goKGVudHJ5LCBpbmRleCkgPT4ge1xuICAgICAgaWYgKGVudHJ5LmlzSW50ZXJzZWN0aW5nKSB7XG4gICAgICAgIC8vIENhbGN1bGF0ZSBkZWxheSBjbGFzcyBiYXNlZCBvbiBwb3NpdGlvbiBpbiBjdXJyZW50IGJhdGNoXG4gICAgICAgIGNvbnN0IGRlbGF5TnVtID0gKGluZGV4ICUgNykgKyAxOyAvLyBVc2UgbW9kdWxvIHRvIGN5Y2xlIHRocm91Z2ggMS03XG4gICAgICAgIGVudHJ5LnRhcmdldC5jbGFzc0xpc3QuYWRkKCd0aWxlLWFuaW1hdGUnLCBgZGVsYXktJHtkZWxheU51bX1gKTtcbiAgICAgICAgdGlsZU9ic2VydmVyLnVub2JzZXJ2ZShlbnRyeS50YXJnZXQpOyAvLyBTdG9wIG9ic2VydmluZyBvbmNlIGFuaW1hdGVkXG4gICAgICB9XG4gICAgfSk7XG4gIH0sIG9ic2VydmVyT3B0aW9ucyk7XG5cbiAgLy8gT2JzZXJ2ZSBhbGwgdGlsZXNcbiAgY29uc3QgdGlsZXMgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsKCcudGlsZTpub3QoLnRpbGUtLWludHJvKScpOyAvLyBFeGNsdWRlIGludHJvIHRpbGVcbiAgdGlsZXMuZm9yRWFjaCh0aWxlID0+IHtcbiAgICB0aWxlT2JzZXJ2ZXIub2JzZXJ2ZSh0aWxlKTtcbiAgfSk7XG59KTtcblxuXG5cblxuXG5cbi8qXG5UaGUgYm90dG9tIG1hcmdpbiBpcyBzZXQgdG8gLTEwMHB4LCBtZWFuaW5nIHRoZSB2aXNpYmlsaXR5IHRyaWdnZXIgaGFwcGVucyAxMDBweCBiZWZvcmUgdGhlIGVsZW1lbnQgYWN0dWFsbHkgZW50ZXJzIHRoZSB2aWV3cG9ydC4gWW91IGNhbiBhZGp1c3QgdGhpcyB2YWx1ZSB0byBjb250cm9sIGhvdyBlYXJseSAobmVnYXRpdmUgdmFsdWVzKSBvciBsYXRlIChwb3NpdGl2ZSB2YWx1ZXMpIHRoZSBhbmltYXRpb24gaXMgdHJpZ2dlcmVkLlxuXG5JZiB5b3Ugd2FudCB0aGUgYW5pbWF0aW9uIHRvIHRyaWdnZXIgYWZ0ZXIgdGhlIGVsZW1lbnQgaGFzIGZ1bGx5IGVudGVyZWQgdGhlIHZpZXdwb3J0LCB5b3UgY291bGQgdXNlIHNvbWV0aGluZyBsaWtlICcwcHggMHB4IDEwMHB4IDBweCcuXG5cblRocmVzaG9sZDpcblRoaXMgZW5zdXJlcyB0aGUgaXMtdmlzaWJsZSBjbGFzcyBpcyBhZGRlZCBhcyBzb29uIGFzIGFueSBwYXJ0IG9mIHRoZSBlbGVtZW50IGVudGVycyB0aGUgdmlld3BvcnQuXG5cbnRocmVzaG9sZCBpbiBJbnRlcnNlY3Rpb25PYnNlcnZlclxuVGhlIHRocmVzaG9sZCB2YWx1ZSBjYW4gcmFuZ2UgYmV0d2VlbiAwIGFuZCAxLCB3aGVyZTpcblxuMCB0aHJlc2hvbGQ6IFRoZSBvYnNlcnZlciB3aWxsIHRyaWdnZXIgYXMgc29vbiBhcyBhbnkgcGFydCBvZiB0aGUgZWxlbWVudCBpcyB2aXNpYmxlIGluIHRoZSB2aWV3cG9ydCwgZXZlbiBpZiBpdCdzIGp1c3QgYSBzaW5nbGUgcGl4ZWwuXG4xIHRocmVzaG9sZDogVGhlIG9ic2VydmVyIHdpbGwgdHJpZ2dlciBvbmx5IHdoZW4gdGhlIGVudGlyZSBlbGVtZW50IGlzIGZ1bGx5IHdpdGhpbiB0aGUgdmlld3BvcnQgKDEwMCUgdmlzaWJsZSkuXG5WYWx1ZXMgaW4gYmV0d2VlbiAobGlrZSAwLjUpOiBUaGUgb2JzZXJ2ZXIgd2lsbCB0cmlnZ2VyIHdoZW4gNTAlIG9mIHRoZSBlbGVtZW50IGlzIHZpc2libGUgaW4gdGhlIHZpZXdwb3J0LlxuXG5cbiovXG4iLCIvLyBMaWdodGJveCBmb3IgYWxsIHBvc3QgaW1hZ2VzXG4vLyBhZGQgZmxpY2sgdG8gYWxsIHBvc3QgaW1hZ2VzXG5kb2N1bWVudC5hZGRFdmVudExpc3RlbmVyKFwiRE9NQ29udGVudExvYWRlZFwiLCBmdW5jdGlvbiAoKSB7XG4gIC8vIEZpbmQgYWxsIGltYWdlcyBpbnNpZGUgZWxlbWVudHMgd2l0aCB0aGUgXCIuYXJ0aWNsZVwiIGNsYXNzXG4gIHZhciBpbWFnZXMgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsKFwiLmFydGljbGVfX2NvbnRlbnQgaW1nXCIpO1xuXG4gIC8vIEFkZCB0aGUgXCJmbGlja1wiIGNsYXNzIHRvIGVhY2ggZm91bmQgaW1hZ2VcbiAgaW1hZ2VzLmZvckVhY2goZnVuY3Rpb24gKGltYWdlKSB7XG4gICAgaW1hZ2UuY2xhc3NMaXN0LmFkZChcImZsaWNrXCIpO1xuXG4gICAgLy8gQXR0YWNoIGEgY2xpY2sgZXZlbnQgaGFuZGxlciB0byBlYWNoIGltYWdlIHdpdGggdGhlIFwiZmxpY2tcIiBjbGFzc1xuICAgIGltYWdlLmFkZEV2ZW50TGlzdGVuZXIoXCJjbGlja1wiLCBvcGVuTGlnaHRib3gpO1xuICB9KTtcbn0pO1xuXG4vLyBDcmVhdGUgYSBsaWdodGJveCBjb250YWluZXJcbnZhciBsaWdodGJveCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJkaXZcIik7XG5saWdodGJveC5jbGFzc05hbWUgPSBcImxpZ2h0Ym94XCI7XG5saWdodGJveC5pZCA9IFwiaW1hZ2UtbGlnaHRib3hcIjtcblxuLy8gQ3JlYXRlIGEgY2xvc2UgYnV0dG9uXG52YXIgY2xvc2VCdXR0b24gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwic3BhblwiKTtcbmNsb3NlQnV0dG9uLmNsYXNzTmFtZSA9IFwiY2xvc2UtYnV0dG9uXCI7XG5jbG9zZUJ1dHRvbi5pZCA9IFwiY2xvc2UtbGlnaHRib3hcIjtcbmNsb3NlQnV0dG9uLmlubmVySFRNTCA9IFwiJnRpbWVzO1wiO1xuXG4vLyBDcmVhdGUgYW4gaW1hZ2UgZWxlbWVudFxudmFyIGxpZ2h0Ym94SW1hZ2UgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiaW1nXCIpO1xubGlnaHRib3hJbWFnZS5hbHQgPSBcIkxpZ2h0Ym94IEltYWdlXCI7XG5saWdodGJveEltYWdlLmlkID0gXCJsaWdodGJveC1pbWFnZVwiO1xuXG4vLyBBZGQgdGhlIGNsb3NlIGJ1dHRvbiBhbmQgaW1hZ2UgdG8gdGhlIGxpZ2h0Ym94XG5saWdodGJveC5hcHBlbmRDaGlsZChjbG9zZUJ1dHRvbik7XG5saWdodGJveC5hcHBlbmRDaGlsZChsaWdodGJveEltYWdlKTtcblxuLy8gQWRkIHRoZSBsaWdodGJveCB0byB0aGUgZG9jdW1lbnQgYm9keVxuZG9jdW1lbnQuYm9keS5hcHBlbmRDaGlsZChsaWdodGJveCk7XG5cbi8vIEZ1bmN0aW9uIHRvIG9wZW4gdGhlIGxpZ2h0Ym94XG5mdW5jdGlvbiBvcGVuTGlnaHRib3goZXZlbnQpIHtcbiAgLy8gUHJldmVudCB0aGUgZGVmYXVsdCBjbGljayBiZWhhdmlvciAoZS5nLiwgZm9sbG93aW5nIGxpbmtzKVxuICBldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuXG4gIGxldCBsYXJnZXN0U3JjID0gdGhpcy5nZXRBdHRyaWJ1dGUoXCJzcmNcIik7XG4gIGNvbnN0IHNyY3NldCA9IHRoaXMuZ2V0QXR0cmlidXRlKFwic3Jjc2V0XCIpO1xuICBpZiAoc3Jjc2V0KSB7XG4gICAgLy8gUGFyc2Ugc3Jjc2V0IGFuZCBmaW5kIHRoZSBsYXJnZXN0IHdpZHRoXG4gICAgbGV0IG1heFdpZHRoID0gMDtcbiAgICBzcmNzZXQuc3BsaXQoJywnKS5mb3JFYWNoKGVudHJ5ID0+IHtcbiAgICAgIGNvbnN0IFt1cmwsIHdpZHRoXSA9IGVudHJ5LnRyaW0oKS5zcGxpdCgnICcpO1xuICAgICAgaWYgKHdpZHRoICYmIHdpZHRoLmVuZHNXaXRoKCd3JykpIHtcbiAgICAgICAgY29uc3QgdyA9IHBhcnNlSW50KHdpZHRoLCAxMCk7XG4gICAgICAgIGlmICh3ID4gbWF4V2lkdGgpIHtcbiAgICAgICAgICBtYXhXaWR0aCA9IHc7XG4gICAgICAgICAgbGFyZ2VzdFNyYyA9IHVybDtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgLy8gU2V0IHRoZSBpbWFnZSBzb3VyY2UgZm9yIHRoZSBsaWdodGJveFxuICBsaWdodGJveEltYWdlLnNyYyA9IGxhcmdlc3RTcmM7XG5cbiAgLy8gQWRkIHRoZSBcImxpZ2h0Ym94LW9wZW5cIiBjbGFzcyB0byB0aGUgbGlnaHRib3hcbiAgbGlnaHRib3guY2xhc3NMaXN0LmFkZChcImxpZ2h0Ym94LW9wZW5cIik7XG5cbiAgLy8gQ2hlY2sgaWYgdGhlcmUgaXMgYSBmaWdjYXB0aW9uIGVsZW1lbnQgaW4gdGhlIGxpZ2h0Ym94XG4gIHZhciBleGlzdGluZ0ZpZ2NhcHRpb24gPSBsaWdodGJveC5xdWVyeVNlbGVjdG9yKFwiZmlnY2FwdGlvblwiKTtcblxuICAvLyBHZXQgdGhlIGZpZ2NhcHRpb24gb2YgdGhlIGNsaWNrZWQgaW1hZ2VcbiAgdmFyIGNsaWNrZWRGaWdjYXB0aW9uID0gdGhpcy5uZXh0RWxlbWVudFNpYmxpbmc7XG5cbiAgLy8gSWYgYW4gZXhpc3RpbmcgZmlnY2FwdGlvbiBpcyBmb3VuZCwgcmVwbGFjZSBpdCB3aXRoIHRoZSBjbGlja2VkRmlnY2FwdGlvblxuICBpZiAoZXhpc3RpbmdGaWdjYXB0aW9uKSB7XG4gICAgZXhpc3RpbmdGaWdjYXB0aW9uLnBhcmVudE5vZGUucmVtb3ZlQ2hpbGQoZXhpc3RpbmdGaWdjYXB0aW9uKTtcbiAgfVxuXG4gIC8vIENsb25lIGFuZCBhcHBlbmQgdGhlIGNsaWNrZWRGaWdjYXB0aW9uIGVsZW1lbnQgdG8gdGhlIGxpZ2h0Ym94XG4gIGlmIChjbGlja2VkRmlnY2FwdGlvbiAmJiBjbGlja2VkRmlnY2FwdGlvbi50YWdOYW1lID09PSBcIkZJR0NBUFRJT05cIikge1xuICAgIHZhciBjbG9uZWRGaWdjYXB0aW9uID0gY2xpY2tlZEZpZ2NhcHRpb24uY2xvbmVOb2RlKHRydWUpO1xuICAgIGNsb25lZEZpZ2NhcHRpb24uc2V0QXR0cmlidXRlKFwiY2xhc3NcIiwgXCJsaWdodGJveC1jYXB0aW9uXCIpO1xuICAgIGxpZ2h0Ym94LmFwcGVuZENoaWxkKGNsb25lZEZpZ2NhcHRpb24pO1xuICB9XG5cbiAgLy8gQWRkIGEgY2xpY2sgZXZlbnQgbGlzdGVuZXIgdG8gdGhlIGxpZ2h0Ym94IGJhY2tncm91bmQgdG8gY2xvc2UgaXRcbiAgbGlnaHRib3guYWRkRXZlbnRMaXN0ZW5lcihcImNsaWNrXCIsIGNsb3NlTGlnaHRib3gpO1xufVxuXG4vLyBGdW5jdGlvbiB0byBjbG9zZSB0aGUgbGlnaHRib3hcbmZ1bmN0aW9uIGNsb3NlTGlnaHRib3goKSB7XG4gIC8vIFJlbW92ZSB0aGUgXCJsaWdodGJveC1vcGVuXCIgY2xhc3MgZnJvbSB0aGUgbGlnaHRib3hcbiAgbGlnaHRib3guY2xhc3NMaXN0LnJlbW92ZShcImxpZ2h0Ym94LW9wZW5cIik7XG5cbiAgLy8gUmVtb3ZlIHRoZSBjbGljayBldmVudCBsaXN0ZW5lciB0byBhdm9pZCBtdWx0aXBsZSBiaW5kaW5nc1xuICBsaWdodGJveC5yZW1vdmVFdmVudExpc3RlbmVyKFwiY2xpY2tcIiwgY2xvc2VMaWdodGJveCk7XG59XG5cbi8vIEZ1bmN0aW9uIHRvIGhhbmRsZSB0aGUgRXNjYXBlIGtleSBwcmVzc1xuZnVuY3Rpb24gaGFuZGxlRXNjYXBlS2V5KGV2ZW50KSB7XG4gIGlmIChldmVudC5rZXkgPT09IFwiRXNjYXBlXCIpIHtcbiAgICBjbG9zZUxpZ2h0Ym94KCk7XG4gIH1cbn1cblxuLy8gQXR0YWNoIGNsaWNrIGV2ZW50IGhhbmRsZXIgdG8gdGhlIGNsb3NlIGJ1dHRvblxuY2xvc2VCdXR0b24uYWRkRXZlbnRMaXN0ZW5lcihcImNsaWNrXCIsIGNsb3NlTGlnaHRib3gpO1xuXG4vLyBBdHRhY2ggdGhlIGtleWRvd24gZXZlbnQgbGlzdGVuZXIgdG8gdGhlIGRvY3VtZW50XG5kb2N1bWVudC5hZGRFdmVudExpc3RlbmVyKFwia2V5ZG93blwiLCBoYW5kbGVFc2NhcGVLZXkpO1xuIiwiLyoqXG4gKiBFbmhhbmNlIGZvb3Rub3RlIGxpbmtzIHdpdGggcHJvcGVyIGFjY2Vzc2liaWxpdHkgYXR0cmlidXRlc1xuICogXG4gKiBUaGlzIGNvbXBvbmVudCBhZGRzIGFjY2Vzc2liaWxpdHkgaW1wcm92ZW1lbnRzIHRvIGZvb3Rub3RlcyBnZW5lcmF0ZWQgYnlcbiAqIHRoZSBGb290bm90ZXMgTWFkZSBFYXN5IHBsdWdpbiAoaHR0cHM6Ly9kaXZpYmFua3MuaW8vd29yZHByZXNzLXBsdWdpbnMvZm9vdG5vdGVzLW1hZGUtZWFzeS8pLlxuICogSXQgYWRkcyBhcHByb3ByaWF0ZSBhcmlhLWxhYmVscyB0byBmb290bm90ZSBsaW5rcyB0aGF0IG9wZW4gaW4gbmV3IHRhYnMgdG8gbWVldCBXQ0FHIHJlcXVpcmVtZW50cy5cbiAqL1xuY29uc3QgZW5oYW5jZUZvb3Rub3RlQWNjZXNzaWJpbGl0eSA9ICgpID0+IHtcbiAgICAvLyBIYW5kbGUgZm9vdG5vdGUgcmVmZXJlbmNlIGxpbmtzICh0aGUgb25lcyBpbiB0aGUgY29udGVudCB0aGF0IHBvaW50IHRvIGZvb3Rub3RlcylcbiAgICBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsKCcuZm9vdG5vdGUnKS5mb3JFYWNoKGZvb3Rub3RlID0+IHtcbiAgICAgICAgY29uc3QgbGluayA9IGZvb3Rub3RlLnF1ZXJ5U2VsZWN0b3IoJ2EnKTtcbiAgICAgICAgaWYgKGxpbmsgJiYgbGluay5nZXRBdHRyaWJ1dGUoJ3RhcmdldCcpID09PSAnX2JsYW5rJykge1xuICAgICAgICAgICAgLy8gQWRkIGFyaWEtbGFiZWwgdG8gaW5mb3JtIHNjcmVlbiByZWFkZXJzIHRoaXMgb3BlbnMgaW4gbmV3IHRhYlxuICAgICAgICAgICAgY29uc3QgZXhpc3RpbmdUZXh0ID0gbGluay50ZXh0Q29udGVudCB8fCAnJztcbiAgICAgICAgICAgIGxpbmsuc2V0QXR0cmlidXRlKCdhcmlhLWxhYmVsJywgYCR7ZXhpc3RpbmdUZXh0fSAob3BlbnMgaW4gbmV3IHRhYilgKTtcbiAgICAgICAgfVxuICAgIH0pO1xuXG4gICAgLy8gSGFuZGxlIGZvb3Rub3RlIGJhY2sgbGlua3MgKHRoZSBvbmVzIGF0IGJvdHRvbSB0aGF0IHBvaW50IGJhY2sgdG8gY29udGVudClcbiAgICBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsKCcuZm9vdG5vdGUtYmFjay1saW5rLXdyYXBwZXIgYScpLmZvckVhY2goYmFja2xpbmsgPT4ge1xuICAgICAgICBpZiAoYmFja2xpbmsuZ2V0QXR0cmlidXRlKCd0YXJnZXQnKSA9PT0gJ19ibGFuaycpIHtcbiAgICAgICAgICAgIGJhY2tsaW5rLnNldEF0dHJpYnV0ZSgnYXJpYS1sYWJlbCcsICdSZXR1cm4gdG8gY29udGVudCAob3BlbnMgaW4gbmV3IHRhYiknKTtcbiAgICAgICAgfVxuICAgIH0pO1xufTtcblxuLy8gUnVuIGVuaGFuY2VtZW50IHdoZW4gRE9NIGlzIHJlYWR5XG5kb2N1bWVudC5hZGRFdmVudExpc3RlbmVyKCdET01Db250ZW50TG9hZGVkJywgZW5oYW5jZUZvb3Rub3RlQWNjZXNzaWJpbGl0eSk7XG5cbi8vIEV4cG9ydCBmb3IgdXNlIGluIGFwcC5qc1xubW9kdWxlLmV4cG9ydHMgPSBlbmhhbmNlRm9vdG5vdGVBY2Nlc3NpYmlsaXR5OyAiLCIvKipcbiAqIEhhbmRsZXMgdGhlIG1haW4gbmF2aWdhdGlvbiBmdW5jdGlvbmFsaXR5IGluY2x1ZGluZzpcbiAqIC0gTW9iaWxlIG1lbnUgdG9nZ2xlXG4gKiAtIERyb3Bkb3duIG1lbnVzXG4gKiAtIENsaWNrIG91dHNpZGUgdG8gY2xvc2VcbiAqL1xuXG5sZXQgbmF2YmFyVG9nZ2xlciA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoXCIubmF2YmFyLXRvZ2dsZXJcIik7XG5sZXQgbmF2YmFyRHJvcGRvd24gPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKFwiI25hdmJhck5hdkRyb3Bkb3duXCIpO1xuXG4vLyBPbmx5IHJ1biB3aGVuIG5hdiBlbGVtZW50cyBleGlzdCAoc2tpcCBpbiB3cC1hZG1pbiBldGMuKVxuaWYgKG5hdmJhclRvZ2dsZXIgJiYgbmF2YmFyRHJvcGRvd24pIHtcbiAgY29uc3QgaXNNb2JpbGVNZW51ID0gKCkgPT4gd2luZG93Lm1hdGNoTWVkaWEoXCIobWF4LXdpZHRoOiAxMTk5cHgpXCIpLm1hdGNoZXM7XG5cbiAgY29uc3Qgc2V0TW9iaWxlTWVudVN0YXRlID0gKGlzT3BlbikgPT4ge1xuICAgIG5hdmJhckRyb3Bkb3duLmNsYXNzTGlzdC50b2dnbGUoXCJzaG93XCIsIGlzT3Blbik7XG4gICAgbmF2YmFyVG9nZ2xlci5jbGFzc0xpc3QudG9nZ2xlKFwiaXMtb3BlblwiLCBpc09wZW4pO1xuICAgIG5hdmJhclRvZ2dsZXIuc2V0QXR0cmlidXRlKFwiYXJpYS1leHBhbmRlZFwiLCBpc09wZW4gPyBcInRydWVcIiA6IFwiZmFsc2VcIik7XG4gICAgbmF2YmFyRHJvcGRvd24uc2V0QXR0cmlidXRlKFwiYXJpYS1oaWRkZW5cIiwgaXNPcGVuID8gXCJmYWxzZVwiIDogXCJ0cnVlXCIpO1xuICAgIGlmIChpc09wZW4pIHtcbiAgICAgIG5hdmJhckRyb3Bkb3duLnJlbW92ZUF0dHJpYnV0ZShcImluZXJ0XCIpO1xuICAgIH0gZWxzZSB7XG4gICAgICBuYXZiYXJEcm9wZG93bi5zZXRBdHRyaWJ1dGUoXCJpbmVydFwiLCBcIlwiKTtcbiAgICB9XG4gIH07XG5cbiAgY29uc3Qgc3luY01lbnVTdGF0ZSA9ICgpID0+IHtcbiAgICBpZiAoIWlzTW9iaWxlTWVudSgpKSB7XG4gICAgICBuYXZiYXJEcm9wZG93bi5yZW1vdmVBdHRyaWJ1dGUoXCJhcmlhLWhpZGRlblwiKTtcbiAgICAgIG5hdmJhckRyb3Bkb3duLnJlbW92ZUF0dHJpYnV0ZShcImluZXJ0XCIpO1xuICAgICAgbmF2YmFyVG9nZ2xlci5zZXRBdHRyaWJ1dGUoXCJhcmlhLWV4cGFuZGVkXCIsIFwiZmFsc2VcIik7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHNldE1vYmlsZU1lbnVTdGF0ZShuYXZiYXJEcm9wZG93bi5jbGFzc0xpc3QuY29udGFpbnMoXCJzaG93XCIpKTtcbiAgfTtcblxuICBzeW5jTWVudVN0YXRlKCk7XG4gIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKFwicmVzaXplXCIsIHN5bmNNZW51U3RhdGUpO1xuXG4gIC8vIE1vYmlsZSBtZW51IHRvZ2dsZVxuICBuYXZiYXJUb2dnbGVyLmFkZEV2ZW50TGlzdGVuZXIoXCJjbGlja1wiLCBmdW5jdGlvbiAoKSB7XG4gICAgaWYgKCFpc01vYmlsZU1lbnUoKSkgcmV0dXJuO1xuICAgIGNvbnN0IGlzT3BlbiA9IG5hdmJhckRyb3Bkb3duLmNsYXNzTGlzdC5jb250YWlucyhcInNob3dcIik7XG4gICAgc2V0TW9iaWxlTWVudVN0YXRlKCFpc09wZW4pO1xuICB9KTtcblxuICAvKipcbiAgICogSGVscGVyIGZ1bmN0aW9uIHRvIGFkZCBldmVudCBsaXN0ZW5lcnMgdG8gbXVsdGlwbGUgZWxlbWVudHNcbiAgICogQHBhcmFtIHtzdHJpbmd9IGNsYXNzTmFtZSAtIENTUyBjbGFzcyB0byB0YXJnZXRcbiAgICogQHBhcmFtIHtzdHJpbmd9IGV2ZW50IC0gRXZlbnQgdHlwZSB0byBsaXN0ZW4gZm9yXG4gICAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIC0gQ2FsbGJhY2sgZnVuY3Rpb25cbiAgICovXG4gIGZ1bmN0aW9uIGdldFRvZ2dsZXJJZChjbGFzc05hbWUsIGV2ZW50LCBmbikge1xuICAgIGxldCBsaXN0ID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbChjbGFzc05hbWUpO1xuICAgIGZvciAobGV0IGkgPSAwLCBsZW4gPSBsaXN0Lmxlbmd0aDsgaSA8IGxlbjsgaSsrKSB7XG4gICAgICBsaXN0W2ldLmFkZEV2ZW50TGlzdGVuZXIoZXZlbnQsIGZuLCBmYWxzZSk7XG4gICAgfVxuICB9XG5cbiAgbGV0IGRyb3Bkb3duTWVudXMgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsKFwiLmRyb3Bkb3duLW1lbnVcIik7XG4gIGxldCBkcm9wZG93blRvZ2dsZXJzID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbChcIi5kcm9wZG93bi10b2dnbGVcIik7XG5cbiAgLyoqXG4gICAqIENsb3NlcyBhbGwgb3BlbiBkcm9wZG93biBtZW51c1xuICAgKi9cbiAgZnVuY3Rpb24gY2xvc2VNZW51cygpIHtcbiAgICBmb3IgKGxldCBqID0gMDsgaiA8IGRyb3Bkb3duTWVudXMubGVuZ3RoOyBqKyspIHtcbiAgICAgIGRyb3Bkb3duTWVudXNbal0uY2xhc3NMaXN0LnJlbW92ZShcInNob3dcIik7XG4gICAgfVxuICAgIGZvciAobGV0IGsgPSAwOyBrIDwgZHJvcGRvd25Ub2dnbGVycy5sZW5ndGg7IGsrKykge1xuICAgICAgZHJvcGRvd25Ub2dnbGVyc1trXS5jbGFzc0xpc3QucmVtb3ZlKFwic2hvd1wiKTtcbiAgICAgIGRyb3Bkb3duVG9nZ2xlcnNba10uc2V0QXR0cmlidXRlKFwiYXJpYS1leHBhbmRlZFwiLCBcImZhbHNlXCIpO1xuICAgIH1cbiAgfVxuXG4gIC8qKlxuICAgKiBUb2dnbGVzIGRyb3Bkb3duIG1lbnUgdmlzaWJpbGl0eVxuICAgKiBAcGFyYW0ge0V2ZW50fSBlIC0gQ2xpY2sgZXZlbnRcbiAgICovXG4gIGZ1bmN0aW9uIHRvZ2dsZURyb3Bkb3duKGUpIHtcbiAgICBsZXQgaXNPcGVuID0gdGhpcy5jbGFzc0xpc3QuY29udGFpbnMoXCJzaG93XCIpO1xuXG4gICAgaWYgKCFpc09wZW4pIHtcbiAgICAgIGNsb3NlTWVudXMoKTtcbiAgICAgIGRvY3VtZW50XG4gICAgICAgIC5xdWVyeVNlbGVjdG9yKGBbYXJpYS1sYWJlbGxlZGJ5PSR7dGhpcy5pZH1dYClcbiAgICAgICAgLmNsYXNzTGlzdC5hZGQoXCJzaG93XCIpO1xuICAgICAgdGhpcy5jbGFzc0xpc3QuYWRkKFwic2hvd1wiKTtcbiAgICAgIHRoaXMuc2V0QXR0cmlidXRlKFwiYXJpYS1leHBhbmRlZFwiLCBcInRydWVcIik7XG4gICAgfSBlbHNlIGlmIChpc09wZW4pIHtcbiAgICAgIGNsb3NlTWVudXMoKTtcbiAgICB9XG5cbiAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gIH1cblxuICBnZXRUb2dnbGVySWQoXCIuZHJvcGRvd24tdG9nZ2xlXCIsIFwiY2xpY2tcIiwgdG9nZ2xlRHJvcGRvd24pO1xuXG4gIGxldCBuYXZiYXIgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKFwiLm5hdmJhclwiKTtcblxuICBuYXZiYXIuYWRkRXZlbnRMaXN0ZW5lcihcImZvY3Vzb3V0XCIsIGZ1bmN0aW9uICgpIHtcbiAgICB3aW5kb3cub25jbGljayA9IGZ1bmN0aW9uIChldmVudCkge1xuICAgICAgaWYgKGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoXCIubmF2YmFyXCIpLmNvbnRhaW5zKGV2ZW50LnRhcmdldCkpIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgY2xvc2VNZW51cygpO1xuICAgICAgfVxuICAgIH07XG4gIH0pO1xuXG4gIC8vIENsb3NlIG1vYmlsZSBtZW51IHdoZW4gY2xpY2tpbmcgb3V0c2lkZVxuICBkb2N1bWVudC5hZGRFdmVudExpc3RlbmVyKFwiY2xpY2tcIiwgZnVuY3Rpb24oZXZlbnQpIHtcbiAgICBpZiAoIW5hdmJhci5jb250YWlucyhldmVudC50YXJnZXQpICYmICFuYXZiYXJEcm9wZG93bi5jb250YWlucyhldmVudC50YXJnZXQpKSB7XG4gICAgICBjbG9zZU1vYmlsZU1lbnUoKTtcbiAgICB9XG4gIH0pO1xuXG4gIC8qKlxuICAgKiBDbG9zZXMgdGhlIG1vYmlsZSBtZW51IGFuZCByZXNldHMgaXRzIHN0YXRlXG4gICAqL1xuICBmdW5jdGlvbiBjbG9zZU1vYmlsZU1lbnUoKSB7XG4gICAgaWYgKCFpc01vYmlsZU1lbnUoKSkgcmV0dXJuO1xuICAgIHNldE1vYmlsZU1lbnVTdGF0ZShmYWxzZSk7XG4gIH1cbn1cbiIsImNvbnN0IHRlYW1GaWx0ZXJzID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcihcIi5maWx0ZXItLXRlYW0tbWVudVwiKTtcblxuLy8gU2hvdyBvciBoaWRlIHRoZSBwYXN0LWludGVybnMgbGlzdCBmb3IgYSBnaXZlbiBzbHVnIChlLmcuIFwiYWx1bW5pXCIpLlxuZnVuY3Rpb24gdG9nZ2xlU2VtZXN0ZXIoYXJnKSB7XG4gIGNvbnN0IGNsYXNzX25hbWVfMSA9IFwicGFzdC1pbnRlcm5zLXRpdGxlX19cIiArIGFyZztcbiAgY29uc3QgY2xhc3NfbmFtZV8yID0gXCJwYXN0LWludGVybnMtbGlzdF9fXCIgKyBhcmc7XG5cbiAgY29uc3QgdGl0bGUgPSBkb2N1bWVudC5nZXRFbGVtZW50c0J5Q2xhc3NOYW1lKGNsYXNzX25hbWVfMSk7XG4gIGNvbnN0IGNvbnRlbnQgPSBkb2N1bWVudC5nZXRFbGVtZW50c0J5Q2xhc3NOYW1lKGNsYXNzX25hbWVfMik7XG5cbiAgaWYgKCF0aXRsZVswXSB8fCAhY29udGVudFswXSkge1xuICAgIHJldHVybjtcbiAgfVxuXG4gIHZhciB4ID0gdGl0bGVbMF0uZ2V0QXR0cmlidXRlKFwiYXJpYS1leHBhbmRlZFwiKTtcbiAgdmFyIHkgPSBjb250ZW50WzBdLmdldEF0dHJpYnV0ZShcImFyaWEtaGlkZGVuXCIpO1xuXG4gIGlmICh4ID09IFwidHJ1ZVwiKSB7XG4gICAgeCA9IFwiZmFsc2VcIjtcbiAgICB5ID0gXCJ0cnVlXCI7XG4gICAgY29udGVudFswXS5zdHlsZS52aXNpYmlsaXR5ID0gXCJoaWRkZW5cIjtcbiAgICBjb250ZW50WzBdLnN0eWxlLm1hcmdpblRvcCA9IFwiMHB4XCI7XG4gICAgY29udGVudFswXS5zdHlsZS5tYXJnaW5Cb3R0b20gPSBcIjBweFwiO1xuICAgIGNvbnRlbnRbMF0uc3R5bGUubWF4SGVpZ2h0ID0gMDtcbiAgICBjb250ZW50WzBdLnN0eWxlLm92ZXJmbG93ID0gXCJoaWRkZW5cIjtcbiAgfSBlbHNlIHtcbiAgICB4ID0gXCJ0cnVlXCI7XG4gICAgeSA9IFwiZmFsc2VcIjtcbiAgICBjb250ZW50WzBdLnN0eWxlLnZpc2liaWxpdHkgPSBcInZpc2libGVcIjtcbiAgICBjb250ZW50WzBdLnN0eWxlLm1hcmdpblRvcCA9IFwiMjBweFwiO1xuICAgIGNvbnRlbnRbMF0uc3R5bGUubWFyZ2luQm90dG9tID0gXCIyMHB4XCI7XG4gICAgY29udGVudFswXS5zdHlsZS5tYXhIZWlnaHQgPSAxMDAgKyBcIiVcIjtcbiAgICBjb250ZW50WzBdLnN0eWxlLm92ZXJmbG93ID0gXCJhdXRvXCI7XG4gIH1cblxuICB0aXRsZVswXS5zZXRBdHRyaWJ1dGUoXCJhcmlhLWV4cGFuZGVkXCIsIHgpO1xuICBjb250ZW50WzBdLnNldEF0dHJpYnV0ZShcImFyaWEtaGlkZGVuXCIsIHkpO1xufVxuXG4vLyBGbGlwIHRoZSBhcnJvdyBvbiBhIHBhc3QtaW50ZXJucyB0aXRsZSBmb3IgdGhlIGdpdmVuIHNsdWcuXG5mdW5jdGlvbiBjaGFuZ2VBcnJvd0RpcmVjdGlvbihhcmcpIHtcbiAgY29uc3QgY2xhc3NfbmFtZSA9IFwicGFzdC1pbnRlcm5zLXRpdGxlX19cIiArIGFyZztcbiAgY29uc3QgdGl0bGUgPSBkb2N1bWVudC5nZXRFbGVtZW50c0J5Q2xhc3NOYW1lKGNsYXNzX25hbWUpO1xuICBpZiAoIXRpdGxlWzBdKSB7XG4gICAgcmV0dXJuO1xuICB9XG4gIHZhciB4ID0gdGl0bGVbMF0uZ2V0QXR0cmlidXRlKFwiYXJpYS1leHBhbmRlZFwiKTtcbiAgaWYgKHggPT0gXCJ0cnVlXCIpIHtcbiAgICB0aXRsZVswXS5zZXRBdHRyaWJ1dGUoXCJkYXRhLXRvZ2dsZS1hcnJvd1wiLCBcIlxcdTI1YmNcIik7XG4gIH0gZWxzZSB7XG4gICAgdGl0bGVbMF0uc2V0QXR0cmlidXRlKFwiZGF0YS10b2dnbGUtYXJyb3dcIiwgXCJcXHUyNWJhXCIpO1xuICB9XG59XG5cbi8vIEJpbmQgZXZlcnkgcGFzdC1pbnRlcm5zIHRpdGxlIG9uIHRoZSBwYWdlOyBzbHVnIGNvbWVzIGZyb20gcGFzdC1pbnRlcm5zLXRpdGxlX197c2x1Z30uXG5kb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsKFwiLnBhc3QtaW50ZXJucy10aXRsZVwiKS5mb3JFYWNoKGZ1bmN0aW9uICh0aXRsZUVsZW1lbnQpIHtcbiAgY29uc3Qgc2x1Z0NsYXNzID0gQXJyYXkuZnJvbSh0aXRsZUVsZW1lbnQuY2xhc3NMaXN0KS5maW5kKGZ1bmN0aW9uIChjbGFzc05hbWUpIHtcbiAgICByZXR1cm4gY2xhc3NOYW1lLmluZGV4T2YoXCJwYXN0LWludGVybnMtdGl0bGVfX1wiKSA9PT0gMDtcbiAgfSk7XG4gIGlmICghc2x1Z0NsYXNzKSB7XG4gICAgcmV0dXJuO1xuICB9XG4gIGNvbnN0IHNlbWVzdGVyID0gc2x1Z0NsYXNzLnJlcGxhY2UoXCJwYXN0LWludGVybnMtdGl0bGVfX1wiLCBcIlwiKTtcblxuICB0aXRsZUVsZW1lbnQuYWRkRXZlbnRMaXN0ZW5lcihcbiAgICBcImNsaWNrXCIsXG4gICAgZnVuY3Rpb24gKCkge1xuICAgICAgdG9nZ2xlU2VtZXN0ZXIoc2VtZXN0ZXIpO1xuICAgICAgY2hhbmdlQXJyb3dEaXJlY3Rpb24oc2VtZXN0ZXIpO1xuICAgIH0sXG4gICAgZmFsc2UsXG4gICk7XG4gIHRpdGxlRWxlbWVudC5hZGRFdmVudExpc3RlbmVyKFxuICAgIFwia2V5ZG93blwiLFxuICAgIGZ1bmN0aW9uIChlKSB7XG4gICAgICBpZiAoZS5rZXkgPT09IFwiRW50ZXJcIiB8fCBlLmtleSA9PT0gXCIgXCIpIHtcbiAgICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICB0b2dnbGVTZW1lc3RlcihzZW1lc3Rlcik7XG4gICAgICAgIGNoYW5nZUFycm93RGlyZWN0aW9uKHNlbWVzdGVyKTtcbiAgICAgIH1cbiAgICB9LFxuICAgIGZhbHNlLFxuICApO1xufSk7XG5cbi8vIE1vZGFsIHBhdXNlIHZpZGVvXG5qUXVlcnkoZnVuY3Rpb24gKCkge1xuICBqUXVlcnkoXCJhW2RhdGEtbW9kYWxdXCIpLm9uKFwiY2xpY2tcIiwgZnVuY3Rpb24gKCkge1xuICAgIGpRdWVyeShqUXVlcnkodGhpcykuZGF0YShcIm1vZGFsXCIpKS5tb2RhbCgpO1xuICAgIGpRdWVyeShcIi5jdXJyZW50LCAuY2xvc2UtbW9kYWxcIikub24oXCJjbGlja1wiLCBmdW5jdGlvbiAoZXZlbnQpIHtcbiAgICAgIGpRdWVyeShcInZpZGVvXCIpLmVhY2goZnVuY3Rpb24gKGluZGV4KSB7XG4gICAgICAgIGpRdWVyeSh0aGlzKS5nZXQoMCkucGF1c2UoKTtcbiAgICAgIH0pO1xuICAgIH0pO1xuICAgIGpRdWVyeShkb2N1bWVudCkub24oXCJrZXl1cFwiLCBmdW5jdGlvbiAoZXZlbnQpIHtcbiAgICAgIGlmIChldmVudC5rZXkgPT0gXCJFc2NhcGVcIikge1xuICAgICAgICBqUXVlcnkoXCJ2aWRlb1wiKS5lYWNoKGZ1bmN0aW9uIChpbmRleCkge1xuICAgICAgICAgIGpRdWVyeSh0aGlzKS5nZXQoMCkucGF1c2UoKTtcbiAgICAgICAgfSk7XG4gICAgICB9XG4gICAgfSk7XG4gICAgcmV0dXJuIGZhbHNlO1xuICB9KTtcbn0pO1xuXG5pZiAodGVhbUZpbHRlcnMpIHtcbiAgY29uc3QgYm9hcmRJdGVtID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcihcIi5maWx0ZXJfX2l0ZW0tLWJvYXJkXCIpO1xuICBjb25zdCB0ZWFtQ2F0ZWdvcmllcyA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoXCIuZmlsdGVycy0tdGVhbS1tZW51XCIpO1xuICB0ZWFtQ2F0ZWdvcmllcy5yZW1vdmVDaGlsZChib2FyZEl0ZW0pO1xuICB0ZWFtQ2F0ZWdvcmllcy5hcHBlbmRDaGlsZChib2FyZEl0ZW0pO1xufVxuIiwiLyoqXG4gKiBIYW5kbGVzIHRoZSBtb2JpbGUgc2lkZWJhciBmdW5jdGlvbmFsaXR5IGluY2x1ZGluZzpcbiAqIC0gVG9nZ2xlIHNpZGViYXIgdmlzaWJpbGl0eVxuICogLSBPdmVybGF5IG1hbmFnZW1lbnRcbiAqIC0gQ2xpY2sgb3V0c2lkZSB0byBjbG9zZVxuICovXG5kb2N1bWVudC5hZGRFdmVudExpc3RlbmVyKCdET01Db250ZW50TG9hZGVkJywgZnVuY3Rpb24oKSB7XG4gIGNvbnN0IGZpbHRlclRvZ2dsZSA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoJy5maWx0ZXJfX3RvZ2dsZScpO1xuICBjb25zdCBzaWRlYmFyID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcignLmFyY2hpdmVfX3NpZGViYXInKTtcbiAgY29uc3QgY2xvc2VCdG4gPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKCcuZmlsdGVyX19jbG9zZScpO1xuICBjb25zdCBvdmVybGF5ID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcignLnNpZGViYXItb3ZlcmxheScpO1xuXG4gIGlmIChmaWx0ZXJUb2dnbGUgJiYgc2lkZWJhcikge1xuICAgIGNvbnN0IGlzTW9iaWxlU2lkZWJhciA9ICgpID0+IHdpbmRvdy5tYXRjaE1lZGlhKCcobWF4LXdpZHRoOiA3OTlweCknKS5tYXRjaGVzO1xuICAgIGNvbnN0IHNldFNpZGViYXJTdGF0ZSA9IChpc09wZW4pID0+IHtcbiAgICAgIHNpZGViYXIuY2xhc3NMaXN0LnRvZ2dsZSgnaXMtb3BlbicsIGlzT3Blbik7XG4gICAgICBzaWRlYmFyLnNldEF0dHJpYnV0ZSgnYXJpYS1oaWRkZW4nLCBpc09wZW4gPyAnZmFsc2UnIDogJ3RydWUnKTtcbiAgICAgIGlmIChpc09wZW4pIHtcbiAgICAgICAgc2lkZWJhci5yZW1vdmVBdHRyaWJ1dGUoJ2luZXJ0Jyk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBzaWRlYmFyLnNldEF0dHJpYnV0ZSgnaW5lcnQnLCAnJyk7XG4gICAgICB9XG4gICAgICBmaWx0ZXJUb2dnbGUuc2V0QXR0cmlidXRlKCdhcmlhLWV4cGFuZGVkJywgaXNPcGVuID8gJ3RydWUnIDogJ2ZhbHNlJyk7XG4gICAgICBpZiAob3ZlcmxheSkgb3ZlcmxheS5jbGFzc0xpc3QudG9nZ2xlKCdpcy12aXNpYmxlJywgaXNPcGVuKTtcbiAgICB9O1xuXG4gICAgY29uc3Qgc3luY1NpZGViYXJTdGF0ZSA9ICgpID0+IHtcbiAgICAgIGlmICghaXNNb2JpbGVTaWRlYmFyKCkpIHtcbiAgICAgICAgc2lkZWJhci5yZW1vdmVBdHRyaWJ1dGUoJ2FyaWEtaGlkZGVuJyk7XG4gICAgICAgIHNpZGViYXIucmVtb3ZlQXR0cmlidXRlKCdpbmVydCcpO1xuICAgICAgICBzaWRlYmFyLmNsYXNzTGlzdC5yZW1vdmUoJ2lzLW9wZW4nKTtcbiAgICAgICAgZmlsdGVyVG9nZ2xlLnNldEF0dHJpYnV0ZSgnYXJpYS1leHBhbmRlZCcsICdmYWxzZScpO1xuICAgICAgICBpZiAob3ZlcmxheSkgb3ZlcmxheS5jbGFzc0xpc3QucmVtb3ZlKCdpcy12aXNpYmxlJyk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIHNldFNpZGViYXJTdGF0ZShzaWRlYmFyLmNsYXNzTGlzdC5jb250YWlucygnaXMtb3BlbicpKTtcbiAgICB9O1xuXG4gICAgc3luY1NpZGViYXJTdGF0ZSgpO1xuICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdyZXNpemUnLCBzeW5jU2lkZWJhclN0YXRlKTtcbiAgICBmaWx0ZXJUb2dnbGUuc3R5bGUuZGlzcGxheSA9ICdmbGV4JztcbiAgICBmaWx0ZXJUb2dnbGUuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCBmdW5jdGlvbigpIHtcbiAgICAgIGlmICghaXNNb2JpbGVTaWRlYmFyKCkpIHJldHVybjtcbiAgICAgIGNvbnN0IGlzT3BlbiA9IHNpZGViYXIuY2xhc3NMaXN0LmNvbnRhaW5zKCdpcy1vcGVuJyk7XG4gICAgICBzZXRTaWRlYmFyU3RhdGUoIWlzT3Blbik7XG4gICAgfSk7XG4gIH1cblxuICBpZiAoY2xvc2VCdG4gJiYgc2lkZWJhciAmJiBmaWx0ZXJUb2dnbGUpIHtcbiAgICBjbG9zZUJ0bi5zdHlsZS5kaXNwbGF5ID0gJ2Jsb2NrJztcbiAgICBjbG9zZUJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIGZ1bmN0aW9uKCkge1xuICAgICAgc2lkZWJhci5jbGFzc0xpc3QucmVtb3ZlKCdpcy1vcGVuJyk7XG4gICAgICBzaWRlYmFyLnNldEF0dHJpYnV0ZSgnYXJpYS1oaWRkZW4nLCAndHJ1ZScpO1xuICAgICAgc2lkZWJhci5zZXRBdHRyaWJ1dGUoJ2luZXJ0JywgJycpO1xuICAgICAgZmlsdGVyVG9nZ2xlLnNldEF0dHJpYnV0ZSgnYXJpYS1leHBhbmRlZCcsICdmYWxzZScpO1xuICAgICAgaWYgKG92ZXJsYXkpIG92ZXJsYXkuY2xhc3NMaXN0LnJlbW92ZSgnaXMtdmlzaWJsZScpO1xuICAgIH0pO1xuICB9XG5cbiAgLy8gQ2xvc2Ugc2lkZWJhciB3aGVuIGNsaWNraW5nIG91dHNpZGVcbiAgZG9jdW1lbnQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCBmdW5jdGlvbihlKSB7XG4gICAgaWYgKFxuICAgICAgc2lkZWJhciAmJiBcbiAgICAgIHNpZGViYXIuY2xhc3NMaXN0LmNvbnRhaW5zKCdpcy1vcGVuJykgJiZcbiAgICAgICFzaWRlYmFyLmNvbnRhaW5zKGUudGFyZ2V0KSAmJlxuICAgICAgIWZpbHRlclRvZ2dsZS5jb250YWlucyhlLnRhcmdldClcbiAgICApIHtcbiAgICAgIHNpZGViYXIuY2xhc3NMaXN0LnJlbW92ZSgnaXMtb3BlbicpO1xuICAgICAgc2lkZWJhci5zZXRBdHRyaWJ1dGUoJ2FyaWEtaGlkZGVuJywgJ3RydWUnKTtcbiAgICAgIHNpZGViYXIuc2V0QXR0cmlidXRlKCdpbmVydCcsICcnKTtcbiAgICAgIGlmIChmaWx0ZXJUb2dnbGUpIGZpbHRlclRvZ2dsZS5zZXRBdHRyaWJ1dGUoJ2FyaWEtZXhwYW5kZWQnLCAnZmFsc2UnKTtcbiAgICAgIGlmIChvdmVybGF5KSBvdmVybGF5LmNsYXNzTGlzdC5yZW1vdmUoJ2lzLXZpc2libGUnKTtcbiAgICB9XG4gIH0pO1xufSk7XG4iLCJcbi8vIEFkZHMgZnVuY3Rpb25hbGl0eSB0byBhdXRvbWF0aWNhbGx5IGNvcHkgZW1iZWQgY29kZSB0byBrZXlib2FyZCBvbiBidXR0b24gY2xpY2tcbmlmIChkb2N1bWVudC5nZXRFbGVtZW50QnlJZChcImNvcHktZW1iZWQtY29kZVwiKSkge1xuXHRkb2N1bWVudC5nZXRFbGVtZW50QnlJZChcImNvcHktZW1iZWQtY29kZVwiKS5vbmNsaWNrID0gZnVuY3Rpb24gKGUpIHtcblx0XHQvLyBHZXQgcmVmZXJlbmNlIHRvIHRoZSBidXR0b24gd2UganVzdCBjbGlja2VkIGFuZCB0aGVuIGdpdmUgaXQgdGhlICdhY3RpdmUnIGNsYXNzIHRvIHNob3cgdGhlICdDT1BJRUQhJyB0ZXh0XG5cdFx0bGV0IGJ1dHRvbiA9IGUudGFyZ2V0O1xuXHRcdGJ1dHRvbi5jbGFzc0xpc3QuYWRkKFwiYWN0aXZlXCIpO1xuXHRcdC8vIEFmdGVyIDEgc2Vjb25kLCB3ZSB0YWtlIGF3YXkgdGhlIGFjdGl2ZSBjbGFzcyB0byBoaWRlIHRoZSB0ZXh0XG5cdFx0c2V0VGltZW91dCgoKSA9PiB7XG5cdFx0XHRidXR0b24uY2xhc3NMaXN0LnJlbW92ZShcImFjdGl2ZVwiKTtcblx0XHR9LCAxMDAwKTtcblx0XHQvLyBDYWxsIHRoZSBmdW5jdGlvbiB0aGF0IGFjdHVhbGx5IGNvcGllcyB0aGUgdGV4dCB0byB0aGUga2V5Ym9hcmRcblx0XHRjb3B5RW1iZWRDb2RlKCk7XG5cdH07XG59XG5cbmZ1bmN0aW9uIGNvcHlFbWJlZENvZGUoKSB7XG4gIC8vIEdldCBhIHJlZmVyZW5jZSB0byB0aGUgdGV4dGFyZWEgZWxlbWVudCB0aGF0IGhhcyB0aGUgZW1iZWQgY29kZSBpbiBpdFxuICBsZXQgY29kZVRleHQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChcImVtYmVkLWNvZGVcIik7XG4gIC8vIE1hbnVhbGx5IHNlbGVjdCB0aGUgY29kZSBhbmQgY29weSBpdCB0byBrZXlib2FyZFxuICBjb2RlVGV4dC5zZWxlY3QoKTtcbiAgZG9jdW1lbnQuZXhlY0NvbW1hbmQoXCJjb3B5XCIpO1xuICAvLyBDbGVhciBvdXIgc2VsZWN0aW9uIGFmdGVyIHdlIGNvcHkgaXRcbiAgd2luZG93LmdldFNlbGVjdGlvbigpLnJlbW92ZUFsbFJhbmdlcygpO1xufVxuXG4vKlxuXHRDb2RlIGZvciBtYWtpbmcgdGhlIHRpbWVsaW5lIGV2ZW50cyBhcHBlYXIvZGlzYXBwZWFyIG9uIHNjcm9sbCBvbiB0aGUgcXVpeiBjcmVhdG9yIGxhbmRpbmcgcGFnZVxuXHRDdXJycmVudGx5IGNvbW1lbnRlZCBvdXQgYmVjYXVzZSBpdCdzIHByZXR0eSBpbmVmZmljaWVudCBhbmQgZG9uJ3Qgd2FudCB0byBpbmNsdWRlIGl0IGluIHRoaXMgcmVsZWFzZS5cblx0SWYgSSBmaW5kIGEgYmV0dGVyIHdheSB0byBpbXBsZW1lbnQgaXRcblxuXHR3aW5kb3cub25zY3JvbGwgPSBmdW5jdGlvbigpIHt1cGRhdGVTY3JvbGwoKX07XG5cblx0ZnVuY3Rpb24gdXBkYXRlU2Nyb2xsKCkge1xuXHRcdHZhciBzdGFydEFuY2hvciA9IChkb2N1bWVudC5nZXRFbGVtZW50QnlJZChcInN0YXJ0QW5jaG9yXCIpLmdldEJvdW5kaW5nQ2xpZW50UmVjdCgpLnRvcCArIHdpbmRvd0hlaWdodCk7IC8vIEhlaWdodCBpbiBweCBvZiBzdGFydCBvZiBzY3JvbGxcblx0XHR2YXIgd2luZG93SGVpZ2h0ID0gd2luZG93LnNjcm9sbFk7XG5cdFx0dmFyIGN1ckhlaWdodCA9ICQoZG9jdW1lbnQpLnNjcm9sbFRvcCgpICsgKHdpbmRvd0hlaWdodCAvIDIpO1xuXHRcdHZhciBzY3JvbGxlZCA9IDA7XG5cblx0XHQvLyBTZXQgdmFycyB0byAxIGlmIHdlJ3ZlIHNjcm9sbGVkIHBhc3QsIDAgb3RoZXJ3aXNlXG5cdFx0dmFyIHN0ZXBPbmVBbmNob3IgPSBjdXJIZWlnaHQgPiAoZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoXCJzdGVwT25lQW5jaG9yXCIpLmdldEJvdW5kaW5nQ2xpZW50UmVjdCgpLnRvcCArIHdpbmRvd0hlaWdodCkgPyAxIDogMDtcblx0XHR2YXIgc3RlcFR3b0FuY2hvciA9IGN1ckhlaWdodCA+IChkb2N1bWVudC5nZXRFbGVtZW50QnlJZChcInN0ZXBUd29BbmNob3JcIikuZ2V0Qm91bmRpbmdDbGllbnRSZWN0KCkudG9wICsgd2luZG93SGVpZ2h0KSA/IDEgOiAwO1xuXHRcdHZhciBzdGVwVGhyZWVBbmNob3IgPSBjdXJIZWlnaHQgPiAoZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoXCJzdGVwVGhyZWVBbmNob3JcIikuZ2V0Qm91bmRpbmdDbGllbnRSZWN0KCkudG9wICsgd2luZG93SGVpZ2h0KSA/IDEgOiAwO1xuXG5cdFx0Ly8gVXBkYXRlIHRoZSBvcGFjdGl0eSBvZiB0aGUgaW1hZ2VzXG5cdFx0JChcIiNzdGVwT25lQW5jaG9yXCIpLmNzcyhcIm9wYWNpdHlcIiwgc3RlcE9uZUFuY2hvcik7XG5cdFx0JChcIiNzdGVwVHdvQW5jaG9yXCIpLmNzcyhcIm9wYWNpdHlcIiwgc3RlcFR3b0FuY2hvcik7XG5cdFx0JChcIiNzdGVwVGhyZWVBbmNob3JcIikuY3NzKFwib3BhY2l0eVwiLCBzdGVwVGhyZWVBbmNob3IpO1xuXG5cdFx0aWYgKGN1ckhlaWdodCA+IHN0YXJ0QW5jaG9yKXsgLy8gT25seSBjaGFuZ2UgdGhlIGhlaWdodCBpZiB3ZSd2ZSBzY3JvbGxlZCBwYXN0IGFuY2hyXG5cdFx0XHRzY3JvbGxlZCA9IGN1ckhlaWdodCAtIHN0YXJ0QW5jaG9yO1xuXHRcdH1cblxuXHRcdGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFwibXlCYXJcIikuc3R5bGUuaGVpZ2h0ID0gc2Nyb2xsZWQgKyBcInB4XCI7IC8vIENoYW5nZSB0aGUgaGVpZ2h0IG9mIHByb2dyZXNzIGJhclxuXHR9XG4qL1xuXG5cblxuLy8gVGhpcyBsb29wIGR5bmFtaWNhbGx5IHNldHMgdGhlIGJhY2tncm91bmQgY29sb3Igb2YgdGhlIGRyb3Bkb3ducywgc2luY2UgaXQgdmFyaWVzIHBhZ2UgYnkgcGFnZVxuLy8gbGV0IGRyb3Bkb3ducyA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGwoXCIubWVudV9fc3VibGlzdFwiKTtcbi8vIGxldCBiYWNrZ3JvdW5kQ29sb3IgPSBnZXRDb21wdXRlZFN0eWxlKGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoXCIuaGVhZGVyXCIpKS5iYWNrZ3JvdW5kQ29sb3I7XG4vLyBmb3IobGV0IGkgPSAwOyBpIDwgZHJvcGRvd25zLmxlbmd0aDsgaSsrKXtcbi8vIFx0ZHJvcGRvd25zW2ldLnN0eWxlLmJhY2tncm91bmRDb2xvciA9IGJhY2tncm91bmRDb2xvcjtcbi8vIH1cblxuLy8gVEVNUE9SQVJZIENMT1NFIEZPUiBCQU5ORVJcbi8vIGxldCBhbm5vdW5jZW1lbnRCYW5uZXJDbG9zZWQgPSBzZXNzaW9uU3RvcmFnZS5nZXRJdGVtKCdhbm5vdW5jZW1lbnRCYW5uZXJDbG9zZWQnKTtcbi8vIGlmKGFubm91bmNlbWVudEJhbm5lckNsb3NlZCAhPT0gJ3RydWUnKSB7XG4vLyBcdFx0JCgnLm1haW4tYm9keS13cmFwcGVyJykucHJlcGVuZCgnPGRpdiBjbGFzcz1cImFubm91bmNlbWVudC1iYW5uZXJcIj48ZGl2IGNsYXNzPVwiY29udGFpbmVyXCI+PHAgc3R5bGU9XCJtYXJnaW4tYm90dG9tOiAwO1wiPlRoZSBFbmdhZ2luZyBRdWl6IHRvb2wgd2lsbCBiZSBkb3duIHRlbXBvcmFyaWx5IGZvciBtYWludGVuYW5jZSBmcm9tIDItNCBwbSBDU1QuIER1cmluZyB0aGlzIHRpbWUgZW1iZWRkZWQgcXVpenplcyBtYXkgbm90IGxvZyB1c2VyIGludGVyYWN0aW9uLjwvcD48YnV0dG9uIGNsYXNzPVwiYW5ub3VuY2VtZW50X19jbG9zZVwiPjxzcGFuIGNsYXNzPVwic2NyZWVuLXJlYWRlci10ZXh0XCI+Q2xvc2UgQmFubmVyPC9zcGFuPjwvYnV0dG9uPjwvZGl2PjwvZGl2PicpO1xuLy8gfVxuLy9cbi8vICQoZG9jdW1lbnQpLm9uKCdjbGljaycsICcuYW5ub3VuY2VtZW50X19jbG9zZScsIGZ1bmN0aW9uKCkge1xuLy8gXHRcdC8vIHNldCBzZXNzaW9uIHN0b3JhZ2UgdGhhdCB0aGV5J3ZlIGNsb3NlZCBpdFxuLy8gXHRcdHNlc3Npb25TdG9yYWdlLnNldEl0ZW0oJ2Fubm91bmNlbWVudEJhbm5lckNsb3NlZCcsICd0cnVlJyk7XG4vLyBcdFx0JCgnLmFubm91bmNlbWVudC1iYW5uZXInKS5yZW1vdmUoKTtcbi8vIH0pO1xuIiwiLyohXG4gKiBAb3ZlcnZpZXcgZXM2LXByb21pc2UgLSBhIHRpbnkgaW1wbGVtZW50YXRpb24gb2YgUHJvbWlzZXMvQSsuXG4gKiBAY29weXJpZ2h0IENvcHlyaWdodCAoYykgMjAxNCBZZWh1ZGEgS2F0eiwgVG9tIERhbGUsIFN0ZWZhbiBQZW5uZXIgYW5kIGNvbnRyaWJ1dG9ycyAoQ29udmVyc2lvbiB0byBFUzYgQVBJIGJ5IEpha2UgQXJjaGliYWxkKVxuICogQGxpY2Vuc2UgICBMaWNlbnNlZCB1bmRlciBNSVQgbGljZW5zZVxuICogICAgICAgICAgICBTZWUgaHR0cHM6Ly9yYXcuZ2l0aHVidXNlcmNvbnRlbnQuY29tL3N0ZWZhbnBlbm5lci9lczYtcHJvbWlzZS9tYXN0ZXIvTElDRU5TRVxuICogQHZlcnNpb24gICB2NC4yLjgrMWU2OGRjZTZcbiAqL1xuXG4oZnVuY3Rpb24gKGdsb2JhbCwgZmFjdG9yeSkge1xuXHR0eXBlb2YgZXhwb3J0cyA9PT0gJ29iamVjdCcgJiYgdHlwZW9mIG1vZHVsZSAhPT0gJ3VuZGVmaW5lZCcgPyBtb2R1bGUuZXhwb3J0cyA9IGZhY3RvcnkoKSA6XG5cdHR5cGVvZiBkZWZpbmUgPT09ICdmdW5jdGlvbicgJiYgZGVmaW5lLmFtZCA/IGRlZmluZShmYWN0b3J5KSA6XG5cdChnbG9iYWwuRVM2UHJvbWlzZSA9IGZhY3RvcnkoKSk7XG59KHRoaXMsIChmdW5jdGlvbiAoKSB7ICd1c2Ugc3RyaWN0JztcblxuZnVuY3Rpb24gb2JqZWN0T3JGdW5jdGlvbih4KSB7XG4gIHZhciB0eXBlID0gdHlwZW9mIHg7XG4gIHJldHVybiB4ICE9PSBudWxsICYmICh0eXBlID09PSAnb2JqZWN0JyB8fCB0eXBlID09PSAnZnVuY3Rpb24nKTtcbn1cblxuZnVuY3Rpb24gaXNGdW5jdGlvbih4KSB7XG4gIHJldHVybiB0eXBlb2YgeCA9PT0gJ2Z1bmN0aW9uJztcbn1cblxuXG5cbnZhciBfaXNBcnJheSA9IHZvaWQgMDtcbmlmIChBcnJheS5pc0FycmF5KSB7XG4gIF9pc0FycmF5ID0gQXJyYXkuaXNBcnJheTtcbn0gZWxzZSB7XG4gIF9pc0FycmF5ID0gZnVuY3Rpb24gKHgpIHtcbiAgICByZXR1cm4gT2JqZWN0LnByb3RvdHlwZS50b1N0cmluZy5jYWxsKHgpID09PSAnW29iamVjdCBBcnJheV0nO1xuICB9O1xufVxuXG52YXIgaXNBcnJheSA9IF9pc0FycmF5O1xuXG52YXIgbGVuID0gMDtcbnZhciB2ZXJ0eE5leHQgPSB2b2lkIDA7XG52YXIgY3VzdG9tU2NoZWR1bGVyRm4gPSB2b2lkIDA7XG5cbnZhciBhc2FwID0gZnVuY3Rpb24gYXNhcChjYWxsYmFjaywgYXJnKSB7XG4gIHF1ZXVlW2xlbl0gPSBjYWxsYmFjaztcbiAgcXVldWVbbGVuICsgMV0gPSBhcmc7XG4gIGxlbiArPSAyO1xuICBpZiAobGVuID09PSAyKSB7XG4gICAgLy8gSWYgbGVuIGlzIDIsIHRoYXQgbWVhbnMgdGhhdCB3ZSBuZWVkIHRvIHNjaGVkdWxlIGFuIGFzeW5jIGZsdXNoLlxuICAgIC8vIElmIGFkZGl0aW9uYWwgY2FsbGJhY2tzIGFyZSBxdWV1ZWQgYmVmb3JlIHRoZSBxdWV1ZSBpcyBmbHVzaGVkLCB0aGV5XG4gICAgLy8gd2lsbCBiZSBwcm9jZXNzZWQgYnkgdGhpcyBmbHVzaCB0aGF0IHdlIGFyZSBzY2hlZHVsaW5nLlxuICAgIGlmIChjdXN0b21TY2hlZHVsZXJGbikge1xuICAgICAgY3VzdG9tU2NoZWR1bGVyRm4oZmx1c2gpO1xuICAgIH0gZWxzZSB7XG4gICAgICBzY2hlZHVsZUZsdXNoKCk7XG4gICAgfVxuICB9XG59O1xuXG5mdW5jdGlvbiBzZXRTY2hlZHVsZXIoc2NoZWR1bGVGbikge1xuICBjdXN0b21TY2hlZHVsZXJGbiA9IHNjaGVkdWxlRm47XG59XG5cbmZ1bmN0aW9uIHNldEFzYXAoYXNhcEZuKSB7XG4gIGFzYXAgPSBhc2FwRm47XG59XG5cbnZhciBicm93c2VyV2luZG93ID0gdHlwZW9mIHdpbmRvdyAhPT0gJ3VuZGVmaW5lZCcgPyB3aW5kb3cgOiB1bmRlZmluZWQ7XG52YXIgYnJvd3Nlckdsb2JhbCA9IGJyb3dzZXJXaW5kb3cgfHwge307XG52YXIgQnJvd3Nlck11dGF0aW9uT2JzZXJ2ZXIgPSBicm93c2VyR2xvYmFsLk11dGF0aW9uT2JzZXJ2ZXIgfHwgYnJvd3Nlckdsb2JhbC5XZWJLaXRNdXRhdGlvbk9ic2VydmVyO1xudmFyIGlzTm9kZSA9IHR5cGVvZiBzZWxmID09PSAndW5kZWZpbmVkJyAmJiB0eXBlb2YgcHJvY2VzcyAhPT0gJ3VuZGVmaW5lZCcgJiYge30udG9TdHJpbmcuY2FsbChwcm9jZXNzKSA9PT0gJ1tvYmplY3QgcHJvY2Vzc10nO1xuXG4vLyB0ZXN0IGZvciB3ZWIgd29ya2VyIGJ1dCBub3QgaW4gSUUxMFxudmFyIGlzV29ya2VyID0gdHlwZW9mIFVpbnQ4Q2xhbXBlZEFycmF5ICE9PSAndW5kZWZpbmVkJyAmJiB0eXBlb2YgaW1wb3J0U2NyaXB0cyAhPT0gJ3VuZGVmaW5lZCcgJiYgdHlwZW9mIE1lc3NhZ2VDaGFubmVsICE9PSAndW5kZWZpbmVkJztcblxuLy8gbm9kZVxuZnVuY3Rpb24gdXNlTmV4dFRpY2soKSB7XG4gIC8vIG5vZGUgdmVyc2lvbiAwLjEwLnggZGlzcGxheXMgYSBkZXByZWNhdGlvbiB3YXJuaW5nIHdoZW4gbmV4dFRpY2sgaXMgdXNlZCByZWN1cnNpdmVseVxuICAvLyBzZWUgaHR0cHM6Ly9naXRodWIuY29tL2N1am9qcy93aGVuL2lzc3Vlcy80MTAgZm9yIGRldGFpbHNcbiAgcmV0dXJuIGZ1bmN0aW9uICgpIHtcbiAgICByZXR1cm4gcHJvY2Vzcy5uZXh0VGljayhmbHVzaCk7XG4gIH07XG59XG5cbi8vIHZlcnR4XG5mdW5jdGlvbiB1c2VWZXJ0eFRpbWVyKCkge1xuICBpZiAodHlwZW9mIHZlcnR4TmV4dCAhPT0gJ3VuZGVmaW5lZCcpIHtcbiAgICByZXR1cm4gZnVuY3Rpb24gKCkge1xuICAgICAgdmVydHhOZXh0KGZsdXNoKTtcbiAgICB9O1xuICB9XG5cbiAgcmV0dXJuIHVzZVNldFRpbWVvdXQoKTtcbn1cblxuZnVuY3Rpb24gdXNlTXV0YXRpb25PYnNlcnZlcigpIHtcbiAgdmFyIGl0ZXJhdGlvbnMgPSAwO1xuICB2YXIgb2JzZXJ2ZXIgPSBuZXcgQnJvd3Nlck11dGF0aW9uT2JzZXJ2ZXIoZmx1c2gpO1xuICB2YXIgbm9kZSA9IGRvY3VtZW50LmNyZWF0ZVRleHROb2RlKCcnKTtcbiAgb2JzZXJ2ZXIub2JzZXJ2ZShub2RlLCB7IGNoYXJhY3RlckRhdGE6IHRydWUgfSk7XG5cbiAgcmV0dXJuIGZ1bmN0aW9uICgpIHtcbiAgICBub2RlLmRhdGEgPSBpdGVyYXRpb25zID0gKytpdGVyYXRpb25zICUgMjtcbiAgfTtcbn1cblxuLy8gd2ViIHdvcmtlclxuZnVuY3Rpb24gdXNlTWVzc2FnZUNoYW5uZWwoKSB7XG4gIHZhciBjaGFubmVsID0gbmV3IE1lc3NhZ2VDaGFubmVsKCk7XG4gIGNoYW5uZWwucG9ydDEub25tZXNzYWdlID0gZmx1c2g7XG4gIHJldHVybiBmdW5jdGlvbiAoKSB7XG4gICAgcmV0dXJuIGNoYW5uZWwucG9ydDIucG9zdE1lc3NhZ2UoMCk7XG4gIH07XG59XG5cbmZ1bmN0aW9uIHVzZVNldFRpbWVvdXQoKSB7XG4gIC8vIFN0b3JlIHNldFRpbWVvdXQgcmVmZXJlbmNlIHNvIGVzNi1wcm9taXNlIHdpbGwgYmUgdW5hZmZlY3RlZCBieVxuICAvLyBvdGhlciBjb2RlIG1vZGlmeWluZyBzZXRUaW1lb3V0IChsaWtlIHNpbm9uLnVzZUZha2VUaW1lcnMoKSlcbiAgdmFyIGdsb2JhbFNldFRpbWVvdXQgPSBzZXRUaW1lb3V0O1xuICByZXR1cm4gZnVuY3Rpb24gKCkge1xuICAgIHJldHVybiBnbG9iYWxTZXRUaW1lb3V0KGZsdXNoLCAxKTtcbiAgfTtcbn1cblxudmFyIHF1ZXVlID0gbmV3IEFycmF5KDEwMDApO1xuZnVuY3Rpb24gZmx1c2goKSB7XG4gIGZvciAodmFyIGkgPSAwOyBpIDwgbGVuOyBpICs9IDIpIHtcbiAgICB2YXIgY2FsbGJhY2sgPSBxdWV1ZVtpXTtcbiAgICB2YXIgYXJnID0gcXVldWVbaSArIDFdO1xuXG4gICAgY2FsbGJhY2soYXJnKTtcblxuICAgIHF1ZXVlW2ldID0gdW5kZWZpbmVkO1xuICAgIHF1ZXVlW2kgKyAxXSA9IHVuZGVmaW5lZDtcbiAgfVxuXG4gIGxlbiA9IDA7XG59XG5cbmZ1bmN0aW9uIGF0dGVtcHRWZXJ0eCgpIHtcbiAgdHJ5IHtcbiAgICB2YXIgdmVydHggPSBGdW5jdGlvbigncmV0dXJuIHRoaXMnKSgpLnJlcXVpcmUoJ3ZlcnR4Jyk7XG4gICAgdmVydHhOZXh0ID0gdmVydHgucnVuT25Mb29wIHx8IHZlcnR4LnJ1bk9uQ29udGV4dDtcbiAgICByZXR1cm4gdXNlVmVydHhUaW1lcigpO1xuICB9IGNhdGNoIChlKSB7XG4gICAgcmV0dXJuIHVzZVNldFRpbWVvdXQoKTtcbiAgfVxufVxuXG52YXIgc2NoZWR1bGVGbHVzaCA9IHZvaWQgMDtcbi8vIERlY2lkZSB3aGF0IGFzeW5jIG1ldGhvZCB0byB1c2UgdG8gdHJpZ2dlcmluZyBwcm9jZXNzaW5nIG9mIHF1ZXVlZCBjYWxsYmFja3M6XG5pZiAoaXNOb2RlKSB7XG4gIHNjaGVkdWxlRmx1c2ggPSB1c2VOZXh0VGljaygpO1xufSBlbHNlIGlmIChCcm93c2VyTXV0YXRpb25PYnNlcnZlcikge1xuICBzY2hlZHVsZUZsdXNoID0gdXNlTXV0YXRpb25PYnNlcnZlcigpO1xufSBlbHNlIGlmIChpc1dvcmtlcikge1xuICBzY2hlZHVsZUZsdXNoID0gdXNlTWVzc2FnZUNoYW5uZWwoKTtcbn0gZWxzZSBpZiAoYnJvd3NlcldpbmRvdyA9PT0gdW5kZWZpbmVkICYmIHR5cGVvZiByZXF1aXJlID09PSAnZnVuY3Rpb24nKSB7XG4gIHNjaGVkdWxlRmx1c2ggPSBhdHRlbXB0VmVydHgoKTtcbn0gZWxzZSB7XG4gIHNjaGVkdWxlRmx1c2ggPSB1c2VTZXRUaW1lb3V0KCk7XG59XG5cbmZ1bmN0aW9uIHRoZW4ob25GdWxmaWxsbWVudCwgb25SZWplY3Rpb24pIHtcbiAgdmFyIHBhcmVudCA9IHRoaXM7XG5cbiAgdmFyIGNoaWxkID0gbmV3IHRoaXMuY29uc3RydWN0b3Iobm9vcCk7XG5cbiAgaWYgKGNoaWxkW1BST01JU0VfSURdID09PSB1bmRlZmluZWQpIHtcbiAgICBtYWtlUHJvbWlzZShjaGlsZCk7XG4gIH1cblxuICB2YXIgX3N0YXRlID0gcGFyZW50Ll9zdGF0ZTtcblxuXG4gIGlmIChfc3RhdGUpIHtcbiAgICB2YXIgY2FsbGJhY2sgPSBhcmd1bWVudHNbX3N0YXRlIC0gMV07XG4gICAgYXNhcChmdW5jdGlvbiAoKSB7XG4gICAgICByZXR1cm4gaW52b2tlQ2FsbGJhY2soX3N0YXRlLCBjaGlsZCwgY2FsbGJhY2ssIHBhcmVudC5fcmVzdWx0KTtcbiAgICB9KTtcbiAgfSBlbHNlIHtcbiAgICBzdWJzY3JpYmUocGFyZW50LCBjaGlsZCwgb25GdWxmaWxsbWVudCwgb25SZWplY3Rpb24pO1xuICB9XG5cbiAgcmV0dXJuIGNoaWxkO1xufVxuXG4vKipcbiAgYFByb21pc2UucmVzb2x2ZWAgcmV0dXJucyBhIHByb21pc2UgdGhhdCB3aWxsIGJlY29tZSByZXNvbHZlZCB3aXRoIHRoZVxuICBwYXNzZWQgYHZhbHVlYC4gSXQgaXMgc2hvcnRoYW5kIGZvciB0aGUgZm9sbG93aW5nOlxuXG4gIGBgYGphdmFzY3JpcHRcbiAgbGV0IHByb21pc2UgPSBuZXcgUHJvbWlzZShmdW5jdGlvbihyZXNvbHZlLCByZWplY3Qpe1xuICAgIHJlc29sdmUoMSk7XG4gIH0pO1xuXG4gIHByb21pc2UudGhlbihmdW5jdGlvbih2YWx1ZSl7XG4gICAgLy8gdmFsdWUgPT09IDFcbiAgfSk7XG4gIGBgYFxuXG4gIEluc3RlYWQgb2Ygd3JpdGluZyB0aGUgYWJvdmUsIHlvdXIgY29kZSBub3cgc2ltcGx5IGJlY29tZXMgdGhlIGZvbGxvd2luZzpcblxuICBgYGBqYXZhc2NyaXB0XG4gIGxldCBwcm9taXNlID0gUHJvbWlzZS5yZXNvbHZlKDEpO1xuXG4gIHByb21pc2UudGhlbihmdW5jdGlvbih2YWx1ZSl7XG4gICAgLy8gdmFsdWUgPT09IDFcbiAgfSk7XG4gIGBgYFxuXG4gIEBtZXRob2QgcmVzb2x2ZVxuICBAc3RhdGljXG4gIEBwYXJhbSB7QW55fSB2YWx1ZSB2YWx1ZSB0aGF0IHRoZSByZXR1cm5lZCBwcm9taXNlIHdpbGwgYmUgcmVzb2x2ZWQgd2l0aFxuICBVc2VmdWwgZm9yIHRvb2xpbmcuXG4gIEByZXR1cm4ge1Byb21pc2V9IGEgcHJvbWlzZSB0aGF0IHdpbGwgYmVjb21lIGZ1bGZpbGxlZCB3aXRoIHRoZSBnaXZlblxuICBgdmFsdWVgXG4qL1xuZnVuY3Rpb24gcmVzb2x2ZSQxKG9iamVjdCkge1xuICAvKmpzaGludCB2YWxpZHRoaXM6dHJ1ZSAqL1xuICB2YXIgQ29uc3RydWN0b3IgPSB0aGlzO1xuXG4gIGlmIChvYmplY3QgJiYgdHlwZW9mIG9iamVjdCA9PT0gJ29iamVjdCcgJiYgb2JqZWN0LmNvbnN0cnVjdG9yID09PSBDb25zdHJ1Y3Rvcikge1xuICAgIHJldHVybiBvYmplY3Q7XG4gIH1cblxuICB2YXIgcHJvbWlzZSA9IG5ldyBDb25zdHJ1Y3Rvcihub29wKTtcbiAgcmVzb2x2ZShwcm9taXNlLCBvYmplY3QpO1xuICByZXR1cm4gcHJvbWlzZTtcbn1cblxudmFyIFBST01JU0VfSUQgPSBNYXRoLnJhbmRvbSgpLnRvU3RyaW5nKDM2KS5zdWJzdHJpbmcoMik7XG5cbmZ1bmN0aW9uIG5vb3AoKSB7fVxuXG52YXIgUEVORElORyA9IHZvaWQgMDtcbnZhciBGVUxGSUxMRUQgPSAxO1xudmFyIFJFSkVDVEVEID0gMjtcblxuZnVuY3Rpb24gc2VsZkZ1bGZpbGxtZW50KCkge1xuICByZXR1cm4gbmV3IFR5cGVFcnJvcihcIllvdSBjYW5ub3QgcmVzb2x2ZSBhIHByb21pc2Ugd2l0aCBpdHNlbGZcIik7XG59XG5cbmZ1bmN0aW9uIGNhbm5vdFJldHVybk93bigpIHtcbiAgcmV0dXJuIG5ldyBUeXBlRXJyb3IoJ0EgcHJvbWlzZXMgY2FsbGJhY2sgY2Fubm90IHJldHVybiB0aGF0IHNhbWUgcHJvbWlzZS4nKTtcbn1cblxuZnVuY3Rpb24gdHJ5VGhlbih0aGVuJCQxLCB2YWx1ZSwgZnVsZmlsbG1lbnRIYW5kbGVyLCByZWplY3Rpb25IYW5kbGVyKSB7XG4gIHRyeSB7XG4gICAgdGhlbiQkMS5jYWxsKHZhbHVlLCBmdWxmaWxsbWVudEhhbmRsZXIsIHJlamVjdGlvbkhhbmRsZXIpO1xuICB9IGNhdGNoIChlKSB7XG4gICAgcmV0dXJuIGU7XG4gIH1cbn1cblxuZnVuY3Rpb24gaGFuZGxlRm9yZWlnblRoZW5hYmxlKHByb21pc2UsIHRoZW5hYmxlLCB0aGVuJCQxKSB7XG4gIGFzYXAoZnVuY3Rpb24gKHByb21pc2UpIHtcbiAgICB2YXIgc2VhbGVkID0gZmFsc2U7XG4gICAgdmFyIGVycm9yID0gdHJ5VGhlbih0aGVuJCQxLCB0aGVuYWJsZSwgZnVuY3Rpb24gKHZhbHVlKSB7XG4gICAgICBpZiAoc2VhbGVkKSB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIHNlYWxlZCA9IHRydWU7XG4gICAgICBpZiAodGhlbmFibGUgIT09IHZhbHVlKSB7XG4gICAgICAgIHJlc29sdmUocHJvbWlzZSwgdmFsdWUpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgZnVsZmlsbChwcm9taXNlLCB2YWx1ZSk7XG4gICAgICB9XG4gICAgfSwgZnVuY3Rpb24gKHJlYXNvbikge1xuICAgICAgaWYgKHNlYWxlZCkge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBzZWFsZWQgPSB0cnVlO1xuXG4gICAgICByZWplY3QocHJvbWlzZSwgcmVhc29uKTtcbiAgICB9LCAnU2V0dGxlOiAnICsgKHByb21pc2UuX2xhYmVsIHx8ICcgdW5rbm93biBwcm9taXNlJykpO1xuXG4gICAgaWYgKCFzZWFsZWQgJiYgZXJyb3IpIHtcbiAgICAgIHNlYWxlZCA9IHRydWU7XG4gICAgICByZWplY3QocHJvbWlzZSwgZXJyb3IpO1xuICAgIH1cbiAgfSwgcHJvbWlzZSk7XG59XG5cbmZ1bmN0aW9uIGhhbmRsZU93blRoZW5hYmxlKHByb21pc2UsIHRoZW5hYmxlKSB7XG4gIGlmICh0aGVuYWJsZS5fc3RhdGUgPT09IEZVTEZJTExFRCkge1xuICAgIGZ1bGZpbGwocHJvbWlzZSwgdGhlbmFibGUuX3Jlc3VsdCk7XG4gIH0gZWxzZSBpZiAodGhlbmFibGUuX3N0YXRlID09PSBSRUpFQ1RFRCkge1xuICAgIHJlamVjdChwcm9taXNlLCB0aGVuYWJsZS5fcmVzdWx0KTtcbiAgfSBlbHNlIHtcbiAgICBzdWJzY3JpYmUodGhlbmFibGUsIHVuZGVmaW5lZCwgZnVuY3Rpb24gKHZhbHVlKSB7XG4gICAgICByZXR1cm4gcmVzb2x2ZShwcm9taXNlLCB2YWx1ZSk7XG4gICAgfSwgZnVuY3Rpb24gKHJlYXNvbikge1xuICAgICAgcmV0dXJuIHJlamVjdChwcm9taXNlLCByZWFzb24pO1xuICAgIH0pO1xuICB9XG59XG5cbmZ1bmN0aW9uIGhhbmRsZU1heWJlVGhlbmFibGUocHJvbWlzZSwgbWF5YmVUaGVuYWJsZSwgdGhlbiQkMSkge1xuICBpZiAobWF5YmVUaGVuYWJsZS5jb25zdHJ1Y3RvciA9PT0gcHJvbWlzZS5jb25zdHJ1Y3RvciAmJiB0aGVuJCQxID09PSB0aGVuICYmIG1heWJlVGhlbmFibGUuY29uc3RydWN0b3IucmVzb2x2ZSA9PT0gcmVzb2x2ZSQxKSB7XG4gICAgaGFuZGxlT3duVGhlbmFibGUocHJvbWlzZSwgbWF5YmVUaGVuYWJsZSk7XG4gIH0gZWxzZSB7XG4gICAgaWYgKHRoZW4kJDEgPT09IHVuZGVmaW5lZCkge1xuICAgICAgZnVsZmlsbChwcm9taXNlLCBtYXliZVRoZW5hYmxlKTtcbiAgICB9IGVsc2UgaWYgKGlzRnVuY3Rpb24odGhlbiQkMSkpIHtcbiAgICAgIGhhbmRsZUZvcmVpZ25UaGVuYWJsZShwcm9taXNlLCBtYXliZVRoZW5hYmxlLCB0aGVuJCQxKTtcbiAgICB9IGVsc2Uge1xuICAgICAgZnVsZmlsbChwcm9taXNlLCBtYXliZVRoZW5hYmxlKTtcbiAgICB9XG4gIH1cbn1cblxuZnVuY3Rpb24gcmVzb2x2ZShwcm9taXNlLCB2YWx1ZSkge1xuICBpZiAocHJvbWlzZSA9PT0gdmFsdWUpIHtcbiAgICByZWplY3QocHJvbWlzZSwgc2VsZkZ1bGZpbGxtZW50KCkpO1xuICB9IGVsc2UgaWYgKG9iamVjdE9yRnVuY3Rpb24odmFsdWUpKSB7XG4gICAgdmFyIHRoZW4kJDEgPSB2b2lkIDA7XG4gICAgdHJ5IHtcbiAgICAgIHRoZW4kJDEgPSB2YWx1ZS50aGVuO1xuICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICByZWplY3QocHJvbWlzZSwgZXJyb3IpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBoYW5kbGVNYXliZVRoZW5hYmxlKHByb21pc2UsIHZhbHVlLCB0aGVuJCQxKTtcbiAgfSBlbHNlIHtcbiAgICBmdWxmaWxsKHByb21pc2UsIHZhbHVlKTtcbiAgfVxufVxuXG5mdW5jdGlvbiBwdWJsaXNoUmVqZWN0aW9uKHByb21pc2UpIHtcbiAgaWYgKHByb21pc2UuX29uZXJyb3IpIHtcbiAgICBwcm9taXNlLl9vbmVycm9yKHByb21pc2UuX3Jlc3VsdCk7XG4gIH1cblxuICBwdWJsaXNoKHByb21pc2UpO1xufVxuXG5mdW5jdGlvbiBmdWxmaWxsKHByb21pc2UsIHZhbHVlKSB7XG4gIGlmIChwcm9taXNlLl9zdGF0ZSAhPT0gUEVORElORykge1xuICAgIHJldHVybjtcbiAgfVxuXG4gIHByb21pc2UuX3Jlc3VsdCA9IHZhbHVlO1xuICBwcm9taXNlLl9zdGF0ZSA9IEZVTEZJTExFRDtcblxuICBpZiAocHJvbWlzZS5fc3Vic2NyaWJlcnMubGVuZ3RoICE9PSAwKSB7XG4gICAgYXNhcChwdWJsaXNoLCBwcm9taXNlKTtcbiAgfVxufVxuXG5mdW5jdGlvbiByZWplY3QocHJvbWlzZSwgcmVhc29uKSB7XG4gIGlmIChwcm9taXNlLl9zdGF0ZSAhPT0gUEVORElORykge1xuICAgIHJldHVybjtcbiAgfVxuICBwcm9taXNlLl9zdGF0ZSA9IFJFSkVDVEVEO1xuICBwcm9taXNlLl9yZXN1bHQgPSByZWFzb247XG5cbiAgYXNhcChwdWJsaXNoUmVqZWN0aW9uLCBwcm9taXNlKTtcbn1cblxuZnVuY3Rpb24gc3Vic2NyaWJlKHBhcmVudCwgY2hpbGQsIG9uRnVsZmlsbG1lbnQsIG9uUmVqZWN0aW9uKSB7XG4gIHZhciBfc3Vic2NyaWJlcnMgPSBwYXJlbnQuX3N1YnNjcmliZXJzO1xuICB2YXIgbGVuZ3RoID0gX3N1YnNjcmliZXJzLmxlbmd0aDtcblxuXG4gIHBhcmVudC5fb25lcnJvciA9IG51bGw7XG5cbiAgX3N1YnNjcmliZXJzW2xlbmd0aF0gPSBjaGlsZDtcbiAgX3N1YnNjcmliZXJzW2xlbmd0aCArIEZVTEZJTExFRF0gPSBvbkZ1bGZpbGxtZW50O1xuICBfc3Vic2NyaWJlcnNbbGVuZ3RoICsgUkVKRUNURURdID0gb25SZWplY3Rpb247XG5cbiAgaWYgKGxlbmd0aCA9PT0gMCAmJiBwYXJlbnQuX3N0YXRlKSB7XG4gICAgYXNhcChwdWJsaXNoLCBwYXJlbnQpO1xuICB9XG59XG5cbmZ1bmN0aW9uIHB1Ymxpc2gocHJvbWlzZSkge1xuICB2YXIgc3Vic2NyaWJlcnMgPSBwcm9taXNlLl9zdWJzY3JpYmVycztcbiAgdmFyIHNldHRsZWQgPSBwcm9taXNlLl9zdGF0ZTtcblxuICBpZiAoc3Vic2NyaWJlcnMubGVuZ3RoID09PSAwKSB7XG4gICAgcmV0dXJuO1xuICB9XG5cbiAgdmFyIGNoaWxkID0gdm9pZCAwLFxuICAgICAgY2FsbGJhY2sgPSB2b2lkIDAsXG4gICAgICBkZXRhaWwgPSBwcm9taXNlLl9yZXN1bHQ7XG5cbiAgZm9yICh2YXIgaSA9IDA7IGkgPCBzdWJzY3JpYmVycy5sZW5ndGg7IGkgKz0gMykge1xuICAgIGNoaWxkID0gc3Vic2NyaWJlcnNbaV07XG4gICAgY2FsbGJhY2sgPSBzdWJzY3JpYmVyc1tpICsgc2V0dGxlZF07XG5cbiAgICBpZiAoY2hpbGQpIHtcbiAgICAgIGludm9rZUNhbGxiYWNrKHNldHRsZWQsIGNoaWxkLCBjYWxsYmFjaywgZGV0YWlsKTtcbiAgICB9IGVsc2Uge1xuICAgICAgY2FsbGJhY2soZGV0YWlsKTtcbiAgICB9XG4gIH1cblxuICBwcm9taXNlLl9zdWJzY3JpYmVycy5sZW5ndGggPSAwO1xufVxuXG5mdW5jdGlvbiBpbnZva2VDYWxsYmFjayhzZXR0bGVkLCBwcm9taXNlLCBjYWxsYmFjaywgZGV0YWlsKSB7XG4gIHZhciBoYXNDYWxsYmFjayA9IGlzRnVuY3Rpb24oY2FsbGJhY2spLFxuICAgICAgdmFsdWUgPSB2b2lkIDAsXG4gICAgICBlcnJvciA9IHZvaWQgMCxcbiAgICAgIHN1Y2NlZWRlZCA9IHRydWU7XG5cbiAgaWYgKGhhc0NhbGxiYWNrKSB7XG4gICAgdHJ5IHtcbiAgICAgIHZhbHVlID0gY2FsbGJhY2soZGV0YWlsKTtcbiAgICB9IGNhdGNoIChlKSB7XG4gICAgICBzdWNjZWVkZWQgPSBmYWxzZTtcbiAgICAgIGVycm9yID0gZTtcbiAgICB9XG5cbiAgICBpZiAocHJvbWlzZSA9PT0gdmFsdWUpIHtcbiAgICAgIHJlamVjdChwcm9taXNlLCBjYW5ub3RSZXR1cm5Pd24oKSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICB9IGVsc2Uge1xuICAgIHZhbHVlID0gZGV0YWlsO1xuICB9XG5cbiAgaWYgKHByb21pc2UuX3N0YXRlICE9PSBQRU5ESU5HKSB7XG4gICAgLy8gbm9vcFxuICB9IGVsc2UgaWYgKGhhc0NhbGxiYWNrICYmIHN1Y2NlZWRlZCkge1xuICAgIHJlc29sdmUocHJvbWlzZSwgdmFsdWUpO1xuICB9IGVsc2UgaWYgKHN1Y2NlZWRlZCA9PT0gZmFsc2UpIHtcbiAgICByZWplY3QocHJvbWlzZSwgZXJyb3IpO1xuICB9IGVsc2UgaWYgKHNldHRsZWQgPT09IEZVTEZJTExFRCkge1xuICAgIGZ1bGZpbGwocHJvbWlzZSwgdmFsdWUpO1xuICB9IGVsc2UgaWYgKHNldHRsZWQgPT09IFJFSkVDVEVEKSB7XG4gICAgcmVqZWN0KHByb21pc2UsIHZhbHVlKTtcbiAgfVxufVxuXG5mdW5jdGlvbiBpbml0aWFsaXplUHJvbWlzZShwcm9taXNlLCByZXNvbHZlcikge1xuICB0cnkge1xuICAgIHJlc29sdmVyKGZ1bmN0aW9uIHJlc29sdmVQcm9taXNlKHZhbHVlKSB7XG4gICAgICByZXNvbHZlKHByb21pc2UsIHZhbHVlKTtcbiAgICB9LCBmdW5jdGlvbiByZWplY3RQcm9taXNlKHJlYXNvbikge1xuICAgICAgcmVqZWN0KHByb21pc2UsIHJlYXNvbik7XG4gICAgfSk7XG4gIH0gY2F0Y2ggKGUpIHtcbiAgICByZWplY3QocHJvbWlzZSwgZSk7XG4gIH1cbn1cblxudmFyIGlkID0gMDtcbmZ1bmN0aW9uIG5leHRJZCgpIHtcbiAgcmV0dXJuIGlkKys7XG59XG5cbmZ1bmN0aW9uIG1ha2VQcm9taXNlKHByb21pc2UpIHtcbiAgcHJvbWlzZVtQUk9NSVNFX0lEXSA9IGlkKys7XG4gIHByb21pc2UuX3N0YXRlID0gdW5kZWZpbmVkO1xuICBwcm9taXNlLl9yZXN1bHQgPSB1bmRlZmluZWQ7XG4gIHByb21pc2UuX3N1YnNjcmliZXJzID0gW107XG59XG5cbmZ1bmN0aW9uIHZhbGlkYXRpb25FcnJvcigpIHtcbiAgcmV0dXJuIG5ldyBFcnJvcignQXJyYXkgTWV0aG9kcyBtdXN0IGJlIHByb3ZpZGVkIGFuIEFycmF5Jyk7XG59XG5cbnZhciBFbnVtZXJhdG9yID0gZnVuY3Rpb24gKCkge1xuICBmdW5jdGlvbiBFbnVtZXJhdG9yKENvbnN0cnVjdG9yLCBpbnB1dCkge1xuICAgIHRoaXMuX2luc3RhbmNlQ29uc3RydWN0b3IgPSBDb25zdHJ1Y3RvcjtcbiAgICB0aGlzLnByb21pc2UgPSBuZXcgQ29uc3RydWN0b3Iobm9vcCk7XG5cbiAgICBpZiAoIXRoaXMucHJvbWlzZVtQUk9NSVNFX0lEXSkge1xuICAgICAgbWFrZVByb21pc2UodGhpcy5wcm9taXNlKTtcbiAgICB9XG5cbiAgICBpZiAoaXNBcnJheShpbnB1dCkpIHtcbiAgICAgIHRoaXMubGVuZ3RoID0gaW5wdXQubGVuZ3RoO1xuICAgICAgdGhpcy5fcmVtYWluaW5nID0gaW5wdXQubGVuZ3RoO1xuXG4gICAgICB0aGlzLl9yZXN1bHQgPSBuZXcgQXJyYXkodGhpcy5sZW5ndGgpO1xuXG4gICAgICBpZiAodGhpcy5sZW5ndGggPT09IDApIHtcbiAgICAgICAgZnVsZmlsbCh0aGlzLnByb21pc2UsIHRoaXMuX3Jlc3VsdCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLmxlbmd0aCA9IHRoaXMubGVuZ3RoIHx8IDA7XG4gICAgICAgIHRoaXMuX2VudW1lcmF0ZShpbnB1dCk7XG4gICAgICAgIGlmICh0aGlzLl9yZW1haW5pbmcgPT09IDApIHtcbiAgICAgICAgICBmdWxmaWxsKHRoaXMucHJvbWlzZSwgdGhpcy5fcmVzdWx0KTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH0gZWxzZSB7XG4gICAgICByZWplY3QodGhpcy5wcm9taXNlLCB2YWxpZGF0aW9uRXJyb3IoKSk7XG4gICAgfVxuICB9XG5cbiAgRW51bWVyYXRvci5wcm90b3R5cGUuX2VudW1lcmF0ZSA9IGZ1bmN0aW9uIF9lbnVtZXJhdGUoaW5wdXQpIHtcbiAgICBmb3IgKHZhciBpID0gMDsgdGhpcy5fc3RhdGUgPT09IFBFTkRJTkcgJiYgaSA8IGlucHV0Lmxlbmd0aDsgaSsrKSB7XG4gICAgICB0aGlzLl9lYWNoRW50cnkoaW5wdXRbaV0sIGkpO1xuICAgIH1cbiAgfTtcblxuICBFbnVtZXJhdG9yLnByb3RvdHlwZS5fZWFjaEVudHJ5ID0gZnVuY3Rpb24gX2VhY2hFbnRyeShlbnRyeSwgaSkge1xuICAgIHZhciBjID0gdGhpcy5faW5zdGFuY2VDb25zdHJ1Y3RvcjtcbiAgICB2YXIgcmVzb2x2ZSQkMSA9IGMucmVzb2x2ZTtcblxuXG4gICAgaWYgKHJlc29sdmUkJDEgPT09IHJlc29sdmUkMSkge1xuICAgICAgdmFyIF90aGVuID0gdm9pZCAwO1xuICAgICAgdmFyIGVycm9yID0gdm9pZCAwO1xuICAgICAgdmFyIGRpZEVycm9yID0gZmFsc2U7XG4gICAgICB0cnkge1xuICAgICAgICBfdGhlbiA9IGVudHJ5LnRoZW47XG4gICAgICB9IGNhdGNoIChlKSB7XG4gICAgICAgIGRpZEVycm9yID0gdHJ1ZTtcbiAgICAgICAgZXJyb3IgPSBlO1xuICAgICAgfVxuXG4gICAgICBpZiAoX3RoZW4gPT09IHRoZW4gJiYgZW50cnkuX3N0YXRlICE9PSBQRU5ESU5HKSB7XG4gICAgICAgIHRoaXMuX3NldHRsZWRBdChlbnRyeS5fc3RhdGUsIGksIGVudHJ5Ll9yZXN1bHQpO1xuICAgICAgfSBlbHNlIGlmICh0eXBlb2YgX3RoZW4gIT09ICdmdW5jdGlvbicpIHtcbiAgICAgICAgdGhpcy5fcmVtYWluaW5nLS07XG4gICAgICAgIHRoaXMuX3Jlc3VsdFtpXSA9IGVudHJ5O1xuICAgICAgfSBlbHNlIGlmIChjID09PSBQcm9taXNlJDEpIHtcbiAgICAgICAgdmFyIHByb21pc2UgPSBuZXcgYyhub29wKTtcbiAgICAgICAgaWYgKGRpZEVycm9yKSB7XG4gICAgICAgICAgcmVqZWN0KHByb21pc2UsIGVycm9yKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICBoYW5kbGVNYXliZVRoZW5hYmxlKHByb21pc2UsIGVudHJ5LCBfdGhlbik7XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5fd2lsbFNldHRsZUF0KHByb21pc2UsIGkpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5fd2lsbFNldHRsZUF0KG5ldyBjKGZ1bmN0aW9uIChyZXNvbHZlJCQxKSB7XG4gICAgICAgICAgcmV0dXJuIHJlc29sdmUkJDEoZW50cnkpO1xuICAgICAgICB9KSwgaSk7XG4gICAgICB9XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuX3dpbGxTZXR0bGVBdChyZXNvbHZlJCQxKGVudHJ5KSwgaSk7XG4gICAgfVxuICB9O1xuXG4gIEVudW1lcmF0b3IucHJvdG90eXBlLl9zZXR0bGVkQXQgPSBmdW5jdGlvbiBfc2V0dGxlZEF0KHN0YXRlLCBpLCB2YWx1ZSkge1xuICAgIHZhciBwcm9taXNlID0gdGhpcy5wcm9taXNlO1xuXG5cbiAgICBpZiAocHJvbWlzZS5fc3RhdGUgPT09IFBFTkRJTkcpIHtcbiAgICAgIHRoaXMuX3JlbWFpbmluZy0tO1xuXG4gICAgICBpZiAoc3RhdGUgPT09IFJFSkVDVEVEKSB7XG4gICAgICAgIHJlamVjdChwcm9taXNlLCB2YWx1ZSk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLl9yZXN1bHRbaV0gPSB2YWx1ZTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBpZiAodGhpcy5fcmVtYWluaW5nID09PSAwKSB7XG4gICAgICBmdWxmaWxsKHByb21pc2UsIHRoaXMuX3Jlc3VsdCk7XG4gICAgfVxuICB9O1xuXG4gIEVudW1lcmF0b3IucHJvdG90eXBlLl93aWxsU2V0dGxlQXQgPSBmdW5jdGlvbiBfd2lsbFNldHRsZUF0KHByb21pc2UsIGkpIHtcbiAgICB2YXIgZW51bWVyYXRvciA9IHRoaXM7XG5cbiAgICBzdWJzY3JpYmUocHJvbWlzZSwgdW5kZWZpbmVkLCBmdW5jdGlvbiAodmFsdWUpIHtcbiAgICAgIHJldHVybiBlbnVtZXJhdG9yLl9zZXR0bGVkQXQoRlVMRklMTEVELCBpLCB2YWx1ZSk7XG4gICAgfSwgZnVuY3Rpb24gKHJlYXNvbikge1xuICAgICAgcmV0dXJuIGVudW1lcmF0b3IuX3NldHRsZWRBdChSRUpFQ1RFRCwgaSwgcmVhc29uKTtcbiAgICB9KTtcbiAgfTtcblxuICByZXR1cm4gRW51bWVyYXRvcjtcbn0oKTtcblxuLyoqXG4gIGBQcm9taXNlLmFsbGAgYWNjZXB0cyBhbiBhcnJheSBvZiBwcm9taXNlcywgYW5kIHJldHVybnMgYSBuZXcgcHJvbWlzZSB3aGljaFxuICBpcyBmdWxmaWxsZWQgd2l0aCBhbiBhcnJheSBvZiBmdWxmaWxsbWVudCB2YWx1ZXMgZm9yIHRoZSBwYXNzZWQgcHJvbWlzZXMsIG9yXG4gIHJlamVjdGVkIHdpdGggdGhlIHJlYXNvbiBvZiB0aGUgZmlyc3QgcGFzc2VkIHByb21pc2UgdG8gYmUgcmVqZWN0ZWQuIEl0IGNhc3RzIGFsbFxuICBlbGVtZW50cyBvZiB0aGUgcGFzc2VkIGl0ZXJhYmxlIHRvIHByb21pc2VzIGFzIGl0IHJ1bnMgdGhpcyBhbGdvcml0aG0uXG5cbiAgRXhhbXBsZTpcblxuICBgYGBqYXZhc2NyaXB0XG4gIGxldCBwcm9taXNlMSA9IHJlc29sdmUoMSk7XG4gIGxldCBwcm9taXNlMiA9IHJlc29sdmUoMik7XG4gIGxldCBwcm9taXNlMyA9IHJlc29sdmUoMyk7XG4gIGxldCBwcm9taXNlcyA9IFsgcHJvbWlzZTEsIHByb21pc2UyLCBwcm9taXNlMyBdO1xuXG4gIFByb21pc2UuYWxsKHByb21pc2VzKS50aGVuKGZ1bmN0aW9uKGFycmF5KXtcbiAgICAvLyBUaGUgYXJyYXkgaGVyZSB3b3VsZCBiZSBbIDEsIDIsIDMgXTtcbiAgfSk7XG4gIGBgYFxuXG4gIElmIGFueSBvZiB0aGUgYHByb21pc2VzYCBnaXZlbiB0byBgYWxsYCBhcmUgcmVqZWN0ZWQsIHRoZSBmaXJzdCBwcm9taXNlXG4gIHRoYXQgaXMgcmVqZWN0ZWQgd2lsbCBiZSBnaXZlbiBhcyBhbiBhcmd1bWVudCB0byB0aGUgcmV0dXJuZWQgcHJvbWlzZXMnc1xuICByZWplY3Rpb24gaGFuZGxlci4gRm9yIGV4YW1wbGU6XG5cbiAgRXhhbXBsZTpcblxuICBgYGBqYXZhc2NyaXB0XG4gIGxldCBwcm9taXNlMSA9IHJlc29sdmUoMSk7XG4gIGxldCBwcm9taXNlMiA9IHJlamVjdChuZXcgRXJyb3IoXCIyXCIpKTtcbiAgbGV0IHByb21pc2UzID0gcmVqZWN0KG5ldyBFcnJvcihcIjNcIikpO1xuICBsZXQgcHJvbWlzZXMgPSBbIHByb21pc2UxLCBwcm9taXNlMiwgcHJvbWlzZTMgXTtcblxuICBQcm9taXNlLmFsbChwcm9taXNlcykudGhlbihmdW5jdGlvbihhcnJheSl7XG4gICAgLy8gQ29kZSBoZXJlIG5ldmVyIHJ1bnMgYmVjYXVzZSB0aGVyZSBhcmUgcmVqZWN0ZWQgcHJvbWlzZXMhXG4gIH0sIGZ1bmN0aW9uKGVycm9yKSB7XG4gICAgLy8gZXJyb3IubWVzc2FnZSA9PT0gXCIyXCJcbiAgfSk7XG4gIGBgYFxuXG4gIEBtZXRob2QgYWxsXG4gIEBzdGF0aWNcbiAgQHBhcmFtIHtBcnJheX0gZW50cmllcyBhcnJheSBvZiBwcm9taXNlc1xuICBAcGFyYW0ge1N0cmluZ30gbGFiZWwgb3B0aW9uYWwgc3RyaW5nIGZvciBsYWJlbGluZyB0aGUgcHJvbWlzZS5cbiAgVXNlZnVsIGZvciB0b29saW5nLlxuICBAcmV0dXJuIHtQcm9taXNlfSBwcm9taXNlIHRoYXQgaXMgZnVsZmlsbGVkIHdoZW4gYWxsIGBwcm9taXNlc2AgaGF2ZSBiZWVuXG4gIGZ1bGZpbGxlZCwgb3IgcmVqZWN0ZWQgaWYgYW55IG9mIHRoZW0gYmVjb21lIHJlamVjdGVkLlxuICBAc3RhdGljXG4qL1xuZnVuY3Rpb24gYWxsKGVudHJpZXMpIHtcbiAgcmV0dXJuIG5ldyBFbnVtZXJhdG9yKHRoaXMsIGVudHJpZXMpLnByb21pc2U7XG59XG5cbi8qKlxuICBgUHJvbWlzZS5yYWNlYCByZXR1cm5zIGEgbmV3IHByb21pc2Ugd2hpY2ggaXMgc2V0dGxlZCBpbiB0aGUgc2FtZSB3YXkgYXMgdGhlXG4gIGZpcnN0IHBhc3NlZCBwcm9taXNlIHRvIHNldHRsZS5cblxuICBFeGFtcGxlOlxuXG4gIGBgYGphdmFzY3JpcHRcbiAgbGV0IHByb21pc2UxID0gbmV3IFByb21pc2UoZnVuY3Rpb24ocmVzb2x2ZSwgcmVqZWN0KXtcbiAgICBzZXRUaW1lb3V0KGZ1bmN0aW9uKCl7XG4gICAgICByZXNvbHZlKCdwcm9taXNlIDEnKTtcbiAgICB9LCAyMDApO1xuICB9KTtcblxuICBsZXQgcHJvbWlzZTIgPSBuZXcgUHJvbWlzZShmdW5jdGlvbihyZXNvbHZlLCByZWplY3Qpe1xuICAgIHNldFRpbWVvdXQoZnVuY3Rpb24oKXtcbiAgICAgIHJlc29sdmUoJ3Byb21pc2UgMicpO1xuICAgIH0sIDEwMCk7XG4gIH0pO1xuXG4gIFByb21pc2UucmFjZShbcHJvbWlzZTEsIHByb21pc2UyXSkudGhlbihmdW5jdGlvbihyZXN1bHQpe1xuICAgIC8vIHJlc3VsdCA9PT0gJ3Byb21pc2UgMicgYmVjYXVzZSBpdCB3YXMgcmVzb2x2ZWQgYmVmb3JlIHByb21pc2UxXG4gICAgLy8gd2FzIHJlc29sdmVkLlxuICB9KTtcbiAgYGBgXG5cbiAgYFByb21pc2UucmFjZWAgaXMgZGV0ZXJtaW5pc3RpYyBpbiB0aGF0IG9ubHkgdGhlIHN0YXRlIG9mIHRoZSBmaXJzdFxuICBzZXR0bGVkIHByb21pc2UgbWF0dGVycy4gRm9yIGV4YW1wbGUsIGV2ZW4gaWYgb3RoZXIgcHJvbWlzZXMgZ2l2ZW4gdG8gdGhlXG4gIGBwcm9taXNlc2AgYXJyYXkgYXJndW1lbnQgYXJlIHJlc29sdmVkLCBidXQgdGhlIGZpcnN0IHNldHRsZWQgcHJvbWlzZSBoYXNcbiAgYmVjb21lIHJlamVjdGVkIGJlZm9yZSB0aGUgb3RoZXIgcHJvbWlzZXMgYmVjYW1lIGZ1bGZpbGxlZCwgdGhlIHJldHVybmVkXG4gIHByb21pc2Ugd2lsbCBiZWNvbWUgcmVqZWN0ZWQ6XG5cbiAgYGBgamF2YXNjcmlwdFxuICBsZXQgcHJvbWlzZTEgPSBuZXcgUHJvbWlzZShmdW5jdGlvbihyZXNvbHZlLCByZWplY3Qpe1xuICAgIHNldFRpbWVvdXQoZnVuY3Rpb24oKXtcbiAgICAgIHJlc29sdmUoJ3Byb21pc2UgMScpO1xuICAgIH0sIDIwMCk7XG4gIH0pO1xuXG4gIGxldCBwcm9taXNlMiA9IG5ldyBQcm9taXNlKGZ1bmN0aW9uKHJlc29sdmUsIHJlamVjdCl7XG4gICAgc2V0VGltZW91dChmdW5jdGlvbigpe1xuICAgICAgcmVqZWN0KG5ldyBFcnJvcigncHJvbWlzZSAyJykpO1xuICAgIH0sIDEwMCk7XG4gIH0pO1xuXG4gIFByb21pc2UucmFjZShbcHJvbWlzZTEsIHByb21pc2UyXSkudGhlbihmdW5jdGlvbihyZXN1bHQpe1xuICAgIC8vIENvZGUgaGVyZSBuZXZlciBydW5zXG4gIH0sIGZ1bmN0aW9uKHJlYXNvbil7XG4gICAgLy8gcmVhc29uLm1lc3NhZ2UgPT09ICdwcm9taXNlIDInIGJlY2F1c2UgcHJvbWlzZSAyIGJlY2FtZSByZWplY3RlZCBiZWZvcmVcbiAgICAvLyBwcm9taXNlIDEgYmVjYW1lIGZ1bGZpbGxlZFxuICB9KTtcbiAgYGBgXG5cbiAgQW4gZXhhbXBsZSByZWFsLXdvcmxkIHVzZSBjYXNlIGlzIGltcGxlbWVudGluZyB0aW1lb3V0czpcblxuICBgYGBqYXZhc2NyaXB0XG4gIFByb21pc2UucmFjZShbYWpheCgnZm9vLmpzb24nKSwgdGltZW91dCg1MDAwKV0pXG4gIGBgYFxuXG4gIEBtZXRob2QgcmFjZVxuICBAc3RhdGljXG4gIEBwYXJhbSB7QXJyYXl9IHByb21pc2VzIGFycmF5IG9mIHByb21pc2VzIHRvIG9ic2VydmVcbiAgVXNlZnVsIGZvciB0b29saW5nLlxuICBAcmV0dXJuIHtQcm9taXNlfSBhIHByb21pc2Ugd2hpY2ggc2V0dGxlcyBpbiB0aGUgc2FtZSB3YXkgYXMgdGhlIGZpcnN0IHBhc3NlZFxuICBwcm9taXNlIHRvIHNldHRsZS5cbiovXG5mdW5jdGlvbiByYWNlKGVudHJpZXMpIHtcbiAgLypqc2hpbnQgdmFsaWR0aGlzOnRydWUgKi9cbiAgdmFyIENvbnN0cnVjdG9yID0gdGhpcztcblxuICBpZiAoIWlzQXJyYXkoZW50cmllcykpIHtcbiAgICByZXR1cm4gbmV3IENvbnN0cnVjdG9yKGZ1bmN0aW9uIChfLCByZWplY3QpIHtcbiAgICAgIHJldHVybiByZWplY3QobmV3IFR5cGVFcnJvcignWW91IG11c3QgcGFzcyBhbiBhcnJheSB0byByYWNlLicpKTtcbiAgICB9KTtcbiAgfSBlbHNlIHtcbiAgICByZXR1cm4gbmV3IENvbnN0cnVjdG9yKGZ1bmN0aW9uIChyZXNvbHZlLCByZWplY3QpIHtcbiAgICAgIHZhciBsZW5ndGggPSBlbnRyaWVzLmxlbmd0aDtcbiAgICAgIGZvciAodmFyIGkgPSAwOyBpIDwgbGVuZ3RoOyBpKyspIHtcbiAgICAgICAgQ29uc3RydWN0b3IucmVzb2x2ZShlbnRyaWVzW2ldKS50aGVuKHJlc29sdmUsIHJlamVjdCk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cbn1cblxuLyoqXG4gIGBQcm9taXNlLnJlamVjdGAgcmV0dXJucyBhIHByb21pc2UgcmVqZWN0ZWQgd2l0aCB0aGUgcGFzc2VkIGByZWFzb25gLlxuICBJdCBpcyBzaG9ydGhhbmQgZm9yIHRoZSBmb2xsb3dpbmc6XG5cbiAgYGBgamF2YXNjcmlwdFxuICBsZXQgcHJvbWlzZSA9IG5ldyBQcm9taXNlKGZ1bmN0aW9uKHJlc29sdmUsIHJlamVjdCl7XG4gICAgcmVqZWN0KG5ldyBFcnJvcignV0hPT1BTJykpO1xuICB9KTtcblxuICBwcm9taXNlLnRoZW4oZnVuY3Rpb24odmFsdWUpe1xuICAgIC8vIENvZGUgaGVyZSBkb2Vzbid0IHJ1biBiZWNhdXNlIHRoZSBwcm9taXNlIGlzIHJlamVjdGVkIVxuICB9LCBmdW5jdGlvbihyZWFzb24pe1xuICAgIC8vIHJlYXNvbi5tZXNzYWdlID09PSAnV0hPT1BTJ1xuICB9KTtcbiAgYGBgXG5cbiAgSW5zdGVhZCBvZiB3cml0aW5nIHRoZSBhYm92ZSwgeW91ciBjb2RlIG5vdyBzaW1wbHkgYmVjb21lcyB0aGUgZm9sbG93aW5nOlxuXG4gIGBgYGphdmFzY3JpcHRcbiAgbGV0IHByb21pc2UgPSBQcm9taXNlLnJlamVjdChuZXcgRXJyb3IoJ1dIT09QUycpKTtcblxuICBwcm9taXNlLnRoZW4oZnVuY3Rpb24odmFsdWUpe1xuICAgIC8vIENvZGUgaGVyZSBkb2Vzbid0IHJ1biBiZWNhdXNlIHRoZSBwcm9taXNlIGlzIHJlamVjdGVkIVxuICB9LCBmdW5jdGlvbihyZWFzb24pe1xuICAgIC8vIHJlYXNvbi5tZXNzYWdlID09PSAnV0hPT1BTJ1xuICB9KTtcbiAgYGBgXG5cbiAgQG1ldGhvZCByZWplY3RcbiAgQHN0YXRpY1xuICBAcGFyYW0ge0FueX0gcmVhc29uIHZhbHVlIHRoYXQgdGhlIHJldHVybmVkIHByb21pc2Ugd2lsbCBiZSByZWplY3RlZCB3aXRoLlxuICBVc2VmdWwgZm9yIHRvb2xpbmcuXG4gIEByZXR1cm4ge1Byb21pc2V9IGEgcHJvbWlzZSByZWplY3RlZCB3aXRoIHRoZSBnaXZlbiBgcmVhc29uYC5cbiovXG5mdW5jdGlvbiByZWplY3QkMShyZWFzb24pIHtcbiAgLypqc2hpbnQgdmFsaWR0aGlzOnRydWUgKi9cbiAgdmFyIENvbnN0cnVjdG9yID0gdGhpcztcbiAgdmFyIHByb21pc2UgPSBuZXcgQ29uc3RydWN0b3Iobm9vcCk7XG4gIHJlamVjdChwcm9taXNlLCByZWFzb24pO1xuICByZXR1cm4gcHJvbWlzZTtcbn1cblxuZnVuY3Rpb24gbmVlZHNSZXNvbHZlcigpIHtcbiAgdGhyb3cgbmV3IFR5cGVFcnJvcignWW91IG11c3QgcGFzcyBhIHJlc29sdmVyIGZ1bmN0aW9uIGFzIHRoZSBmaXJzdCBhcmd1bWVudCB0byB0aGUgcHJvbWlzZSBjb25zdHJ1Y3RvcicpO1xufVxuXG5mdW5jdGlvbiBuZWVkc05ldygpIHtcbiAgdGhyb3cgbmV3IFR5cGVFcnJvcihcIkZhaWxlZCB0byBjb25zdHJ1Y3QgJ1Byb21pc2UnOiBQbGVhc2UgdXNlIHRoZSAnbmV3JyBvcGVyYXRvciwgdGhpcyBvYmplY3QgY29uc3RydWN0b3IgY2Fubm90IGJlIGNhbGxlZCBhcyBhIGZ1bmN0aW9uLlwiKTtcbn1cblxuLyoqXG4gIFByb21pc2Ugb2JqZWN0cyByZXByZXNlbnQgdGhlIGV2ZW50dWFsIHJlc3VsdCBvZiBhbiBhc3luY2hyb25vdXMgb3BlcmF0aW9uLiBUaGVcbiAgcHJpbWFyeSB3YXkgb2YgaW50ZXJhY3Rpbmcgd2l0aCBhIHByb21pc2UgaXMgdGhyb3VnaCBpdHMgYHRoZW5gIG1ldGhvZCwgd2hpY2hcbiAgcmVnaXN0ZXJzIGNhbGxiYWNrcyB0byByZWNlaXZlIGVpdGhlciBhIHByb21pc2UncyBldmVudHVhbCB2YWx1ZSBvciB0aGUgcmVhc29uXG4gIHdoeSB0aGUgcHJvbWlzZSBjYW5ub3QgYmUgZnVsZmlsbGVkLlxuXG4gIFRlcm1pbm9sb2d5XG4gIC0tLS0tLS0tLS0tXG5cbiAgLSBgcHJvbWlzZWAgaXMgYW4gb2JqZWN0IG9yIGZ1bmN0aW9uIHdpdGggYSBgdGhlbmAgbWV0aG9kIHdob3NlIGJlaGF2aW9yIGNvbmZvcm1zIHRvIHRoaXMgc3BlY2lmaWNhdGlvbi5cbiAgLSBgdGhlbmFibGVgIGlzIGFuIG9iamVjdCBvciBmdW5jdGlvbiB0aGF0IGRlZmluZXMgYSBgdGhlbmAgbWV0aG9kLlxuICAtIGB2YWx1ZWAgaXMgYW55IGxlZ2FsIEphdmFTY3JpcHQgdmFsdWUgKGluY2x1ZGluZyB1bmRlZmluZWQsIGEgdGhlbmFibGUsIG9yIGEgcHJvbWlzZSkuXG4gIC0gYGV4Y2VwdGlvbmAgaXMgYSB2YWx1ZSB0aGF0IGlzIHRocm93biB1c2luZyB0aGUgdGhyb3cgc3RhdGVtZW50LlxuICAtIGByZWFzb25gIGlzIGEgdmFsdWUgdGhhdCBpbmRpY2F0ZXMgd2h5IGEgcHJvbWlzZSB3YXMgcmVqZWN0ZWQuXG4gIC0gYHNldHRsZWRgIHRoZSBmaW5hbCByZXN0aW5nIHN0YXRlIG9mIGEgcHJvbWlzZSwgZnVsZmlsbGVkIG9yIHJlamVjdGVkLlxuXG4gIEEgcHJvbWlzZSBjYW4gYmUgaW4gb25lIG9mIHRocmVlIHN0YXRlczogcGVuZGluZywgZnVsZmlsbGVkLCBvciByZWplY3RlZC5cblxuICBQcm9taXNlcyB0aGF0IGFyZSBmdWxmaWxsZWQgaGF2ZSBhIGZ1bGZpbGxtZW50IHZhbHVlIGFuZCBhcmUgaW4gdGhlIGZ1bGZpbGxlZFxuICBzdGF0ZS4gIFByb21pc2VzIHRoYXQgYXJlIHJlamVjdGVkIGhhdmUgYSByZWplY3Rpb24gcmVhc29uIGFuZCBhcmUgaW4gdGhlXG4gIHJlamVjdGVkIHN0YXRlLiAgQSBmdWxmaWxsbWVudCB2YWx1ZSBpcyBuZXZlciBhIHRoZW5hYmxlLlxuXG4gIFByb21pc2VzIGNhbiBhbHNvIGJlIHNhaWQgdG8gKnJlc29sdmUqIGEgdmFsdWUuICBJZiB0aGlzIHZhbHVlIGlzIGFsc28gYVxuICBwcm9taXNlLCB0aGVuIHRoZSBvcmlnaW5hbCBwcm9taXNlJ3Mgc2V0dGxlZCBzdGF0ZSB3aWxsIG1hdGNoIHRoZSB2YWx1ZSdzXG4gIHNldHRsZWQgc3RhdGUuICBTbyBhIHByb21pc2UgdGhhdCAqcmVzb2x2ZXMqIGEgcHJvbWlzZSB0aGF0IHJlamVjdHMgd2lsbFxuICBpdHNlbGYgcmVqZWN0LCBhbmQgYSBwcm9taXNlIHRoYXQgKnJlc29sdmVzKiBhIHByb21pc2UgdGhhdCBmdWxmaWxscyB3aWxsXG4gIGl0c2VsZiBmdWxmaWxsLlxuXG5cbiAgQmFzaWMgVXNhZ2U6XG4gIC0tLS0tLS0tLS0tLVxuXG4gIGBgYGpzXG4gIGxldCBwcm9taXNlID0gbmV3IFByb21pc2UoZnVuY3Rpb24ocmVzb2x2ZSwgcmVqZWN0KSB7XG4gICAgLy8gb24gc3VjY2Vzc1xuICAgIHJlc29sdmUodmFsdWUpO1xuXG4gICAgLy8gb24gZmFpbHVyZVxuICAgIHJlamVjdChyZWFzb24pO1xuICB9KTtcblxuICBwcm9taXNlLnRoZW4oZnVuY3Rpb24odmFsdWUpIHtcbiAgICAvLyBvbiBmdWxmaWxsbWVudFxuICB9LCBmdW5jdGlvbihyZWFzb24pIHtcbiAgICAvLyBvbiByZWplY3Rpb25cbiAgfSk7XG4gIGBgYFxuXG4gIEFkdmFuY2VkIFVzYWdlOlxuICAtLS0tLS0tLS0tLS0tLS1cblxuICBQcm9taXNlcyBzaGluZSB3aGVuIGFic3RyYWN0aW5nIGF3YXkgYXN5bmNocm9ub3VzIGludGVyYWN0aW9ucyBzdWNoIGFzXG4gIGBYTUxIdHRwUmVxdWVzdGBzLlxuXG4gIGBgYGpzXG4gIGZ1bmN0aW9uIGdldEpTT04odXJsKSB7XG4gICAgcmV0dXJuIG5ldyBQcm9taXNlKGZ1bmN0aW9uKHJlc29sdmUsIHJlamVjdCl7XG4gICAgICBsZXQgeGhyID0gbmV3IFhNTEh0dHBSZXF1ZXN0KCk7XG5cbiAgICAgIHhoci5vcGVuKCdHRVQnLCB1cmwpO1xuICAgICAgeGhyLm9ucmVhZHlzdGF0ZWNoYW5nZSA9IGhhbmRsZXI7XG4gICAgICB4aHIucmVzcG9uc2VUeXBlID0gJ2pzb24nO1xuICAgICAgeGhyLnNldFJlcXVlc3RIZWFkZXIoJ0FjY2VwdCcsICdhcHBsaWNhdGlvbi9qc29uJyk7XG4gICAgICB4aHIuc2VuZCgpO1xuXG4gICAgICBmdW5jdGlvbiBoYW5kbGVyKCkge1xuICAgICAgICBpZiAodGhpcy5yZWFkeVN0YXRlID09PSB0aGlzLkRPTkUpIHtcbiAgICAgICAgICBpZiAodGhpcy5zdGF0dXMgPT09IDIwMCkge1xuICAgICAgICAgICAgcmVzb2x2ZSh0aGlzLnJlc3BvbnNlKTtcbiAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgcmVqZWN0KG5ldyBFcnJvcignZ2V0SlNPTjogYCcgKyB1cmwgKyAnYCBmYWlsZWQgd2l0aCBzdGF0dXM6IFsnICsgdGhpcy5zdGF0dXMgKyAnXScpKTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH07XG4gICAgfSk7XG4gIH1cblxuICBnZXRKU09OKCcvcG9zdHMuanNvbicpLnRoZW4oZnVuY3Rpb24oanNvbikge1xuICAgIC8vIG9uIGZ1bGZpbGxtZW50XG4gIH0sIGZ1bmN0aW9uKHJlYXNvbikge1xuICAgIC8vIG9uIHJlamVjdGlvblxuICB9KTtcbiAgYGBgXG5cbiAgVW5saWtlIGNhbGxiYWNrcywgcHJvbWlzZXMgYXJlIGdyZWF0IGNvbXBvc2FibGUgcHJpbWl0aXZlcy5cblxuICBgYGBqc1xuICBQcm9taXNlLmFsbChbXG4gICAgZ2V0SlNPTignL3Bvc3RzJyksXG4gICAgZ2V0SlNPTignL2NvbW1lbnRzJylcbiAgXSkudGhlbihmdW5jdGlvbih2YWx1ZXMpe1xuICAgIHZhbHVlc1swXSAvLyA9PiBwb3N0c0pTT05cbiAgICB2YWx1ZXNbMV0gLy8gPT4gY29tbWVudHNKU09OXG5cbiAgICByZXR1cm4gdmFsdWVzO1xuICB9KTtcbiAgYGBgXG5cbiAgQGNsYXNzIFByb21pc2VcbiAgQHBhcmFtIHtGdW5jdGlvbn0gcmVzb2x2ZXJcbiAgVXNlZnVsIGZvciB0b29saW5nLlxuICBAY29uc3RydWN0b3JcbiovXG5cbnZhciBQcm9taXNlJDEgPSBmdW5jdGlvbiAoKSB7XG4gIGZ1bmN0aW9uIFByb21pc2UocmVzb2x2ZXIpIHtcbiAgICB0aGlzW1BST01JU0VfSURdID0gbmV4dElkKCk7XG4gICAgdGhpcy5fcmVzdWx0ID0gdGhpcy5fc3RhdGUgPSB1bmRlZmluZWQ7XG4gICAgdGhpcy5fc3Vic2NyaWJlcnMgPSBbXTtcblxuICAgIGlmIChub29wICE9PSByZXNvbHZlcikge1xuICAgICAgdHlwZW9mIHJlc29sdmVyICE9PSAnZnVuY3Rpb24nICYmIG5lZWRzUmVzb2x2ZXIoKTtcbiAgICAgIHRoaXMgaW5zdGFuY2VvZiBQcm9taXNlID8gaW5pdGlhbGl6ZVByb21pc2UodGhpcywgcmVzb2x2ZXIpIDogbmVlZHNOZXcoKTtcbiAgICB9XG4gIH1cblxuICAvKipcbiAgVGhlIHByaW1hcnkgd2F5IG9mIGludGVyYWN0aW5nIHdpdGggYSBwcm9taXNlIGlzIHRocm91Z2ggaXRzIGB0aGVuYCBtZXRob2QsXG4gIHdoaWNoIHJlZ2lzdGVycyBjYWxsYmFja3MgdG8gcmVjZWl2ZSBlaXRoZXIgYSBwcm9taXNlJ3MgZXZlbnR1YWwgdmFsdWUgb3IgdGhlXG4gIHJlYXNvbiB3aHkgdGhlIHByb21pc2UgY2Fubm90IGJlIGZ1bGZpbGxlZC5cbiAgIGBgYGpzXG4gIGZpbmRVc2VyKCkudGhlbihmdW5jdGlvbih1c2VyKXtcbiAgICAvLyB1c2VyIGlzIGF2YWlsYWJsZVxuICB9LCBmdW5jdGlvbihyZWFzb24pe1xuICAgIC8vIHVzZXIgaXMgdW5hdmFpbGFibGUsIGFuZCB5b3UgYXJlIGdpdmVuIHRoZSByZWFzb24gd2h5XG4gIH0pO1xuICBgYGBcbiAgIENoYWluaW5nXG4gIC0tLS0tLS0tXG4gICBUaGUgcmV0dXJuIHZhbHVlIG9mIGB0aGVuYCBpcyBpdHNlbGYgYSBwcm9taXNlLiAgVGhpcyBzZWNvbmQsICdkb3duc3RyZWFtJ1xuICBwcm9taXNlIGlzIHJlc29sdmVkIHdpdGggdGhlIHJldHVybiB2YWx1ZSBvZiB0aGUgZmlyc3QgcHJvbWlzZSdzIGZ1bGZpbGxtZW50XG4gIG9yIHJlamVjdGlvbiBoYW5kbGVyLCBvciByZWplY3RlZCBpZiB0aGUgaGFuZGxlciB0aHJvd3MgYW4gZXhjZXB0aW9uLlxuICAgYGBganNcbiAgZmluZFVzZXIoKS50aGVuKGZ1bmN0aW9uICh1c2VyKSB7XG4gICAgcmV0dXJuIHVzZXIubmFtZTtcbiAgfSwgZnVuY3Rpb24gKHJlYXNvbikge1xuICAgIHJldHVybiAnZGVmYXVsdCBuYW1lJztcbiAgfSkudGhlbihmdW5jdGlvbiAodXNlck5hbWUpIHtcbiAgICAvLyBJZiBgZmluZFVzZXJgIGZ1bGZpbGxlZCwgYHVzZXJOYW1lYCB3aWxsIGJlIHRoZSB1c2VyJ3MgbmFtZSwgb3RoZXJ3aXNlIGl0XG4gICAgLy8gd2lsbCBiZSBgJ2RlZmF1bHQgbmFtZSdgXG4gIH0pO1xuICAgZmluZFVzZXIoKS50aGVuKGZ1bmN0aW9uICh1c2VyKSB7XG4gICAgdGhyb3cgbmV3IEVycm9yKCdGb3VuZCB1c2VyLCBidXQgc3RpbGwgdW5oYXBweScpO1xuICB9LCBmdW5jdGlvbiAocmVhc29uKSB7XG4gICAgdGhyb3cgbmV3IEVycm9yKCdgZmluZFVzZXJgIHJlamVjdGVkIGFuZCB3ZSdyZSB1bmhhcHB5Jyk7XG4gIH0pLnRoZW4oZnVuY3Rpb24gKHZhbHVlKSB7XG4gICAgLy8gbmV2ZXIgcmVhY2hlZFxuICB9LCBmdW5jdGlvbiAocmVhc29uKSB7XG4gICAgLy8gaWYgYGZpbmRVc2VyYCBmdWxmaWxsZWQsIGByZWFzb25gIHdpbGwgYmUgJ0ZvdW5kIHVzZXIsIGJ1dCBzdGlsbCB1bmhhcHB5Jy5cbiAgICAvLyBJZiBgZmluZFVzZXJgIHJlamVjdGVkLCBgcmVhc29uYCB3aWxsIGJlICdgZmluZFVzZXJgIHJlamVjdGVkIGFuZCB3ZSdyZSB1bmhhcHB5Jy5cbiAgfSk7XG4gIGBgYFxuICBJZiB0aGUgZG93bnN0cmVhbSBwcm9taXNlIGRvZXMgbm90IHNwZWNpZnkgYSByZWplY3Rpb24gaGFuZGxlciwgcmVqZWN0aW9uIHJlYXNvbnMgd2lsbCBiZSBwcm9wYWdhdGVkIGZ1cnRoZXIgZG93bnN0cmVhbS5cbiAgIGBgYGpzXG4gIGZpbmRVc2VyKCkudGhlbihmdW5jdGlvbiAodXNlcikge1xuICAgIHRocm93IG5ldyBQZWRhZ29naWNhbEV4Y2VwdGlvbignVXBzdHJlYW0gZXJyb3InKTtcbiAgfSkudGhlbihmdW5jdGlvbiAodmFsdWUpIHtcbiAgICAvLyBuZXZlciByZWFjaGVkXG4gIH0pLnRoZW4oZnVuY3Rpb24gKHZhbHVlKSB7XG4gICAgLy8gbmV2ZXIgcmVhY2hlZFxuICB9LCBmdW5jdGlvbiAocmVhc29uKSB7XG4gICAgLy8gVGhlIGBQZWRnYWdvY2lhbEV4Y2VwdGlvbmAgaXMgcHJvcGFnYXRlZCBhbGwgdGhlIHdheSBkb3duIHRvIGhlcmVcbiAgfSk7XG4gIGBgYFxuICAgQXNzaW1pbGF0aW9uXG4gIC0tLS0tLS0tLS0tLVxuICAgU29tZXRpbWVzIHRoZSB2YWx1ZSB5b3Ugd2FudCB0byBwcm9wYWdhdGUgdG8gYSBkb3duc3RyZWFtIHByb21pc2UgY2FuIG9ubHkgYmVcbiAgcmV0cmlldmVkIGFzeW5jaHJvbm91c2x5LiBUaGlzIGNhbiBiZSBhY2hpZXZlZCBieSByZXR1cm5pbmcgYSBwcm9taXNlIGluIHRoZVxuICBmdWxmaWxsbWVudCBvciByZWplY3Rpb24gaGFuZGxlci4gVGhlIGRvd25zdHJlYW0gcHJvbWlzZSB3aWxsIHRoZW4gYmUgcGVuZGluZ1xuICB1bnRpbCB0aGUgcmV0dXJuZWQgcHJvbWlzZSBpcyBzZXR0bGVkLiBUaGlzIGlzIGNhbGxlZCAqYXNzaW1pbGF0aW9uKi5cbiAgIGBgYGpzXG4gIGZpbmRVc2VyKCkudGhlbihmdW5jdGlvbiAodXNlcikge1xuICAgIHJldHVybiBmaW5kQ29tbWVudHNCeUF1dGhvcih1c2VyKTtcbiAgfSkudGhlbihmdW5jdGlvbiAoY29tbWVudHMpIHtcbiAgICAvLyBUaGUgdXNlcidzIGNvbW1lbnRzIGFyZSBub3cgYXZhaWxhYmxlXG4gIH0pO1xuICBgYGBcbiAgIElmIHRoZSBhc3NpbWxpYXRlZCBwcm9taXNlIHJlamVjdHMsIHRoZW4gdGhlIGRvd25zdHJlYW0gcHJvbWlzZSB3aWxsIGFsc28gcmVqZWN0LlxuICAgYGBganNcbiAgZmluZFVzZXIoKS50aGVuKGZ1bmN0aW9uICh1c2VyKSB7XG4gICAgcmV0dXJuIGZpbmRDb21tZW50c0J5QXV0aG9yKHVzZXIpO1xuICB9KS50aGVuKGZ1bmN0aW9uIChjb21tZW50cykge1xuICAgIC8vIElmIGBmaW5kQ29tbWVudHNCeUF1dGhvcmAgZnVsZmlsbHMsIHdlJ2xsIGhhdmUgdGhlIHZhbHVlIGhlcmVcbiAgfSwgZnVuY3Rpb24gKHJlYXNvbikge1xuICAgIC8vIElmIGBmaW5kQ29tbWVudHNCeUF1dGhvcmAgcmVqZWN0cywgd2UnbGwgaGF2ZSB0aGUgcmVhc29uIGhlcmVcbiAgfSk7XG4gIGBgYFxuICAgU2ltcGxlIEV4YW1wbGVcbiAgLS0tLS0tLS0tLS0tLS1cbiAgIFN5bmNocm9ub3VzIEV4YW1wbGVcbiAgIGBgYGphdmFzY3JpcHRcbiAgbGV0IHJlc3VsdDtcbiAgIHRyeSB7XG4gICAgcmVzdWx0ID0gZmluZFJlc3VsdCgpO1xuICAgIC8vIHN1Y2Nlc3NcbiAgfSBjYXRjaChyZWFzb24pIHtcbiAgICAvLyBmYWlsdXJlXG4gIH1cbiAgYGBgXG4gICBFcnJiYWNrIEV4YW1wbGVcbiAgIGBgYGpzXG4gIGZpbmRSZXN1bHQoZnVuY3Rpb24ocmVzdWx0LCBlcnIpe1xuICAgIGlmIChlcnIpIHtcbiAgICAgIC8vIGZhaWx1cmVcbiAgICB9IGVsc2Uge1xuICAgICAgLy8gc3VjY2Vzc1xuICAgIH1cbiAgfSk7XG4gIGBgYFxuICAgUHJvbWlzZSBFeGFtcGxlO1xuICAgYGBgamF2YXNjcmlwdFxuICBmaW5kUmVzdWx0KCkudGhlbihmdW5jdGlvbihyZXN1bHQpe1xuICAgIC8vIHN1Y2Nlc3NcbiAgfSwgZnVuY3Rpb24ocmVhc29uKXtcbiAgICAvLyBmYWlsdXJlXG4gIH0pO1xuICBgYGBcbiAgIEFkdmFuY2VkIEV4YW1wbGVcbiAgLS0tLS0tLS0tLS0tLS1cbiAgIFN5bmNocm9ub3VzIEV4YW1wbGVcbiAgIGBgYGphdmFzY3JpcHRcbiAgbGV0IGF1dGhvciwgYm9va3M7XG4gICB0cnkge1xuICAgIGF1dGhvciA9IGZpbmRBdXRob3IoKTtcbiAgICBib29rcyAgPSBmaW5kQm9va3NCeUF1dGhvcihhdXRob3IpO1xuICAgIC8vIHN1Y2Nlc3NcbiAgfSBjYXRjaChyZWFzb24pIHtcbiAgICAvLyBmYWlsdXJlXG4gIH1cbiAgYGBgXG4gICBFcnJiYWNrIEV4YW1wbGVcbiAgIGBgYGpzXG4gICBmdW5jdGlvbiBmb3VuZEJvb2tzKGJvb2tzKSB7XG4gICB9XG4gICBmdW5jdGlvbiBmYWlsdXJlKHJlYXNvbikge1xuICAgfVxuICAgZmluZEF1dGhvcihmdW5jdGlvbihhdXRob3IsIGVycil7XG4gICAgaWYgKGVycikge1xuICAgICAgZmFpbHVyZShlcnIpO1xuICAgICAgLy8gZmFpbHVyZVxuICAgIH0gZWxzZSB7XG4gICAgICB0cnkge1xuICAgICAgICBmaW5kQm9vb2tzQnlBdXRob3IoYXV0aG9yLCBmdW5jdGlvbihib29rcywgZXJyKSB7XG4gICAgICAgICAgaWYgKGVycikge1xuICAgICAgICAgICAgZmFpbHVyZShlcnIpO1xuICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICBmb3VuZEJvb2tzKGJvb2tzKTtcbiAgICAgICAgICAgIH0gY2F0Y2gocmVhc29uKSB7XG4gICAgICAgICAgICAgIGZhaWx1cmUocmVhc29uKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9XG4gICAgICAgIH0pO1xuICAgICAgfSBjYXRjaChlcnJvcikge1xuICAgICAgICBmYWlsdXJlKGVycik7XG4gICAgICB9XG4gICAgICAvLyBzdWNjZXNzXG4gICAgfVxuICB9KTtcbiAgYGBgXG4gICBQcm9taXNlIEV4YW1wbGU7XG4gICBgYGBqYXZhc2NyaXB0XG4gIGZpbmRBdXRob3IoKS5cbiAgICB0aGVuKGZpbmRCb29rc0J5QXV0aG9yKS5cbiAgICB0aGVuKGZ1bmN0aW9uKGJvb2tzKXtcbiAgICAgIC8vIGZvdW5kIGJvb2tzXG4gIH0pLmNhdGNoKGZ1bmN0aW9uKHJlYXNvbil7XG4gICAgLy8gc29tZXRoaW5nIHdlbnQgd3JvbmdcbiAgfSk7XG4gIGBgYFxuICAgQG1ldGhvZCB0aGVuXG4gIEBwYXJhbSB7RnVuY3Rpb259IG9uRnVsZmlsbGVkXG4gIEBwYXJhbSB7RnVuY3Rpb259IG9uUmVqZWN0ZWRcbiAgVXNlZnVsIGZvciB0b29saW5nLlxuICBAcmV0dXJuIHtQcm9taXNlfVxuICAqL1xuXG4gIC8qKlxuICBgY2F0Y2hgIGlzIHNpbXBseSBzdWdhciBmb3IgYHRoZW4odW5kZWZpbmVkLCBvblJlamVjdGlvbilgIHdoaWNoIG1ha2VzIGl0IHRoZSBzYW1lXG4gIGFzIHRoZSBjYXRjaCBibG9jayBvZiBhIHRyeS9jYXRjaCBzdGF0ZW1lbnQuXG4gIGBgYGpzXG4gIGZ1bmN0aW9uIGZpbmRBdXRob3IoKXtcbiAgdGhyb3cgbmV3IEVycm9yKCdjb3VsZG4ndCBmaW5kIHRoYXQgYXV0aG9yJyk7XG4gIH1cbiAgLy8gc3luY2hyb25vdXNcbiAgdHJ5IHtcbiAgZmluZEF1dGhvcigpO1xuICB9IGNhdGNoKHJlYXNvbikge1xuICAvLyBzb21ldGhpbmcgd2VudCB3cm9uZ1xuICB9XG4gIC8vIGFzeW5jIHdpdGggcHJvbWlzZXNcbiAgZmluZEF1dGhvcigpLmNhdGNoKGZ1bmN0aW9uKHJlYXNvbil7XG4gIC8vIHNvbWV0aGluZyB3ZW50IHdyb25nXG4gIH0pO1xuICBgYGBcbiAgQG1ldGhvZCBjYXRjaFxuICBAcGFyYW0ge0Z1bmN0aW9ufSBvblJlamVjdGlvblxuICBVc2VmdWwgZm9yIHRvb2xpbmcuXG4gIEByZXR1cm4ge1Byb21pc2V9XG4gICovXG5cblxuICBQcm9taXNlLnByb3RvdHlwZS5jYXRjaCA9IGZ1bmN0aW9uIF9jYXRjaChvblJlamVjdGlvbikge1xuICAgIHJldHVybiB0aGlzLnRoZW4obnVsbCwgb25SZWplY3Rpb24pO1xuICB9O1xuXG4gIC8qKlxuICAgIGBmaW5hbGx5YCB3aWxsIGJlIGludm9rZWQgcmVnYXJkbGVzcyBvZiB0aGUgcHJvbWlzZSdzIGZhdGUganVzdCBhcyBuYXRpdmVcbiAgICB0cnkvY2F0Y2gvZmluYWxseSBiZWhhdmVzXG4gIFxuICAgIFN5bmNocm9ub3VzIGV4YW1wbGU6XG4gIFxuICAgIGBgYGpzXG4gICAgZmluZEF1dGhvcigpIHtcbiAgICAgIGlmIChNYXRoLnJhbmRvbSgpID4gMC41KSB7XG4gICAgICAgIHRocm93IG5ldyBFcnJvcigpO1xuICAgICAgfVxuICAgICAgcmV0dXJuIG5ldyBBdXRob3IoKTtcbiAgICB9XG4gIFxuICAgIHRyeSB7XG4gICAgICByZXR1cm4gZmluZEF1dGhvcigpOyAvLyBzdWNjZWVkIG9yIGZhaWxcbiAgICB9IGNhdGNoKGVycm9yKSB7XG4gICAgICByZXR1cm4gZmluZE90aGVyQXV0aGVyKCk7XG4gICAgfSBmaW5hbGx5IHtcbiAgICAgIC8vIGFsd2F5cyBydW5zXG4gICAgICAvLyBkb2Vzbid0IGFmZmVjdCB0aGUgcmV0dXJuIHZhbHVlXG4gICAgfVxuICAgIGBgYFxuICBcbiAgICBBc3luY2hyb25vdXMgZXhhbXBsZTpcbiAgXG4gICAgYGBganNcbiAgICBmaW5kQXV0aG9yKCkuY2F0Y2goZnVuY3Rpb24ocmVhc29uKXtcbiAgICAgIHJldHVybiBmaW5kT3RoZXJBdXRoZXIoKTtcbiAgICB9KS5maW5hbGx5KGZ1bmN0aW9uKCl7XG4gICAgICAvLyBhdXRob3Igd2FzIGVpdGhlciBmb3VuZCwgb3Igbm90XG4gICAgfSk7XG4gICAgYGBgXG4gIFxuICAgIEBtZXRob2QgZmluYWxseVxuICAgIEBwYXJhbSB7RnVuY3Rpb259IGNhbGxiYWNrXG4gICAgQHJldHVybiB7UHJvbWlzZX1cbiAgKi9cblxuXG4gIFByb21pc2UucHJvdG90eXBlLmZpbmFsbHkgPSBmdW5jdGlvbiBfZmluYWxseShjYWxsYmFjaykge1xuICAgIHZhciBwcm9taXNlID0gdGhpcztcbiAgICB2YXIgY29uc3RydWN0b3IgPSBwcm9taXNlLmNvbnN0cnVjdG9yO1xuXG4gICAgaWYgKGlzRnVuY3Rpb24oY2FsbGJhY2spKSB7XG4gICAgICByZXR1cm4gcHJvbWlzZS50aGVuKGZ1bmN0aW9uICh2YWx1ZSkge1xuICAgICAgICByZXR1cm4gY29uc3RydWN0b3IucmVzb2x2ZShjYWxsYmFjaygpKS50aGVuKGZ1bmN0aW9uICgpIHtcbiAgICAgICAgICByZXR1cm4gdmFsdWU7XG4gICAgICAgIH0pO1xuICAgICAgfSwgZnVuY3Rpb24gKHJlYXNvbikge1xuICAgICAgICByZXR1cm4gY29uc3RydWN0b3IucmVzb2x2ZShjYWxsYmFjaygpKS50aGVuKGZ1bmN0aW9uICgpIHtcbiAgICAgICAgICB0aHJvdyByZWFzb247XG4gICAgICAgIH0pO1xuICAgICAgfSk7XG4gICAgfVxuXG4gICAgcmV0dXJuIHByb21pc2UudGhlbihjYWxsYmFjaywgY2FsbGJhY2spO1xuICB9O1xuXG4gIHJldHVybiBQcm9taXNlO1xufSgpO1xuXG5Qcm9taXNlJDEucHJvdG90eXBlLnRoZW4gPSB0aGVuO1xuUHJvbWlzZSQxLmFsbCA9IGFsbDtcblByb21pc2UkMS5yYWNlID0gcmFjZTtcblByb21pc2UkMS5yZXNvbHZlID0gcmVzb2x2ZSQxO1xuUHJvbWlzZSQxLnJlamVjdCA9IHJlamVjdCQxO1xuUHJvbWlzZSQxLl9zZXRTY2hlZHVsZXIgPSBzZXRTY2hlZHVsZXI7XG5Qcm9taXNlJDEuX3NldEFzYXAgPSBzZXRBc2FwO1xuUHJvbWlzZSQxLl9hc2FwID0gYXNhcDtcblxuLypnbG9iYWwgc2VsZiovXG5mdW5jdGlvbiBwb2x5ZmlsbCgpIHtcbiAgdmFyIGxvY2FsID0gdm9pZCAwO1xuXG4gIGlmICh0eXBlb2YgZ2xvYmFsICE9PSAndW5kZWZpbmVkJykge1xuICAgIGxvY2FsID0gZ2xvYmFsO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBzZWxmICE9PSAndW5kZWZpbmVkJykge1xuICAgIGxvY2FsID0gc2VsZjtcbiAgfSBlbHNlIHtcbiAgICB0cnkge1xuICAgICAgbG9jYWwgPSBGdW5jdGlvbigncmV0dXJuIHRoaXMnKSgpO1xuICAgIH0gY2F0Y2ggKGUpIHtcbiAgICAgIHRocm93IG5ldyBFcnJvcigncG9seWZpbGwgZmFpbGVkIGJlY2F1c2UgZ2xvYmFsIG9iamVjdCBpcyB1bmF2YWlsYWJsZSBpbiB0aGlzIGVudmlyb25tZW50Jyk7XG4gICAgfVxuICB9XG5cbiAgdmFyIFAgPSBsb2NhbC5Qcm9taXNlO1xuXG4gIGlmIChQKSB7XG4gICAgdmFyIHByb21pc2VUb1N0cmluZyA9IG51bGw7XG4gICAgdHJ5IHtcbiAgICAgIHByb21pc2VUb1N0cmluZyA9IE9iamVjdC5wcm90b3R5cGUudG9TdHJpbmcuY2FsbChQLnJlc29sdmUoKSk7XG4gICAgfSBjYXRjaCAoZSkge1xuICAgICAgLy8gc2lsZW50bHkgaWdub3JlZFxuICAgIH1cblxuICAgIGlmIChwcm9taXNlVG9TdHJpbmcgPT09ICdbb2JqZWN0IFByb21pc2VdJyAmJiAhUC5jYXN0KSB7XG4gICAgICByZXR1cm47XG4gICAgfVxuICB9XG5cbiAgbG9jYWwuUHJvbWlzZSA9IFByb21pc2UkMTtcbn1cblxuLy8gU3RyYW5nZSBjb21wYXQuLlxuUHJvbWlzZSQxLnBvbHlmaWxsID0gcG9seWZpbGw7XG5Qcm9taXNlJDEuUHJvbWlzZSA9IFByb21pc2UkMTtcblxucmV0dXJuIFByb21pc2UkMTtcblxufSkpKTtcblxuXG5cbi8vIyBzb3VyY2VNYXBwaW5nVVJMPWVzNi1wcm9taXNlLm1hcFxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQge307IiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQge307IiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQge307IiwiLy8gc2hpbSBmb3IgdXNpbmcgcHJvY2VzcyBpbiBicm93c2VyXG52YXIgcHJvY2VzcyA9IG1vZHVsZS5leHBvcnRzID0ge307XG5cbi8vIGNhY2hlZCBmcm9tIHdoYXRldmVyIGdsb2JhbCBpcyBwcmVzZW50IHNvIHRoYXQgdGVzdCBydW5uZXJzIHRoYXQgc3R1YiBpdFxuLy8gZG9uJ3QgYnJlYWsgdGhpbmdzLiAgQnV0IHdlIG5lZWQgdG8gd3JhcCBpdCBpbiBhIHRyeSBjYXRjaCBpbiBjYXNlIGl0IGlzXG4vLyB3cmFwcGVkIGluIHN0cmljdCBtb2RlIGNvZGUgd2hpY2ggZG9lc24ndCBkZWZpbmUgYW55IGdsb2JhbHMuICBJdCdzIGluc2lkZSBhXG4vLyBmdW5jdGlvbiBiZWNhdXNlIHRyeS9jYXRjaGVzIGRlb3B0aW1pemUgaW4gY2VydGFpbiBlbmdpbmVzLlxuXG52YXIgY2FjaGVkU2V0VGltZW91dDtcbnZhciBjYWNoZWRDbGVhclRpbWVvdXQ7XG5cbmZ1bmN0aW9uIGRlZmF1bHRTZXRUaW1vdXQoKSB7XG4gICAgdGhyb3cgbmV3IEVycm9yKCdzZXRUaW1lb3V0IGhhcyBub3QgYmVlbiBkZWZpbmVkJyk7XG59XG5mdW5jdGlvbiBkZWZhdWx0Q2xlYXJUaW1lb3V0ICgpIHtcbiAgICB0aHJvdyBuZXcgRXJyb3IoJ2NsZWFyVGltZW91dCBoYXMgbm90IGJlZW4gZGVmaW5lZCcpO1xufVxuKGZ1bmN0aW9uICgpIHtcbiAgICB0cnkge1xuICAgICAgICBpZiAodHlwZW9mIHNldFRpbWVvdXQgPT09ICdmdW5jdGlvbicpIHtcbiAgICAgICAgICAgIGNhY2hlZFNldFRpbWVvdXQgPSBzZXRUaW1lb3V0O1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgY2FjaGVkU2V0VGltZW91dCA9IGRlZmF1bHRTZXRUaW1vdXQ7XG4gICAgICAgIH1cbiAgICB9IGNhdGNoIChlKSB7XG4gICAgICAgIGNhY2hlZFNldFRpbWVvdXQgPSBkZWZhdWx0U2V0VGltb3V0O1xuICAgIH1cbiAgICB0cnkge1xuICAgICAgICBpZiAodHlwZW9mIGNsZWFyVGltZW91dCA9PT0gJ2Z1bmN0aW9uJykge1xuICAgICAgICAgICAgY2FjaGVkQ2xlYXJUaW1lb3V0ID0gY2xlYXJUaW1lb3V0O1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgY2FjaGVkQ2xlYXJUaW1lb3V0ID0gZGVmYXVsdENsZWFyVGltZW91dDtcbiAgICAgICAgfVxuICAgIH0gY2F0Y2ggKGUpIHtcbiAgICAgICAgY2FjaGVkQ2xlYXJUaW1lb3V0ID0gZGVmYXVsdENsZWFyVGltZW91dDtcbiAgICB9XG59ICgpKVxuZnVuY3Rpb24gcnVuVGltZW91dChmdW4pIHtcbiAgICBpZiAoY2FjaGVkU2V0VGltZW91dCA9PT0gc2V0VGltZW91dCkge1xuICAgICAgICAvL25vcm1hbCBlbnZpcm9tZW50cyBpbiBzYW5lIHNpdHVhdGlvbnNcbiAgICAgICAgcmV0dXJuIHNldFRpbWVvdXQoZnVuLCAwKTtcbiAgICB9XG4gICAgLy8gaWYgc2V0VGltZW91dCB3YXNuJ3QgYXZhaWxhYmxlIGJ1dCB3YXMgbGF0dGVyIGRlZmluZWRcbiAgICBpZiAoKGNhY2hlZFNldFRpbWVvdXQgPT09IGRlZmF1bHRTZXRUaW1vdXQgfHwgIWNhY2hlZFNldFRpbWVvdXQpICYmIHNldFRpbWVvdXQpIHtcbiAgICAgICAgY2FjaGVkU2V0VGltZW91dCA9IHNldFRpbWVvdXQ7XG4gICAgICAgIHJldHVybiBzZXRUaW1lb3V0KGZ1biwgMCk7XG4gICAgfVxuICAgIHRyeSB7XG4gICAgICAgIC8vIHdoZW4gd2hlbiBzb21lYm9keSBoYXMgc2NyZXdlZCB3aXRoIHNldFRpbWVvdXQgYnV0IG5vIEkuRS4gbWFkZG5lc3NcbiAgICAgICAgcmV0dXJuIGNhY2hlZFNldFRpbWVvdXQoZnVuLCAwKTtcbiAgICB9IGNhdGNoKGUpe1xuICAgICAgICB0cnkge1xuICAgICAgICAgICAgLy8gV2hlbiB3ZSBhcmUgaW4gSS5FLiBidXQgdGhlIHNjcmlwdCBoYXMgYmVlbiBldmFsZWQgc28gSS5FLiBkb2Vzbid0IHRydXN0IHRoZSBnbG9iYWwgb2JqZWN0IHdoZW4gY2FsbGVkIG5vcm1hbGx5XG4gICAgICAgICAgICByZXR1cm4gY2FjaGVkU2V0VGltZW91dC5jYWxsKG51bGwsIGZ1biwgMCk7XG4gICAgICAgIH0gY2F0Y2goZSl7XG4gICAgICAgICAgICAvLyBzYW1lIGFzIGFib3ZlIGJ1dCB3aGVuIGl0J3MgYSB2ZXJzaW9uIG9mIEkuRS4gdGhhdCBtdXN0IGhhdmUgdGhlIGdsb2JhbCBvYmplY3QgZm9yICd0aGlzJywgaG9wZnVsbHkgb3VyIGNvbnRleHQgY29ycmVjdCBvdGhlcndpc2UgaXQgd2lsbCB0aHJvdyBhIGdsb2JhbCBlcnJvclxuICAgICAgICAgICAgcmV0dXJuIGNhY2hlZFNldFRpbWVvdXQuY2FsbCh0aGlzLCBmdW4sIDApO1xuICAgICAgICB9XG4gICAgfVxuXG5cbn1cbmZ1bmN0aW9uIHJ1bkNsZWFyVGltZW91dChtYXJrZXIpIHtcbiAgICBpZiAoY2FjaGVkQ2xlYXJUaW1lb3V0ID09PSBjbGVhclRpbWVvdXQpIHtcbiAgICAgICAgLy9ub3JtYWwgZW52aXJvbWVudHMgaW4gc2FuZSBzaXR1YXRpb25zXG4gICAgICAgIHJldHVybiBjbGVhclRpbWVvdXQobWFya2VyKTtcbiAgICB9XG4gICAgLy8gaWYgY2xlYXJUaW1lb3V0IHdhc24ndCBhdmFpbGFibGUgYnV0IHdhcyBsYXR0ZXIgZGVmaW5lZFxuICAgIGlmICgoY2FjaGVkQ2xlYXJUaW1lb3V0ID09PSBkZWZhdWx0Q2xlYXJUaW1lb3V0IHx8ICFjYWNoZWRDbGVhclRpbWVvdXQpICYmIGNsZWFyVGltZW91dCkge1xuICAgICAgICBjYWNoZWRDbGVhclRpbWVvdXQgPSBjbGVhclRpbWVvdXQ7XG4gICAgICAgIHJldHVybiBjbGVhclRpbWVvdXQobWFya2VyKTtcbiAgICB9XG4gICAgdHJ5IHtcbiAgICAgICAgLy8gd2hlbiB3aGVuIHNvbWVib2R5IGhhcyBzY3Jld2VkIHdpdGggc2V0VGltZW91dCBidXQgbm8gSS5FLiBtYWRkbmVzc1xuICAgICAgICByZXR1cm4gY2FjaGVkQ2xlYXJUaW1lb3V0KG1hcmtlcik7XG4gICAgfSBjYXRjaCAoZSl7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgICAvLyBXaGVuIHdlIGFyZSBpbiBJLkUuIGJ1dCB0aGUgc2NyaXB0IGhhcyBiZWVuIGV2YWxlZCBzbyBJLkUuIGRvZXNuJ3QgIHRydXN0IHRoZSBnbG9iYWwgb2JqZWN0IHdoZW4gY2FsbGVkIG5vcm1hbGx5XG4gICAgICAgICAgICByZXR1cm4gY2FjaGVkQ2xlYXJUaW1lb3V0LmNhbGwobnVsbCwgbWFya2VyKTtcbiAgICAgICAgfSBjYXRjaCAoZSl7XG4gICAgICAgICAgICAvLyBzYW1lIGFzIGFib3ZlIGJ1dCB3aGVuIGl0J3MgYSB2ZXJzaW9uIG9mIEkuRS4gdGhhdCBtdXN0IGhhdmUgdGhlIGdsb2JhbCBvYmplY3QgZm9yICd0aGlzJywgaG9wZnVsbHkgb3VyIGNvbnRleHQgY29ycmVjdCBvdGhlcndpc2UgaXQgd2lsbCB0aHJvdyBhIGdsb2JhbCBlcnJvci5cbiAgICAgICAgICAgIC8vIFNvbWUgdmVyc2lvbnMgb2YgSS5FLiBoYXZlIGRpZmZlcmVudCBydWxlcyBmb3IgY2xlYXJUaW1lb3V0IHZzIHNldFRpbWVvdXRcbiAgICAgICAgICAgIHJldHVybiBjYWNoZWRDbGVhclRpbWVvdXQuY2FsbCh0aGlzLCBtYXJrZXIpO1xuICAgICAgICB9XG4gICAgfVxuXG5cblxufVxudmFyIHF1ZXVlID0gW107XG52YXIgZHJhaW5pbmcgPSBmYWxzZTtcbnZhciBjdXJyZW50UXVldWU7XG52YXIgcXVldWVJbmRleCA9IC0xO1xuXG5mdW5jdGlvbiBjbGVhblVwTmV4dFRpY2soKSB7XG4gICAgaWYgKCFkcmFpbmluZyB8fCAhY3VycmVudFF1ZXVlKSB7XG4gICAgICAgIHJldHVybjtcbiAgICB9XG4gICAgZHJhaW5pbmcgPSBmYWxzZTtcbiAgICBpZiAoY3VycmVudFF1ZXVlLmxlbmd0aCkge1xuICAgICAgICBxdWV1ZSA9IGN1cnJlbnRRdWV1ZS5jb25jYXQocXVldWUpO1xuICAgIH0gZWxzZSB7XG4gICAgICAgIHF1ZXVlSW5kZXggPSAtMTtcbiAgICB9XG4gICAgaWYgKHF1ZXVlLmxlbmd0aCkge1xuICAgICAgICBkcmFpblF1ZXVlKCk7XG4gICAgfVxufVxuXG5mdW5jdGlvbiBkcmFpblF1ZXVlKCkge1xuICAgIGlmIChkcmFpbmluZykge1xuICAgICAgICByZXR1cm47XG4gICAgfVxuICAgIHZhciB0aW1lb3V0ID0gcnVuVGltZW91dChjbGVhblVwTmV4dFRpY2spO1xuICAgIGRyYWluaW5nID0gdHJ1ZTtcblxuICAgIHZhciBsZW4gPSBxdWV1ZS5sZW5ndGg7XG4gICAgd2hpbGUobGVuKSB7XG4gICAgICAgIGN1cnJlbnRRdWV1ZSA9IHF1ZXVlO1xuICAgICAgICBxdWV1ZSA9IFtdO1xuICAgICAgICB3aGlsZSAoKytxdWV1ZUluZGV4IDwgbGVuKSB7XG4gICAgICAgICAgICBpZiAoY3VycmVudFF1ZXVlKSB7XG4gICAgICAgICAgICAgICAgY3VycmVudFF1ZXVlW3F1ZXVlSW5kZXhdLnJ1bigpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIHF1ZXVlSW5kZXggPSAtMTtcbiAgICAgICAgbGVuID0gcXVldWUubGVuZ3RoO1xuICAgIH1cbiAgICBjdXJyZW50UXVldWUgPSBudWxsO1xuICAgIGRyYWluaW5nID0gZmFsc2U7XG4gICAgcnVuQ2xlYXJUaW1lb3V0KHRpbWVvdXQpO1xufVxuXG5wcm9jZXNzLm5leHRUaWNrID0gZnVuY3Rpb24gKGZ1bikge1xuICAgIHZhciBhcmdzID0gbmV3IEFycmF5KGFyZ3VtZW50cy5sZW5ndGggLSAxKTtcbiAgICBpZiAoYXJndW1lbnRzLmxlbmd0aCA+IDEpIHtcbiAgICAgICAgZm9yICh2YXIgaSA9IDE7IGkgPCBhcmd1bWVudHMubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgICAgIGFyZ3NbaSAtIDFdID0gYXJndW1lbnRzW2ldO1xuICAgICAgICB9XG4gICAgfVxuICAgIHF1ZXVlLnB1c2gobmV3IEl0ZW0oZnVuLCBhcmdzKSk7XG4gICAgaWYgKHF1ZXVlLmxlbmd0aCA9PT0gMSAmJiAhZHJhaW5pbmcpIHtcbiAgICAgICAgcnVuVGltZW91dChkcmFpblF1ZXVlKTtcbiAgICB9XG59O1xuXG4vLyB2OCBsaWtlcyBwcmVkaWN0aWJsZSBvYmplY3RzXG5mdW5jdGlvbiBJdGVtKGZ1biwgYXJyYXkpIHtcbiAgICB0aGlzLmZ1biA9IGZ1bjtcbiAgICB0aGlzLmFycmF5ID0gYXJyYXk7XG59XG5JdGVtLnByb3RvdHlwZS5ydW4gPSBmdW5jdGlvbiAoKSB7XG4gICAgdGhpcy5mdW4uYXBwbHkobnVsbCwgdGhpcy5hcnJheSk7XG59O1xucHJvY2Vzcy50aXRsZSA9ICdicm93c2VyJztcbnByb2Nlc3MuYnJvd3NlciA9IHRydWU7XG5wcm9jZXNzLmVudiA9IHt9O1xucHJvY2Vzcy5hcmd2ID0gW107XG5wcm9jZXNzLnZlcnNpb24gPSAnJzsgLy8gZW1wdHkgc3RyaW5nIHRvIGF2b2lkIHJlZ2V4cCBpc3N1ZXNcbnByb2Nlc3MudmVyc2lvbnMgPSB7fTtcblxuZnVuY3Rpb24gbm9vcCgpIHt9XG5cbnByb2Nlc3Mub24gPSBub29wO1xucHJvY2Vzcy5hZGRMaXN0ZW5lciA9IG5vb3A7XG5wcm9jZXNzLm9uY2UgPSBub29wO1xucHJvY2Vzcy5vZmYgPSBub29wO1xucHJvY2Vzcy5yZW1vdmVMaXN0ZW5lciA9IG5vb3A7XG5wcm9jZXNzLnJlbW92ZUFsbExpc3RlbmVycyA9IG5vb3A7XG5wcm9jZXNzLmVtaXQgPSBub29wO1xucHJvY2Vzcy5wcmVwZW5kTGlzdGVuZXIgPSBub29wO1xucHJvY2Vzcy5wcmVwZW5kT25jZUxpc3RlbmVyID0gbm9vcDtcblxucHJvY2Vzcy5saXN0ZW5lcnMgPSBmdW5jdGlvbiAobmFtZSkgeyByZXR1cm4gW10gfVxuXG5wcm9jZXNzLmJpbmRpbmcgPSBmdW5jdGlvbiAobmFtZSkge1xuICAgIHRocm93IG5ldyBFcnJvcigncHJvY2Vzcy5iaW5kaW5nIGlzIG5vdCBzdXBwb3J0ZWQnKTtcbn07XG5cbnByb2Nlc3MuY3dkID0gZnVuY3Rpb24gKCkgeyByZXR1cm4gJy8nIH07XG5wcm9jZXNzLmNoZGlyID0gZnVuY3Rpb24gKGRpcikge1xuICAgIHRocm93IG5ldyBFcnJvcigncHJvY2Vzcy5jaGRpciBpcyBub3Qgc3VwcG9ydGVkJyk7XG59O1xucHJvY2Vzcy51bWFzayA9IGZ1bmN0aW9uKCkgeyByZXR1cm4gMDsgfTtcbiIsIi8vIFRoZSBtb2R1bGUgY2FjaGVcbnZhciBfX3dlYnBhY2tfbW9kdWxlX2NhY2hlX18gPSB7fTtcblxuLy8gVGhlIHJlcXVpcmUgZnVuY3Rpb25cbmZ1bmN0aW9uIF9fd2VicGFja19yZXF1aXJlX18obW9kdWxlSWQpIHtcblx0Ly8gQ2hlY2sgaWYgbW9kdWxlIGlzIGluIGNhY2hlXG5cdHZhciBjYWNoZWRNb2R1bGUgPSBfX3dlYnBhY2tfbW9kdWxlX2NhY2hlX19bbW9kdWxlSWRdO1xuXHRpZiAoY2FjaGVkTW9kdWxlICE9PSB1bmRlZmluZWQpIHtcblx0XHRyZXR1cm4gY2FjaGVkTW9kdWxlLmV4cG9ydHM7XG5cdH1cblx0Ly8gQ3JlYXRlIGEgbmV3IG1vZHVsZSAoYW5kIHB1dCBpdCBpbnRvIHRoZSBjYWNoZSlcblx0dmFyIG1vZHVsZSA9IF9fd2VicGFja19tb2R1bGVfY2FjaGVfX1ttb2R1bGVJZF0gPSB7XG5cdFx0Ly8gbm8gbW9kdWxlLmlkIG5lZWRlZFxuXHRcdC8vIG5vIG1vZHVsZS5sb2FkZWQgbmVlZGVkXG5cdFx0ZXhwb3J0czoge31cblx0fTtcblxuXHQvLyBFeGVjdXRlIHRoZSBtb2R1bGUgZnVuY3Rpb25cblx0aWYgKCEobW9kdWxlSWQgaW4gX193ZWJwYWNrX21vZHVsZXNfXykpIHtcblx0XHRkZWxldGUgX193ZWJwYWNrX21vZHVsZV9jYWNoZV9fW21vZHVsZUlkXTtcblx0XHR2YXIgZSA9IG5ldyBFcnJvcihcIkNhbm5vdCBmaW5kIG1vZHVsZSAnXCIgKyBtb2R1bGVJZCArIFwiJ1wiKTtcblx0XHRlLmNvZGUgPSAnTU9EVUxFX05PVF9GT1VORCc7XG5cdFx0dGhyb3cgZTtcblx0fVxuXHRfX3dlYnBhY2tfbW9kdWxlc19fW21vZHVsZUlkXS5jYWxsKG1vZHVsZS5leHBvcnRzLCBtb2R1bGUsIG1vZHVsZS5leHBvcnRzLCBfX3dlYnBhY2tfcmVxdWlyZV9fKTtcblxuXHQvLyBSZXR1cm4gdGhlIGV4cG9ydHMgb2YgdGhlIG1vZHVsZVxuXHRyZXR1cm4gbW9kdWxlLmV4cG9ydHM7XG59XG5cbi8vIGV4cG9zZSB0aGUgbW9kdWxlcyBvYmplY3QgKF9fd2VicGFja19tb2R1bGVzX18pXG5fX3dlYnBhY2tfcmVxdWlyZV9fLm0gPSBfX3dlYnBhY2tfbW9kdWxlc19fO1xuXG4iLCJ2YXIgZGVmZXJyZWQgPSBbXTtcbl9fd2VicGFja19yZXF1aXJlX18uTyA9IChyZXN1bHQsIGNodW5rSWRzLCBmbiwgcHJpb3JpdHkpID0+IHtcblx0aWYoY2h1bmtJZHMpIHtcblx0XHRwcmlvcml0eSA9IHByaW9yaXR5IHx8IDA7XG5cdFx0Zm9yKHZhciBpID0gZGVmZXJyZWQubGVuZ3RoOyBpID4gMCAmJiBkZWZlcnJlZFtpIC0gMV1bMl0gPiBwcmlvcml0eTsgaS0tKSBkZWZlcnJlZFtpXSA9IGRlZmVycmVkW2kgLSAxXTtcblx0XHRkZWZlcnJlZFtpXSA9IFtjaHVua0lkcywgZm4sIHByaW9yaXR5XTtcblx0XHRyZXR1cm47XG5cdH1cblx0dmFyIG5vdEZ1bGZpbGxlZCA9IEluZmluaXR5O1xuXHRmb3IgKHZhciBpID0gMDsgaSA8IGRlZmVycmVkLmxlbmd0aDsgaSsrKSB7XG5cdFx0dmFyIFtjaHVua0lkcywgZm4sIHByaW9yaXR5XSA9IGRlZmVycmVkW2ldO1xuXHRcdHZhciBmdWxmaWxsZWQgPSB0cnVlO1xuXHRcdGZvciAodmFyIGogPSAwOyBqIDwgY2h1bmtJZHMubGVuZ3RoOyBqKyspIHtcblx0XHRcdGlmICgocHJpb3JpdHkgJiAxID09PSAwIHx8IG5vdEZ1bGZpbGxlZCA+PSBwcmlvcml0eSkgJiYgT2JqZWN0LmtleXMoX193ZWJwYWNrX3JlcXVpcmVfXy5PKS5ldmVyeSgoa2V5KSA9PiAoX193ZWJwYWNrX3JlcXVpcmVfXy5PW2tleV0oY2h1bmtJZHNbal0pKSkpIHtcblx0XHRcdFx0Y2h1bmtJZHMuc3BsaWNlKGotLSwgMSk7XG5cdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHRmdWxmaWxsZWQgPSBmYWxzZTtcblx0XHRcdFx0aWYocHJpb3JpdHkgPCBub3RGdWxmaWxsZWQpIG5vdEZ1bGZpbGxlZCA9IHByaW9yaXR5O1xuXHRcdFx0fVxuXHRcdH1cblx0XHRpZihmdWxmaWxsZWQpIHtcblx0XHRcdGRlZmVycmVkLnNwbGljZShpLS0sIDEpXG5cdFx0XHR2YXIgciA9IGZuKCk7XG5cdFx0XHRpZiAociAhPT0gdW5kZWZpbmVkKSByZXN1bHQgPSByO1xuXHRcdH1cblx0fVxuXHRyZXR1cm4gcmVzdWx0O1xufTsiLCJfX3dlYnBhY2tfcmVxdWlyZV9fLmcgPSAoZnVuY3Rpb24oKSB7XG5cdGlmICh0eXBlb2YgZ2xvYmFsVGhpcyA9PT0gJ29iamVjdCcpIHJldHVybiBnbG9iYWxUaGlzO1xuXHR0cnkge1xuXHRcdHJldHVybiB0aGlzIHx8IG5ldyBGdW5jdGlvbigncmV0dXJuIHRoaXMnKSgpO1xuXHR9IGNhdGNoIChlKSB7XG5cdFx0aWYgKHR5cGVvZiB3aW5kb3cgPT09ICdvYmplY3QnKSByZXR1cm4gd2luZG93O1xuXHR9XG59KSgpOyIsIl9fd2VicGFja19yZXF1aXJlX18ubyA9IChvYmosIHByb3ApID0+IChPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5LmNhbGwob2JqLCBwcm9wKSkiLCIvLyBkZWZpbmUgX19lc01vZHVsZSBvbiBleHBvcnRzXG5fX3dlYnBhY2tfcmVxdWlyZV9fLnIgPSAoZXhwb3J0cykgPT4ge1xuXHRpZih0eXBlb2YgU3ltYm9sICE9PSAndW5kZWZpbmVkJyAmJiBTeW1ib2wudG9TdHJpbmdUYWcpIHtcblx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgU3ltYm9sLnRvU3RyaW5nVGFnLCB7IHZhbHVlOiAnTW9kdWxlJyB9KTtcblx0fVxuXHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgJ19fZXNNb2R1bGUnLCB7IHZhbHVlOiB0cnVlIH0pO1xufTsiLCIvLyBubyBiYXNlVVJJXG5cbi8vIG9iamVjdCB0byBzdG9yZSBsb2FkZWQgYW5kIGxvYWRpbmcgY2h1bmtzXG4vLyB1bmRlZmluZWQgPSBjaHVuayBub3QgbG9hZGVkLCBudWxsID0gY2h1bmsgcHJlbG9hZGVkL3ByZWZldGNoZWRcbi8vIFtyZXNvbHZlLCByZWplY3QsIFByb21pc2VdID0gY2h1bmsgbG9hZGluZywgMCA9IGNodW5rIGxvYWRlZFxudmFyIGluc3RhbGxlZENodW5rcyA9IHtcblx0XCIvanMvYXBwXCI6IDAsXG5cdFwiY3NzL2ZsaWNraXR5LWlubGluZVwiOiAwLFxuXHRcImNzcy9lZGl0b3Itc3R5bGVcIjogMCxcblx0XCJjc3MvYXBwXCI6IDBcbn07XG5cbi8vIG5vIGNodW5rIG9uIGRlbWFuZCBsb2FkaW5nXG5cbi8vIG5vIHByZWZldGNoaW5nXG5cbi8vIG5vIHByZWxvYWRlZFxuXG4vLyBubyBITVJcblxuLy8gbm8gSE1SIG1hbmlmZXN0XG5cbl9fd2VicGFja19yZXF1aXJlX18uTy5qID0gKGNodW5rSWQpID0+IChpbnN0YWxsZWRDaHVua3NbY2h1bmtJZF0gPT09IDApO1xuXG4vLyBpbnN0YWxsIGEgSlNPTlAgY2FsbGJhY2sgZm9yIGNodW5rIGxvYWRpbmdcbnZhciB3ZWJwYWNrSnNvbnBDYWxsYmFjayA9IChwYXJlbnRDaHVua0xvYWRpbmdGdW5jdGlvbiwgZGF0YSkgPT4ge1xuXHR2YXIgW2NodW5rSWRzLCBtb3JlTW9kdWxlcywgcnVudGltZV0gPSBkYXRhO1xuXHQvLyBhZGQgXCJtb3JlTW9kdWxlc1wiIHRvIHRoZSBtb2R1bGVzIG9iamVjdCxcblx0Ly8gdGhlbiBmbGFnIGFsbCBcImNodW5rSWRzXCIgYXMgbG9hZGVkIGFuZCBmaXJlIGNhbGxiYWNrXG5cdHZhciBtb2R1bGVJZCwgY2h1bmtJZCwgaSA9IDA7XG5cdGlmKGNodW5rSWRzLnNvbWUoKGlkKSA9PiAoaW5zdGFsbGVkQ2h1bmtzW2lkXSAhPT0gMCkpKSB7XG5cdFx0Zm9yKG1vZHVsZUlkIGluIG1vcmVNb2R1bGVzKSB7XG5cdFx0XHRpZihfX3dlYnBhY2tfcmVxdWlyZV9fLm8obW9yZU1vZHVsZXMsIG1vZHVsZUlkKSkge1xuXHRcdFx0XHRfX3dlYnBhY2tfcmVxdWlyZV9fLm1bbW9kdWxlSWRdID0gbW9yZU1vZHVsZXNbbW9kdWxlSWRdO1xuXHRcdFx0fVxuXHRcdH1cblx0XHRpZihydW50aW1lKSB2YXIgcmVzdWx0ID0gcnVudGltZShfX3dlYnBhY2tfcmVxdWlyZV9fKTtcblx0fVxuXHRpZihwYXJlbnRDaHVua0xvYWRpbmdGdW5jdGlvbikgcGFyZW50Q2h1bmtMb2FkaW5nRnVuY3Rpb24oZGF0YSk7XG5cdGZvcig7aSA8IGNodW5rSWRzLmxlbmd0aDsgaSsrKSB7XG5cdFx0Y2h1bmtJZCA9IGNodW5rSWRzW2ldO1xuXHRcdGlmKF9fd2VicGFja19yZXF1aXJlX18ubyhpbnN0YWxsZWRDaHVua3MsIGNodW5rSWQpICYmIGluc3RhbGxlZENodW5rc1tjaHVua0lkXSkge1xuXHRcdFx0aW5zdGFsbGVkQ2h1bmtzW2NodW5rSWRdWzBdKCk7XG5cdFx0fVxuXHRcdGluc3RhbGxlZENodW5rc1tjaHVua0lkXSA9IDA7XG5cdH1cblx0cmV0dXJuIF9fd2VicGFja19yZXF1aXJlX18uTyhyZXN1bHQpO1xufVxuXG52YXIgY2h1bmtMb2FkaW5nR2xvYmFsID0gc2VsZltcIndlYnBhY2tDaHVua2VuZ2FnZV8yX3hcIl0gPSBzZWxmW1wid2VicGFja0NodW5rZW5nYWdlXzJfeFwiXSB8fCBbXTtcbmNodW5rTG9hZGluZ0dsb2JhbC5mb3JFYWNoKHdlYnBhY2tKc29ucENhbGxiYWNrLmJpbmQobnVsbCwgMCkpO1xuY2h1bmtMb2FkaW5nR2xvYmFsLnB1c2ggPSB3ZWJwYWNrSnNvbnBDYWxsYmFjay5iaW5kKG51bGwsIGNodW5rTG9hZGluZ0dsb2JhbC5wdXNoLmJpbmQoY2h1bmtMb2FkaW5nR2xvYmFsKSk7IiwiIiwiLy8gc3RhcnR1cFxuLy8gTG9hZCBlbnRyeSBtb2R1bGUgYW5kIHJldHVybiBleHBvcnRzXG4vLyBUaGlzIGVudHJ5IG1vZHVsZSBkZXBlbmRzIG9uIG90aGVyIGxvYWRlZCBjaHVua3MgYW5kIGV4ZWN1dGlvbiBuZWVkIHRvIGJlIGRlbGF5ZWRcbl9fd2VicGFja19yZXF1aXJlX18uTyh1bmRlZmluZWQsIFtcImNzcy9mbGlja2l0eS1pbmxpbmVcIixcImNzcy9lZGl0b3Itc3R5bGVcIixcImNzcy9hcHBcIl0sICgpID0+IChfX3dlYnBhY2tfcmVxdWlyZV9fKFwiLi9hc3NldHMvanMvYXBwLmpzXCIpKSlcbl9fd2VicGFja19yZXF1aXJlX18uTyh1bmRlZmluZWQsIFtcImNzcy9mbGlja2l0eS1pbmxpbmVcIixcImNzcy9lZGl0b3Itc3R5bGVcIixcImNzcy9hcHBcIl0sICgpID0+IChfX3dlYnBhY2tfcmVxdWlyZV9fKFwiLi9hc3NldHMvc2Nzcy9hcHAuc2Nzc1wiKSkpXG5fX3dlYnBhY2tfcmVxdWlyZV9fLk8odW5kZWZpbmVkLCBbXCJjc3MvZmxpY2tpdHktaW5saW5lXCIsXCJjc3MvZWRpdG9yLXN0eWxlXCIsXCJjc3MvYXBwXCJdLCAoKSA9PiAoX193ZWJwYWNrX3JlcXVpcmVfXyhcIi4vYXNzZXRzL3Njc3MvZWRpdG9yLXN0eWxlLnNjc3NcIikpKVxudmFyIF9fd2VicGFja19leHBvcnRzX18gPSBfX3dlYnBhY2tfcmVxdWlyZV9fLk8odW5kZWZpbmVkLCBbXCJjc3MvZmxpY2tpdHktaW5saW5lXCIsXCJjc3MvZWRpdG9yLXN0eWxlXCIsXCJjc3MvYXBwXCJdLCAoKSA9PiAoX193ZWJwYWNrX3JlcXVpcmVfXyhcIi4vYXNzZXRzL3Njc3MvZmxpY2tpdHktaW5saW5lLnNjc3NcIikpKVxuX193ZWJwYWNrX2V4cG9ydHNfXyA9IF9fd2VicGFja19yZXF1aXJlX18uTyhfX3dlYnBhY2tfZXhwb3J0c19fKTtcbiIsIiJdLCJuYW1lcyI6WyJyZXF1aXJlIiwicG9seWZpbGwiLCJ3aW5kb3ciLCJsb2NhdGlvbiIsInBhdGhuYW1lIiwiaW5jbHVkZXMiLCJkb2N1bWVudCIsImFkZEV2ZW50TGlzdGVuZXIiLCJvYnNlcnZlck9wdGlvbnMiLCJyb290Iiwicm9vdE1hcmdpbiIsInRocmVzaG9sZCIsImZhZGVJbkFuZFVwIiwiSW50ZXJzZWN0aW9uT2JzZXJ2ZXIiLCJlbnRyaWVzIiwiZm9yRWFjaCIsImVudHJ5IiwiaXNJbnRlcnNlY3RpbmciLCJ0YXJnZXQiLCJjbGFzc0xpc3QiLCJhZGQiLCJlbGVtZW50c1RvRmFkZUluQW5kVXAiLCJxdWVyeVNlbGVjdG9yQWxsIiwiZWxlbWVudCIsIm9ic2VydmUiLCJwYXJhbGxheEJhclNjYWxlIiwiZWxlbWVudHNUb1BhcmFsbGF4QmFyU2NhbGUiLCJzbGlkZUluRmFkZUluIiwiZWxlbWVudHNUb1NsaWRlSW5GYWRlSW4iLCJzbGlkZUluRmFkZUluUmV2IiwiZWxlbWVudHNUb1NsaWRlSW5GYWRlSW5SZXYiLCJzY2FsZVVwIiwiZWxlbWVudHNUb1NjYWxlVXAiLCJncmlkSXRlbXMiLCJpdGVtIiwiaW5kZXgiLCJjb25jYXQiLCJ0aWxlT2JzZXJ2ZXIiLCJkZWxheU51bSIsInVub2JzZXJ2ZSIsInRpbGVzIiwidGlsZSIsImltYWdlcyIsImltYWdlIiwib3BlbkxpZ2h0Ym94IiwibGlnaHRib3giLCJjcmVhdGVFbGVtZW50IiwiY2xhc3NOYW1lIiwiaWQiLCJjbG9zZUJ1dHRvbiIsImlubmVySFRNTCIsImxpZ2h0Ym94SW1hZ2UiLCJhbHQiLCJhcHBlbmRDaGlsZCIsImJvZHkiLCJldmVudCIsInByZXZlbnREZWZhdWx0IiwibGFyZ2VzdFNyYyIsImdldEF0dHJpYnV0ZSIsInNyY3NldCIsIm1heFdpZHRoIiwic3BsaXQiLCJfZW50cnkkdHJpbSRzcGxpdCIsInRyaW0iLCJfZW50cnkkdHJpbSRzcGxpdDIiLCJfc2xpY2VkVG9BcnJheSIsInVybCIsIndpZHRoIiwiZW5kc1dpdGgiLCJ3IiwicGFyc2VJbnQiLCJzcmMiLCJleGlzdGluZ0ZpZ2NhcHRpb24iLCJxdWVyeVNlbGVjdG9yIiwiY2xpY2tlZEZpZ2NhcHRpb24iLCJuZXh0RWxlbWVudFNpYmxpbmciLCJwYXJlbnROb2RlIiwicmVtb3ZlQ2hpbGQiLCJ0YWdOYW1lIiwiY2xvbmVkRmlnY2FwdGlvbiIsImNsb25lTm9kZSIsInNldEF0dHJpYnV0ZSIsImNsb3NlTGlnaHRib3giLCJyZW1vdmUiLCJyZW1vdmVFdmVudExpc3RlbmVyIiwiaGFuZGxlRXNjYXBlS2V5Iiwia2V5IiwiZW5oYW5jZUZvb3Rub3RlQWNjZXNzaWJpbGl0eSIsImZvb3Rub3RlIiwibGluayIsImV4aXN0aW5nVGV4dCIsInRleHRDb250ZW50IiwiYmFja2xpbmsiLCJtb2R1bGUiLCJleHBvcnRzIiwibmF2YmFyVG9nZ2xlciIsIm5hdmJhckRyb3Bkb3duIiwiZ2V0VG9nZ2xlcklkIiwiZm4iLCJsaXN0IiwiaSIsImxlbiIsImxlbmd0aCIsImNsb3NlTWVudXMiLCJqIiwiZHJvcGRvd25NZW51cyIsImsiLCJkcm9wZG93blRvZ2dsZXJzIiwidG9nZ2xlRHJvcGRvd24iLCJlIiwiaXNPcGVuIiwiY29udGFpbnMiLCJjbG9zZU1vYmlsZU1lbnUiLCJpc01vYmlsZU1lbnUiLCJzZXRNb2JpbGVNZW51U3RhdGUiLCJtYXRjaE1lZGlhIiwibWF0Y2hlcyIsInRvZ2dsZSIsInJlbW92ZUF0dHJpYnV0ZSIsInN5bmNNZW51U3RhdGUiLCJuYXZiYXIiLCJvbmNsaWNrIiwidGVhbUZpbHRlcnMiLCJ0b2dnbGVTZW1lc3RlciIsImFyZyIsImNsYXNzX25hbWVfMSIsImNsYXNzX25hbWVfMiIsInRpdGxlIiwiZ2V0RWxlbWVudHNCeUNsYXNzTmFtZSIsImNvbnRlbnQiLCJ4IiwieSIsInN0eWxlIiwidmlzaWJpbGl0eSIsIm1hcmdpblRvcCIsIm1hcmdpbkJvdHRvbSIsIm1heEhlaWdodCIsIm92ZXJmbG93IiwiY2hhbmdlQXJyb3dEaXJlY3Rpb24iLCJjbGFzc19uYW1lIiwidGl0bGVFbGVtZW50Iiwic2x1Z0NsYXNzIiwiQXJyYXkiLCJmcm9tIiwiZmluZCIsImluZGV4T2YiLCJzZW1lc3RlciIsInJlcGxhY2UiLCJqUXVlcnkiLCJvbiIsImRhdGEiLCJtb2RhbCIsImVhY2giLCJnZXQiLCJwYXVzZSIsImJvYXJkSXRlbSIsInRlYW1DYXRlZ29yaWVzIiwiZmlsdGVyVG9nZ2xlIiwic2lkZWJhciIsImNsb3NlQnRuIiwib3ZlcmxheSIsImlzTW9iaWxlU2lkZWJhciIsInNldFNpZGViYXJTdGF0ZSIsInN5bmNTaWRlYmFyU3RhdGUiLCJkaXNwbGF5IiwiZ2V0RWxlbWVudEJ5SWQiLCJidXR0b24iLCJzZXRUaW1lb3V0IiwiY29weUVtYmVkQ29kZSIsImNvZGVUZXh0Iiwic2VsZWN0IiwiZXhlY0NvbW1hbmQiLCJnZXRTZWxlY3Rpb24iLCJyZW1vdmVBbGxSYW5nZXMiXSwic291cmNlUm9vdCI6IiJ9