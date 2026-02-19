const like = document.querySelectorAll(".fa-solid")
like.forEach(function (item) {
  item.addEventListener("click", function () {
    // Toggle rəng
    if (item.style.color === "red") {
      item.style.color = "";
      item.parentElement.style.opacity = "";
      item.parentElement.style.boxShadow = "";
    } else {
      item.style.color = "red";
      item.parentElement.style.opacity = "0.9";
      item.parentElement.style.boxShadow = "4px 5px 8px grey";
    }
  });
});

  