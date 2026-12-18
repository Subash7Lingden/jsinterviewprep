const postListContainer = document.querySelector(".posts-container");
const progressBar = document.querySelector(".progress-bar");

function fetchListOfPosts() {
  fetch("https://dummyjson.com/posts", {
    method: "GET",
  })
    .then((response) => response.json())
    .then((result) => displayPostList(result.posts));
}

function displayPostList(getPosts) {
  getPosts.forEach((postItem) => {
    const postItemWrappeer = document.createElement("div");
    postItemWrappeer.classList.add("post-item-wrapper");

    const postTitle = document.createElement("p");
    postTitle.textContent = postItem.title;

    const postBody = document.createElement("p");
    postBody.textContent = postItem.body;

    const postTags = document.createElement("div");
    postTags.textContent = postItem.tags.map((tagItem) => tagItem).join(",");
    postTags.classList.add("post-tags");

    postItemWrappeer.appendChild(postTitle);
    postItemWrappeer.appendChild(postBody);
    postItemWrappeer.appendChild(postTags);

    postListContainer.appendChild(postItemWrappeer);
  });
}

fetchListOfPosts();

window.addEventListener("scroll", handleScroll);

function handleScroll() {
    const scrollTop = window.scrollY;

    const scrollHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const scrollPercentage =
        scrollHeight > 0
            ? (scrollTop / scrollHeight) * 100
            : 0;

    progressBar.style.width = `${scrollPercentage}%`;
}