// Decorative progress ornament. RunningStatus already announces the turn to AT.
function makeIndicator(compact=false) {
  const node=document.createElement('span');
  node.className=compact?'ww-pearl ww-tiny':'ww-pearl ww-large';
  node.setAttribute('aria-hidden','true');
  const tail='<path d="M32 43C31 36 28 35 23 33Q17 30 17 22Q28 21 32 31Q36 21 47 22Q47 30 41 33C36 35 34 36 34 43Z" fill="#5365c4" stroke="#394ca7" stroke-width="1.4" stroke-linejoin="round"/>'+
    '<path d="M20 24Q27 25 29 31Q23 30 20 24M44 24Q37 25 35 31Q41 30 44 24" fill="#86ddff"/>'+
    '<path d="M22 42Q27 39 32 42T43 42" fill="none" stroke="#398bc3" stroke-width="2.6" stroke-linecap="round"/>';
  const star='<path d="M32 17Q34 29 46 32Q34 34 32 47Q30 34 18 32Q30 29 32 17" fill="#5964cb"/>';
  node.innerHTML='<svg viewBox="0 0 64 64" aria-hidden="true" focusable="false" fill="none">'+
    '<circle cx="32" cy="32" r="28" fill="#f9fcff" fill-opacity=".94" stroke="#ffffff" stroke-width="3"/>'+
    '<circle cx="32" cy="32" r="24.5" stroke="#d5e1fa" stroke-width="3"/>'+
    (compact?star:tail)+
    '<g class="ww-orbit" stroke-linecap="round">'+
    '<path d="M8 38A24.7 24.7 0 0 1 36 7.6" stroke="#5563cc" stroke-width="'+(compact?7:4.2)+'"/>'+
    '<path d="M8 38A24.7 24.7 0 0 1 13.5 15.7" stroke="#519be5" stroke-width="'+(compact?7:4.2)+'"/>'+
    '<circle cx="37" cy="8" r="'+(compact?6:4.5)+'" fill="#8edfff" stroke="#5363c4" stroke-width="1.8"/>'+
    '<circle cx="35.8" cy="6.8" r="1.45" fill="white"/>'+
    '<circle cx="12.6" cy="47.2" r="3.5" fill="#47bdde"/><circle cx="21.7" cy="54.3" r="2.6" fill="#68d4e2"/>'+
    '<circle cx="32.5" cy="56.5" r="1.85" fill="#69cee8"/>'+
    '<path d="M54 35Q55 41 61 42Q55 43 54 49Q53 43 47 42Q53 41 54 35Z" fill="#ffd678" stroke="#cd8144" stroke-width="1.25" stroke-linejoin="round"/>'+
    '</g></svg>';
  if(compact)return node;
  const zone=document.createElement('div');
  zone.className='ww-signal';
  zone.setAttribute('aria-hidden','true');
  zone.append(node);
  return zone;
}
