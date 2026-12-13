{
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const yt = id => "https://www.youtube.com/watch?v=" + id;

  const card = it => {
    const thumb = it.video
      ? `<a class="thumb" href="${yt(it.video)}" target="_blank" rel="noopener" aria-label="Watch ${esc(it.title)} video">
           <img src="https://i.ytimg.com/vi/${esc(it.video)}/hqdefault.jpg" alt="" loading="lazy" onerror="this.remove()">
           <span class="ph">${esc(it.title)}</span><span class="play"></span></a>`
      : `<div class="thumb"><span class="ph">${esc(it.title)}</span></div>`;
    const links = [];
    if (it.video) links.push(`<a href="${yt(it.video)}" target="_blank" rel="noopener">Video</a>`);
    return `<article class="card">${thumb}<div class="body"><h4>${esc(it.title)}</h4><p>${esc(it.desc)}</p><div class="links">${links.join("")}</div></div></article>`;
  };

  const fill = (id, list) => { document.getElementById(id).innerHTML = list.map(card).join(""); };

  fill("g-games", GAMES);
  fill("g-engine", ENGINE);
  fill("g-research", RESEARCH);
  document.getElementById("pubs").innerHTML = PUBS.map(p => `<li>${esc(p)}</li>`).join("");
  document.getElementById("yr").textContent = new Date().getFullYear();
}
