document.getElementById('predictForm').addEventListener('submit', function(e) {
  e.preventDefault();

  let d = parseFloat(document.getElementById('domestic').value);
  let f = parseFloat(document.getElementById('foreign').value);
  let r = parseFloat(document.getElementById('lastRate').value);

  // PPP forecast
  let ppp = r * (1 + (d - f));
  // Random Walk forecast
  let rwm = r;

  // Simple currency trend
  let trend = ppp > r ? "Currency likely depreciating" : "Currency likely appreciating";

  document.getElementById('results').innerHTML =
    `<p>PPP Model forecast: ${ppp.toFixed(2)}</p>
     <p>Random Walk Model forecast: ${rwm.toFixed(2)}</p>
     <p>${trend}</p>`;
});
