(function() {
  const DIV_ID = '__ai_screen_blackout__';
  let blackoutDiv = document.getElementById(DIV_ID);

  if (blackoutDiv) {
    blackoutDiv.remove();
  } else {
    blackoutDiv = document.createElement('div');
    blackoutDiv.id = DIV_ID;
    blackoutDiv.style.position = 'fixed';
    blackoutDiv.style.top = '0';
    blackoutDiv.style.left = '0';
    blackoutDiv.style.width = '100vw';
    blackoutDiv.style.height = '100vh';
    blackoutDiv.style.backgroundColor = 'black';
    blackoutDiv.style.zIndex = '1000000';
    blackoutDiv.style.pointerEvents = 'auto';
    document.body.appendChild(blackoutDiv);
  }
})();
