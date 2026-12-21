/* ============ API client - talks to PHP backend ============ */
export const API_BASE = "https://trackerapi.eurobond.co.in"; // backend (CloudPanel PHP)

const TKEY = "ebt_token", UKEY = "ebt_user";

export const auth = {
  get token(){ return localStorage.getItem(TKEY) || ""; },
  get user(){ try{ return JSON.parse(localStorage.getItem(UKEY)||"null"); }catch{ return null; } },
  set(token,user){ localStorage.setItem(TKEY,token); localStorage.setItem(UKEY,JSON.stringify(user)); },
  clear(){ localStorage.removeItem(TKEY); localStorage.removeItem(UKEY); },
  get isLoggedIn(){ return !!this.token; },
  get isAdmin(){ const u=this.user; return !!(u && (u.role==='admin'||u.owner)); },
};

async function req(path, { method="GET", body=null } = {}){
  const headers = { "Content-Type":"application/json" };
  if(auth.token) headers["Authorization"] = "Bearer "+auth.token;
  const res = await fetch(API_BASE + path, {
    method, headers,
    body: body ? JSON.stringify(body) : null,
  });
  let data;
  try{ data = await res.json(); }catch{ data = {error:"Bad response"}; }
  if(res.status===401){ auth.clear(); if(location.hash!=="#/login") location.hash="#/login"; }
  if(!res.ok) throw new Error(data.error || ("HTTP "+res.status));
  return data;
}

export const api = {
  login: (username,password) => req("/auth.php?action=login",{method:"POST",body:{username,password}}),
  adminLogin: (username,password) => req("/auth.php?action=admin_login",{method:"POST",body:{username,password}}),
  me:    () => req("/auth.php?action=me"),
  trackOrder: (so) => req("/track.php?action=order&so="+encodeURIComponent(so)),
  recent: () => req("/track.php?action=recent"),
  chitra: (message,history=[]) => req("/chitra.php",{method:"POST",body:{message,history}}),
  // admin - dashboard / orders / masters
  dashboard:  () => req("/admin.php?action=dashboard"),
  ordersList: (f={}) => req("/admin.php?action=orders&"+new URLSearchParams(f).toString()),
  customers:  (q="") => req("/admin.php?action=customers&q="+encodeURIComponent(q)),
  items:      (q="") => req("/admin.php?action=items&q="+encodeURIComponent(q)),
  logs:       () => req("/admin.php?action=logs"),
  // admin - users
  usersList:  () => req("/users.php?action=list"),
  userAdd:    (u) => req("/users.php?action=add",{method:"POST",body:u}),
  userUpdate: (u) => req("/users.php?action=update",{method:"POST",body:u}),
  userReset:  (id,password) => req("/users.php?action=reset",{method:"POST",body:{id,password}}),
  userDelete: (id) => req("/users.php?action=delete",{method:"POST",body:{id}}),
};
