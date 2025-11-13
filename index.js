const viewMoreBtn = document.getElementById("view-more")
const responsiveHeading = document.getElementById("responsive-heading")
const hiddenArticles = document.querySelectorAll(".reveal")

viewMoreBtn.addEventListener("click", function() {
    hiddenArticles.forEach(function(article) {
        article.classList.toggle("hidden")
    })
    
    const isRevealed = [...hiddenArticles].some(article => !article.classList.contains("hidden"))
    
  
    viewMoreBtn.textContent = isRevealed? "View Less" : "View More"
    responsiveHeading.textContent = isRevealed? "Blog six" : "Blog three"
})