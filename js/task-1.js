const categoryItems = document.querySelectorAll("#categories .item");

const numberOfCategories = categoryItems.length;

console.log(`Number of categories: ${numberOfCategories}`);

categoryItems.forEach(item => {
    const categoryTitle = item.querySelector("h2").textContent;

    const subItems = item.querySelectorAll('ul li');
    const numberOfItems = subItems.length;

    console.log(`Category: ${categoryTitle}`);
    console.log(`Elements: ${numberOfItems}`);
})