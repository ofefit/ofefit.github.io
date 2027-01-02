// OfeFit health tips. Update this file once a month.
// Key = month number ("01" = January). Each month repeats every year.
// Keep tips general: no weight-loss promises, no numbers on body weight, no food restriction.
window.OFEFIT_TIPS = {
  "01": {
    theme: "Start small, start now.",
    tips: {
      "Weight loss": "Fill half your plate with vegetables, a palm-sized portion of protein, and your fufu, banku or rice. No counting needed.",
      "Mobility": "Before you get out of bed, roll your ankles and gently circle your hips for two minutes.",
      "Overall wellness": "Keep a water bottle where you work and refill it twice before lunch.",
      "Strength": "Sit down and stand up from a sturdy chair ten times, then rest. Build to three rounds over the month.",
      "Emotional wellness": "Take a ten-minute walk with your phone in your pocket. Notice three things you can see and three you can hear."
    }
  }
};

document.addEventListener("DOMContentLoaded", function () {
  var data = window.OFEFIT_TIPS || {};
  var keys = Object.keys(data).sort();
  if (!keys.length) return;
  var month = String(new Date().getMonth() + 1).padStart(2, "0");
  // Use this month's tip, or the latest one written if this month isn't ready yet
  var key = data[month] ? month : keys[keys.length - 1];
  var t = data[key];

  var card = document.getElementById("health-tip");
  if (!card) return;
  document.getElementById("tip-theme").textContent = t.theme;
  var list = document.getElementById("tip-list");
  Object.keys(t.tips).forEach(function (label) {
    var li = document.createElement("li");
    var strong = document.createElement("strong");
    strong.textContent = label;
    li.appendChild(strong);
    li.appendChild(document.createTextNode(t.tips[label]));
    list.appendChild(li);
  });
  card.hidden = false;
});
