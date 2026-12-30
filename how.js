// Small "How to download" steps. PC: in the empty part of the left menu, right under the links. Phone: a closed line under the first download button.
// It is always part of the page and never floats over anything.
{
const css = document.createElement('style');
css.textContent = `
#dlbox{color:#fff;font-size:12.5px;line-height:1.35;border:2px solid #ff2d3d;border-radius:16px;padding:0 12px;background:rgba(8,13,44,.62);flex:none}
#dlbox summary{cursor:pointer;font-size:14px;font-weight:800;padding:10px 0;list-style:none;display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:0}
#dlbox summary::-webkit-details-marker{display:none}
#dlbox summary:before{display:none}
#dlbox summary:after{content:"+";font-size:18px;line-height:1}
#dlbox[open] summary:after{content:"–"}
#dlbox ol{list-style:none;margin:0;padding:0 0 4px;display:grid;gap:0;counter-reset:h}
#dlbox li{counter-increment:h;position:relative;padding:8px 0 8px 29px;margin:0;border-top:1px solid rgba(255,255,255,.14)}
#dlbox li:before{content:counter(h);position:absolute;left:0;top:7px;width:19px;height:19px;border-radius:50%;background:#fff;color:#2a3fa8;font-size:11px;font-weight:900;line-height:19px;text-align:center}
#dlbox a{color:#fff;font-weight:800;text-decoration:underline}
#dlbox summary:focus-visible{outline:3px solid #ffd23d;outline-offset:2px}

main #dlbox{font-size:14.5px;max-width:420px;margin:14px 0 0;padding:0 14px}main #dlbox summary{font-size:15px;min-height:44px}main #dlbox li{min-height:20px}`;
document.head.append(css);
const box = document.createElement('details');
box.id = 'dlbox';
box.innerHTML = `<summary>How to download</summary><ol><li><a href="https://discord.gg/MXGHvv4Cec" target="_blank" rel="noopener">Join our Discord</a></li><li>Open <b>#download</b></li><li>Get free key, price <b>0</b></li><li>Press <b>Download SuperMax</b></li></ol>`;
const aside = document.querySelector('aside'), get = aside && aside.querySelector('.get'), cta = document.querySelector('main .act, main .cta');
const phone = matchMedia('(max-width:1000px)');
const place = () => {
  if (phone.matches || !get) { box.open = false; if (cta) cta.after(box); return; }
  get.before(box); box.open = true;
  if (aside.scrollHeight > aside.clientHeight + 1) box.open = false;   // low window: only the title line
};
place(); phone.addEventListener('change', place);
if (document.fonts) document.fonts.ready.then(() => { if (!phone.matches && box.open && aside.scrollHeight > aside.clientHeight + 1) box.open = false; });
}
