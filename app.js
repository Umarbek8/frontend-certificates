const certificates = Object.freeze({
  "FED-2026-001": Object.freeze({name:"Numonov Behruz",course:"Frontend Development",instructor:"Umarbek Hotamaliyev",issued:"30 November 2026"}),
  "FED-2026-002": Object.freeze({name:"Atamjonov Behruz",course:"Frontend Development",instructor:"Umarbek Hotamaliyev",issued:"30 November 2026"})
});
const form=document.getElementById("lookup");
const input=document.getElementById("certId");
const result=document.getElementById("result");
function addField(parent,label,value){
  const item=document.createElement("div");
  const caption=document.createElement("span");
  const strong=document.createElement("b");
  caption.textContent=label; strong.textContent=value;
  item.append(caption,strong); parent.append(item);
}
function verify(raw){
  const id=String(raw||"").trim().toUpperCase();
  input.value=id;
  result.replaceChildren();
  const cert=certificates[id];
  if(!cert){
    const message=document.createElement("div");
    message.className="notfound";
    message.textContent="No matching certificate was found. Please check the ID and try again.";
    result.append(message); return;
  }
  const card=document.createElement("article"); card.className="record";
  const status=document.createElement("div"); status.className="valid"; status.textContent="✓ CERTIFICATE RECORD FOUND";
  const name=document.createElement("h2"); name.className="student"; name.textContent=cert.name;
  const description=document.createElement("p");
  description.textContent="Successfully completed the "+cert.course+" course.";
  const grid=document.createElement("div"); grid.className="meta";
  addField(grid,"Certificate ID",id);
  addField(grid,"Issue date",cert.issued);
  addField(grid,"Instructor",cert.instructor);
  addField(grid,"Record status","Issued");
  card.append(status,name,description,grid); result.append(card);
}
form.addEventListener("submit",event=>{event.preventDefault();verify(input.value)});
const params=new URLSearchParams(location.search);
const requestedId=params.get("id");
if(requestedId)verify(requestedId);