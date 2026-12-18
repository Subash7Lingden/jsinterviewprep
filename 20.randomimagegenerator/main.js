const imagesWrapper = document.querySelector(".images-wrapper");
const loadMoreImagesBtn = document.querySelector(".load-more-images");

let count = 1;

function fetchRandomImages(getCount) {
  for (let i = getCount; i < getCount + 5; i++) {
    const imgElement = document.createElement("img");
    imgElement.src = `https://picsum.photos/300?random=${i}`;
    imgElement.alt = "Random image";
    imagesWrapper.appendChild(imgElement);
  }
}

fetchRandomImages(count);

loadMoreImagesBtn.addEventListener('click', () => {
   fetchRandomImages((count += 5)); 
})
