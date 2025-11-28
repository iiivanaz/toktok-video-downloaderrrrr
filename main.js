
document.getElementById("download-btn").addEventListener("click", async () => {
let url=document.getElementById("input-url").value;
let status=document.getElementById("status");
status.innerText="Processing...";
try{
let res=await fetch("https://www.tikwm.com/api/",{
method:"POST",
headers:{"content-type":"application/x-www-form-urlencoded; charset=UTF-8"},
body:`url=${encodeURIComponent(url)}&hd=1`
});
let data=await res.json();
if(data.data&&data.data.play){
status.innerText="Downloading...";
window.open(data.data.play,"_blank");
}else status.innerText="Failed. Link invalid / API blocked.";
}catch{status.innerText="Server error.";}
});
