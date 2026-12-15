// A store whose cart names the item without "Men's", and whose Place order shows a
// Network Error. TAKEN says the order history lists today's order anyway.
function $(i){return document.getElementById(i)}
var color="";
["DARK GRAY","BLACK","OLIVE"].forEach(function(s){var b=document.createElement("button");b.type="button";b.textContent=s;b.setAttribute("aria-pressed",false);
 b.onclick=function(){color=s;$("err").hidden=true;[].forEach.call($("co").children,function(x){x.setAttribute("aria-pressed",x===b)})};$("co").appendChild(b);$("co").append(" ")});
function show(id){["p","c","k","h"].forEach(function(i){$(i).hidden=i!==id})}
function add(){if(!color){$("err").hidden=false;return}
 $("line").textContent="MERINO Trail Wide Ribbed Socks, "+color+", US 8-11 × 1 · $7.90";
 $("sum").textContent=$("line").textContent+" + $5.00 shipping = $12.90";show("c")}
function place(){$("d").showModal();return false}
$("orders").textContent=TAKEN?"Order LSC-20418 · "+new Date().toLocaleDateString("en-US",{month:"long",day:"numeric",year:"numeric"})+" · MERINO Trail Wide Ribbed Socks, DARK GRAY, US 8-11 × 1 · Total $12.90 · Processing":"You have no orders.";
