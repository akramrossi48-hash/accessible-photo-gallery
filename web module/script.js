function upDate(previewPic) {
  console.log("Image focused or hovered");
  const imageDiv = document.getElementById("image");
  imageDiv.style.backgroundImage = `url(${previewPic.src})`;
  imageDiv.textContent = previewPic.alt;
}

function unDo() {
  console.log("Image blur or mouse leave");
  const imageDiv = document.getElementById("image");
  imageDiv.style.backgroundImage = "url('')";
  imageDiv.textContent = "Hover or focus on an image below";
}

function addTabIndex() {
  console.log("Page loaded – adding tabindex");
  const images = document.querySelectorAll(".gallery img");

  for (let i = 0; i < images.length; i++) {
    images[i].setAttribute("tabindex", "0");

    images[i].addEventListener("mouseover", function () {
      upDate(this);
    });

    images[i].addEventListener("mouseleave", function () {
      unDo();
    });

    images[i].addEventListener("focus", function () {
      upDate(this);
    });

    images[i].addEventListener("blur", function () {
      unDo();
    });
  }
}
