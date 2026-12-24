// Start inventory requests while the browser loads the 3D modules.
function mergeLocations(data){
  const codes=new Map();
  for(const row of data){
    const key=row.code.trim().toLowerCase();
    if(!key)throw new Error('Thiếu mã vật tư');
    const first=codes.get(key);
    if(!first){
      codes.set(key,row);
      continue;
    }
    const {code,extraLocations=[],...location}=row;
    (first.extraLocations??=[]).push(location,...extraLocations);
  }
  return [...codes.values()];
}

async function fetchInventory(){
const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),15000);
try{const response=await fetch('./du-lieu/danh-sach.json?v=inventory-106',{signal:controller.signal});
if(!response.ok)throw new Error('Không tải được danh sách kệ');
const files=await response.json();
if(!Array.isArray(files)||files.some(f=>typeof f!=='string'||!/^ke-[a-z0-9-]+\.json$/.test(f))||new Set(files).size!==files.length)throw new Error('Danh sách kệ không hợp lệ');
const groups=await Promise.all(files.map(async file=>{const r=await fetch('./du-lieu/'+file+'?v=inventory-106',{signal:controller.signal});
if(!r.ok)throw new Error('Không tải được dữ liệu kệ');
const data=await r.json();
if(!Array.isArray(data))throw new Error('Dữ liệu kệ không hợp lệ');
return data}));
const data=groups.flat();

return mergeLocations(data);
}finally{clearTimeout(timeout)}
}

const initialInventory=fetchInventory().catch(error=>({error}));
