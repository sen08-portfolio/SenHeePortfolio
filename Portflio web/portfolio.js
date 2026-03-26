// ================= POPUP SYSTEM =================
const popup = document.getElementById("popup");
const popupFrame = document.getElementById("popupFrame");
const closeBtn = document.getElementById("closePopup");

// open video (called from HTML onclick)
function openVideo(videoId){
  popup.classList.add("active");

  popupFrame.src = 
    "https://www.youtube.com/embed/" + videoId + "?autoplay=1&rel=0";
}

// close popup
function closePopup(){
  popup.classList.remove("active");

  // stop video completely
  popupFrame.src = "";
}

// close button
closeBtn.addEventListener("click", closePopup);

// click outside video closes
popup.addEventListener("click", (e)=>{
  if(e.target === popup){
    closePopup();
  }
});

// ESC key closes (THIS is what makes it feel premium)
document.addEventListener("keydown", (e)=>{
  if(e.key === "Escape"){
    closePopup();
  }
});