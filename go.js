/* Prep Library is now Aarambh: send visitors to the same page at the new address. */
(function () {
  var rest = location.pathname.replace(/^\/prep-library\/?/, "");
  location.replace("https://dsvega899-dotcom.github.io/aarambh/" + rest + location.search + location.hash);
})();
