import{r as S,i as T,P as A,S as P,a as C,e,U as $,o as E,C as f,b as D,f as M,c as I,d as O,s as j,w as N,g as U}from"./studio-header.CfBSMNwM.js";import"./detectLocale.-L9zab28.js";const o={locale:S(),category:"all",wordmarkAnim:"breathe",showAllProjects:!1},x=document.getElementById("studioHeaderMount"),L=document.getElementById("studioMainMount"),B=["all","web","design","video"];function H(){return A.filter(t=>o.category==="all"||t.category===o.category)}function m(){if(!L)return;const t=$[o.locale];B.includes(o.category)||(o.category="all");const i=H(),c=o.showAllProjects?i:i.slice(0,3),r=Math.max(0,i.length-c.length),d=M(o.locale,i.length),p=B.map(l=>[l,t.categories[l]]);L.innerHTML=`
    <section class="pf-workspace" id="portfolio-grid">
      <div class="pf-controls">
        <div class="pf-tablist-wrap">
          <div class="pf-tablist" role="tablist" aria-label="Portfolio categories">
            ${p.map(([l,u])=>`
                <button
                  type="button"
                  role="tab"
                  class="pf-tab"
                  aria-selected="${o.category===l}"
                  data-category="${l}"
                >${e(u)}</button>`).join("")}
          </div>
        </div>
      </div>

      ${i.length===0?`<p style="text-align:center;color:var(--text-muted);padding:48px 0;">${e(t.emptyState)}</p>`:`<div class="pf-grid">
              ${c.map(l=>`
                    <article class="pf-card" id="case-${e(l.id)}">
                      <div class="pf-card__media">
                        <img src="${e(l.thumbnail)}" alt="${e(l.title[o.locale])}" decoding="async" />
                      </div>
                      <header>
                        <h2>${e(l.title[o.locale])}</h2>
                      </header>
                      <div class="pf-card__content">
                        <p class="pf-card__summary">${e(l.summary[o.locale])}</p>
                      </div>
                      <footer>
                        <button type="button" class="pf-btn-detail" data-open-case="${e(l.id)}">
                          <span>${e(t.btnDetails)}</span>
                          <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
                        </button>
                      </footer>
                    </article>`).join("")}
            </div>`}

      ${r>0?`<div class="pf-load-more-wrap">
              <button type="button" class="hero__cta-btn hero__cta-btn--secondary pf-load-more-btn" id="showMoreProjectsBtn">
                <span class="pf-load-more-label">
                  <span>${e(d.action)}</span>
                  <span class="pf-load-more-count">${e(d.count)}</span>
                </span>
                <i class="fa-solid fa-chevron-down" aria-hidden="true"></i>
              </button>
            </div>`:""}
    </section>

    <span id="about" aria-hidden="true"></span>
    <section class="pf-contacts" id="contacts">
      <div class="pf-contacts__header">
        <h2 class="pf-contacts__title">${e(f.heading[o.locale])}</h2>
        <p class="pf-contacts__sub">${e(f.subheading[o.locale])}</p>
      </div>

      <div class="pf-contacts__grid">
        ${f.authors.map(l=>`
          <article class="pf-author-card" data-contact-scope="${e(I[o.locale].defaultTopic)}">
            <div class="pf-author-card__head">
              <div id="${e(l.photoId)}" class="author-img" role="img" aria-label="${e(l.name[o.locale])}"></div>
              <div class="pf-author-card__identity">
                <h3 class="pf-author-card__name">${e(l.name[o.locale])}</h3>
                <span class="pf-author-card__role">${e(l.role[o.locale])}</span>
              </div>
            </div>
            <p class="pf-author-card__bio">${e(l.bio[o.locale])}</p>
            <div class="pf-author-card__actions">
              <div class="pf-author-socials">
                ${l.links.map(u=>`
                  <a href="${e(u.href)}" target="_blank" rel="noopener noreferrer" class="pf-social-sq" aria-label="${e(u.label)}" title="${e(u.label)}">
                    <i class="${e(u.icon)}" aria-hidden="true"></i>
                  </a>`).join("")}
              </div>
              <button type="button" class="pf-btn-order" data-contact-scope="${e(I[o.locale].defaultTopic)}">
                <span>${e(f.writeBtn[o.locale])}</span>
                <i class="fa-solid fa-paper-plane" aria-hidden="true"></i>
              </button>
            </div>
          </article>`).join("")}
      </div>
    </section>

    <footer class="pf-footer">
      <div class="pf-footer__inner">
        <div>
          <a href="#hero" class="pf-footer__brand-row">
            ${D(28)}
            <span>FOMA CREATIVE</span>
          </a>
          <p style="margin:12px 0 0;font-size:0.86rem;color:var(--text-muted);max-width:340px;">
            ${e(t.heroDesc)}
          </p>
        </div>

        <div>
          <h4 class="pf-footer__col-title">${e(f.sitemapTitle[o.locale])}</h4>
          <ul class="pf-footer__list">
            <li><a href="#hero">${e(t.navHome)}</a></li>
            <li><a href="#portfolio-grid">${e(t.navPortfolio)}</a></li>
            <li><a href="/${o.locale}/blog/">${e(t.navBlog)}</a></li>
            <li><a href="/${o.locale}/store/">${e(t.navStore)}</a></li>
            <li><a href="#contacts">${e(t.navContacts)}</a></li>
            <li><a href="/${o.locale}/privacy/">Privacy Policy</a></li>
          </ul>
        </div>

        <div>
          <h4 class="pf-footer__col-title">${e(f.directTitle[o.locale])}</h4>
          <ul class="pf-footer__list">
            <li><a href="mailto:foma.creative.studio@gmail.com">foma.creative.studio@gmail.com</a></li>
            <li><a href="https://t.me/mrsky1001" target="_blank" rel="noopener noreferrer">Telegram · @mrsky1001</a></li>
            <li><a href="https://t.me/foma_des" target="_blank" rel="noopener noreferrer">Telegram · @foma_des</a></li>
            <li><a href="https://github.com/mrsky1001" target="_blank" rel="noopener noreferrer">GitHub · mrsky1001</a></li>
          </ul>
        </div>
      </div>

      <div class="pf-footer__bottom">
        ${e(t.footerNote)} · FOMA Creative Studio © 2026
      </div>
    </footer>

    <dialog id="caseDialog" closedby="any" aria-labelledby="caseDialogTitle">
      <div class="dlg-body" id="caseDialogBody"></div>
    </dialog>

    <dialog id="lightboxDialog" closedby="any" aria-label="${e(t.btnFullscreen)}">
      <div class="lightbox-stage" id="lightboxStage"></div>
    </dialog>
  `,q(),window.particleEngine?.updateHeight?.()}function F(t,i,a,c){const r=document.getElementById("lightboxDialog"),d=document.getElementById("lightboxStage");if(!r||!d||t.length===0)return;const p=$[o.locale];let l=(i%t.length+t.length)%t.length;d.innerHTML=`
    <form method="dialog">
      <button type="submit" class="lightbox-close" aria-label="${e(p.btnClose)}">✕</button>
    </form>
    ${t.length>1?`<button type="button" class="lightbox-nav lightbox-nav--prev" id="lightboxPrev" aria-label="${e(p.btnPrevPhoto)}">
             <i class="fa-solid fa-chevron-left" aria-hidden="true"></i>
           </button>`:""}
    <img class="lightbox-img" id="lightboxImg" src="${e(t[l])}" alt="${e(a)}" />
    ${t.length>1?`<button type="button" class="lightbox-nav lightbox-nav--next" id="lightboxNext" aria-label="${e(p.btnNextPhoto)}">
             <i class="fa-solid fa-chevron-right" aria-hidden="true"></i>
           </button>
           <div class="lightbox-counter" id="lightboxCounter">${l+1} / ${t.length}</div>`:""}
  `;const u=document.getElementById("lightboxImg"),h=document.getElementById("lightboxCounter"),n=s=>{l=(s%t.length+t.length)%t.length,u&&(u.src=t[l]),h&&(h.textContent=`${l+1} / ${t.length}`),c?.(l)};document.getElementById("lightboxPrev")?.addEventListener("click",s=>{s.stopPropagation(),n(l-1)}),document.getElementById("lightboxNext")?.addEventListener("click",s=>{s.stopPropagation(),n(l+1)}),d.onclick=s=>{s.target.closest("button")||r.close()};const g=s=>{r.hasAttribute("open")&&(t.length>1&&s.key==="ArrowLeft"?(s.preventDefault(),n(l-1)):t.length>1&&s.key==="ArrowRight"&&(s.preventDefault(),n(l+1)))};document.addEventListener("keydown",g),r.addEventListener("close",()=>{document.removeEventListener("keydown",g),d.onclick=null},{once:!0}),r.showModal()}let b=!1;function _(){try{return new URLSearchParams(window.location.search).get("project")}catch{return null}}function y(t,i=!1){try{const a=new URL(window.location.href);t?a.searchParams.set("project",t):a.searchParams.delete("project"),i?window.history.replaceState(t?{caseId:t}:null,"",a.toString()):window.history.pushState(t?{caseId:t}:null,"",a.toString())}catch{}}function v(t,i=!0){const a=A.find(n=>n.id===t),c=document.getElementById("caseDialog"),r=document.getElementById("caseDialogBody");if(!a||!c||!r)return;i&&_()!==a.id&&y(a.id,!1);const d=$[o.locale],p=P[a.status],l=a.gallery&&a.gallery.length?a.gallery:[a.thumbnail];let u=0;r.innerHTML=`
    <div class="dlg-top">
      <div>
        <div class="dlg-brand-row">
          <div class="dlg-wordmark" aria-hidden="true">${C("FOMA")}</div>
          <span class="studio-status studio-status--${p.cls}">${e(p.label[o.locale])}</span>
          <span class="pf-author-chip">${e(a.clientLabel[o.locale])} · ${e(a.year)}</span>
        </div>
        <h2 class="dlg-title" id="caseDialogTitle">${e(a.title[o.locale])}</h2>
      </div>
      <form method="dialog">
        <button type="submit" class="dlg-close" aria-label="Close">✕</button>
      </form>
    </div>

    <div class="dlg-media">
      ${a.video?`<video controls playsinline poster="${e(a.thumbnail)}"><source src="${e(a.video)}" type="video/mp4" /></video>`:`<img id="dlgMainImg" src="${e(l[0])}" alt="${e(a.title[o.locale])}" />
             <button type="button" class="dlg-zoom-btn" id="dlgZoomBtn" aria-label="${e(d.btnFullscreen)}" title="${e(d.btnFullscreen)}">
               <i class="fa-solid fa-expand" aria-hidden="true"></i>
             </button>`}
      ${!a.video&&l.length>1?`<div class="dlg-thumbs">
              ${l.map((n,g)=>`
                  <button type="button" class="dlg-thumb-btn ${g===0?"is-active":""}" data-slide="${e(n)}" data-slide-idx="${g}">
                    <img src="${e(n)}" alt="Preview ${g+1}" />
                  </button>`).join("")}
            </div>`:""}
    </div>

    <div class="dlg-info">
      <p style="margin:0;line-height:1.65;color:var(--text-main);">${e(a.details[o.locale])}</p>
      <div class="pf-stack">
        ${a.stack.map(n=>`<span class="pf-stack-pill">${e(n)}</span>`).join("")}
      </div>
      <div class="dlg-actions">
        <button type="button" class="hero__cta-btn hero__cta-btn--primary" id="dlgOrderBtn">
          <span>${e(d.btnOrderLike)}</span>
          <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
        </button>
        ${a.demoUrl?`<a href="${e(a.demoUrl)}" target="_blank" rel="noopener noreferrer" class="pf-btn-detail">
                 <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
                 <span>${e(d.btnOpenLive)}</span>
               </a>`:""}
        ${a.repoUrl?`<a href="${e(a.repoUrl)}" target="_blank" rel="noopener noreferrer" class="pf-btn-detail">
                 <i class="fa-brands fa-github" aria-hidden="true"></i>
                 <span>${e(d.btnOpenRepo)}</span>
               </a>`:""}
      </div>
    </div>
  `;const h=n=>{u=n;const g=document.getElementById("dlgMainImg");g&&l[n]&&(g.src=l[n]),r.querySelectorAll("[data-slide-idx]").forEach(s=>{s.classList.toggle("is-active",Number(s.dataset.slideIdx)===n)})};if(r.querySelectorAll("[data-slide-idx]").forEach(n=>{n.addEventListener("click",()=>{const g=Number(n.dataset.slideIdx||"0");h(g)})}),!a.video){const n=()=>F(l,u,a.title[o.locale],h);document.getElementById("dlgMainImg")?.addEventListener("click",n),document.getElementById("dlgZoomBtn")?.addEventListener("click",n)}document.getElementById("dlgOrderBtn")?.addEventListener("click",()=>{b=!0,c.close(),b=!1,y(null,!0),E(a.orderScope,a)}),c.showModal()}function q(){document.querySelectorAll("[data-category]").forEach(a=>{a.addEventListener("click",()=>{o.category=a.dataset.category,o.showAllProjects=!1,m()})}),document.getElementById("showMoreProjectsBtn")?.addEventListener("click",()=>{o.showAllProjects=!0,m()}),document.querySelectorAll("[data-open-case]").forEach(a=>{a.addEventListener("click",()=>v(a.dataset.openCase))}),document.querySelectorAll("[data-contact-scope]").forEach(a=>{a.addEventListener("click",c=>{if(c.target.closest(".pf-author-socials"))return;c.stopPropagation();const r=a.dataset.contactScope;E(r,void 0,"contact")})});const t=document.getElementById("caseDialog"),i=document.getElementById("lightboxDialog");[t,i].forEach(a=>{a&&(N(a),a.addEventListener("close",()=>{a.returnValue="",a===t&&!b&&y(null,!0)}))})}function R(){O(t=>{o.wordmarkAnim=t}),j(o.wordmarkAnim),document.getElementById("heroOrderBtn")?.addEventListener("click",t=>{t.preventDefault(),E("Web / Extensions / Design")}),document.querySelectorAll("[data-scroll-portfolio]").forEach(t=>{t.addEventListener("click",i=>{i.preventDefault(),document.getElementById("portfolio-grid")?.scrollIntoView({behavior:"smooth"})})}),document.querySelectorAll("[data-scroll-contacts]").forEach(t=>{t.addEventListener("click",i=>{i.preventDefault(),document.getElementById("contacts")?.scrollIntoView({behavior:"smooth"})})})}window.addEventListener("popstate",()=>{const t=_(),i=document.getElementById("caseDialog"),a=document.getElementById("lightboxDialog");t?v(t,!1):i?.hasAttribute("open")&&(a?.hasAttribute("open")&&a.close(),b=!0,i.close(),b=!1)});function w(){const t=document.getElementById("portfolio-grid");if(!t)return;const i=t.getBoundingClientRect(),a=Math.min(340,window.innerHeight*.45),c=i.top<=a&&i.bottom>110;U(c)}window.addEventListener("scroll",w,{passive:!0});window.addEventListener("resize",w,{passive:!0});x&&T({mode:"home",mountEl:x,locale:o.locale,onJumpCase:t=>{o.category="all",o.showAllProjects=!0,m(),v(t)},onPortfolioNavigate:()=>{o.category="all",o.showAllProjects=!1,m(),document.getElementById("portfolio-grid")?.scrollIntoView({behavior:"smooth"})}});m();R();w();const k=_();k?v(k,!1):window.location.hash==="#about"&&window.setTimeout(()=>{document.getElementById("contacts")?.scrollIntoView({behavior:"smooth"})},150);
