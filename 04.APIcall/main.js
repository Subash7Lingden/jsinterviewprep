const postlistContainer = document.querySelector(".post-list-container");

// fetch api using XHR
function fetchUsingXHR() {
  const xhr = new XMLHttpRequest();
  xhr.open("GET", "https://jsonplaceholder.typicode.com/posts");
  xhr.responseType = "json";
  xhr.send();

  xhr.onload = () => {
    if (xhr.status === 200) {
      displayResults(xhr.response);
    } else {
      console.log("some error occured");
    }
  };
}
function fetchUsingFetchMethod() {
  const fetchRequest = fetch("https://jsonplaceholder.typicode.com/posts", {
    method: "GET",
  });

  fetchRequest
    .then((response) => response.json())
    .then((result) => displayResults(result))
    .catch((e) => console.log(e));
}

async function fetchUsingAsyncAwaitMethod() {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
        method: "GET",   
    });
    
    const result = await response.json();
    displayResults(result)

    console.log('==============');
    console.log(result);
    console.log('==============');
    
    
    
}
function helperMethod(method, url){
 const promise = new Promise((resolve,reject)=> {
    const xhr = new XMLHttpRequest();
    xhr.open(method,url);
    xhr.responseType = 'json';
    xhr.send();

    xhr.onload = ()=> {
        if(xhr.status === 200){
            resolve(xhr.response)
        } else {
            reject(xhr.response)
        }
    }
 })
 
 return promise;
}

async function fetchUsingXHRAndAsyncAwait(){

    const response = await helperMethod('GET', "https://jsonplaceholder.typicode.com/posts");
    displayResults(response)
    console.log('====================================');
    console.log(response);
    console.log('====================================');
}


function displayResults(post) {
  postlistContainer.innerHTML = post
    .map(
      (postItem) => `
        <div class="post-item">
        <h3>${postItem.title}</h3>
        <p>${postItem.body}</p>
        </div>`,
    )
    .join("");
}

// fetchUsingXHR();

// fetchUsingFetchMethod()

// fetchUsingAsyncAwaitMethod()
fetchUsingXHRAndAsyncAwait()