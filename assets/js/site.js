// Y-SIMAI website: menu button on small screens, and a date check so that
// seminars and events move from "Upcoming" to "Past" the day after they end,
// even if the nightly rebuild of the site did not run.
(function () {
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  var now = new Date();
  var today = now.getFullYear() * 10000 + (now.getMonth() + 1) * 100 + now.getDate();

  function updateEmpty(list) {
    var empty = list.nextElementSibling;
    if (empty && empty.classList.contains("empty")) {
      empty.hidden = list.querySelector(".item") !== null;
    }
  }

  document.querySelectorAll(".list-upcoming").forEach(function (upcoming) {
    var past = upcoming.parentNode.querySelector(".list-past");
    var expired = [];
    upcoming.querySelectorAll(".item").forEach(function (item) {
      if (parseInt(item.getAttribute("data-last"), 10) < today) expired.push(item);
    });
    // Upcoming is sorted oldest first, Past newest first.
    expired.forEach(function (item) {
      if (past) past.insertBefore(item, past.firstChild);
      else item.remove();
    });
    updateEmpty(upcoming);
    if (past) updateEmpty(past);
  });
})();
