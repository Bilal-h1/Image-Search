const accessKey = "KQJWzkrGZ-9HdMKugpNo9LZ7fVIAHTfqRg3kBIGhqp4";
const searchForm = document.getElementById("search-form");
const searchBox = document.getElementById("search-box");
const searchResult = document.getElementById("search-result");
const loader = document.getElementById("loader");
let keyword = "";
let page = 1;
let isFetching = false;
async function searchImages() {
  keyword = searchBox.value.trim();
  if (!keyword) return;
  loader.classList.remove("hidden");
  isFetching = true;

  try {
    const url = `https://api.unsplash.com/search/photos?page=${page}&query=${keyword}&client_id=${accessKey}&per_page=12`;
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    if (page === 1) searchResult.innerHTML = "";
    const results = data.results;
    if (results.length === 0 && page === 1) {
      searchResult.innerHTML = "<p style='text-align:center;'>No results found!</p>";
      loader.classList.add("hidden");
      isFetching = false;
      return;
    }

    results.forEach((result) => {
      const image = document.createElement("img");
      image.src = result.urls.small;
      image.alt = result.alt_description;
      const imageLink = document.createElement("a");
      imageLink.href = result.links.html;
      imageLink.target = "_blank";
      imageLink.appendChild(image);
      searchResult.appendChild(imageLink);
    });

    loader.classList.add("hidden");
    isFetching = false;
  } catch (error) {
    loader.classList.add("hidden");
    isFetching = false;
    console.error("Fetch failed:", error);
    if (error.message.includes("401") || error.message.includes("403")) {
      alert("Unauthorized or API key issue. Check your Unsplash Access Key.");
    } else if (error.message.includes("Failed to fetch")) {
      alert("Cannot connect to Unsplash API. Run on localhost or a server.");
    } else {
      alert("Error fetching images. Please try again!");
    }
  }
}

searchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  page = 1;
  searchImages();
});

window.addEventListener("scroll", () => {
  if (isFetching) return;
  const { scrollTop, scrollHeight, clientHeight } = document.documentElement;
  if (scrollTop + clientHeight >= scrollHeight - 5) {
    page++;
    searchImages();
  }
});