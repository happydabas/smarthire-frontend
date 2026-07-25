const t=(r,e="USD",n="en-US")=>r==null||isNaN(r)?"":new Intl.NumberFormat(n,{style:"currency",currency:e,maximumFractionDigits:0}).format(r);export{t as f};
