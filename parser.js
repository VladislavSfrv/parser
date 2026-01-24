function parsePage() {
  // Вспомогательные функции
  function getFirstNumber(textContent) {
    return +textContent.match(/\d+/)[0];
  }
  function getCurrency(key) {
    const obj = {
      "₽": "RUB",
      $: "USD",
    };
    return obj[key];
  }
  // Основые функции
  function getMetaInfo() {
    const language = document.documentElement.lang;
    const title = document.querySelector("title").textContent.split(" —")[0];
    const description = document.querySelector(
      "meta[name = description]",
    ).content;
    const keywords = document
      .querySelector("meta[name = keywords]")
      .content.split(",");
    const opengraph = {
      title,
      image: document.querySelector("meta[property = 'og:image']").content,
      type: document.querySelector("meta[property = 'og:type']").content,
    };

    return { language, title, description, keywords, opengraph };
  }

  function getProductInfo() {
    const productSection = document.querySelector(".product");
    const id = productSection.dataset.id;
    const name = productSection.querySelector(".title").textContent;
    const isLiked = productSection
      .querySelector(".like")
      .classList.contains("active");
    const tagsEl = productSection.querySelector(".tags");
    const tags = {
      category: [],
      label: [],
      discount: [],
    };
    Array.from(tagsEl.children).forEach((item) => {
      if (item.classList.contains("green")) {
        tags.category.push(item.textContent);
      } else if (item.classList.contains("blue")) {
        tags.label.push(item.textContent);
      } else {
        tags.discount.push(item.textContent);
      }
    });
    const price = getFirstNumber(
      productSection.querySelector(".price").textContent,
    );
    const oldPrice = getFirstNumber(
      productSection.querySelector(".price span").textContent,
    );
    const discount = oldPrice - price;
    const discountPercent = (discount / oldPrice) * 100 + "%";
    const currency = getCurrency(
      Array.from(productSection.querySelector(".price").textContent.trim())[0],
    );

    const properties = {};
    const propertiesId = productSection.querySelector(".properties");
    Array.from(propertiesId.children).forEach((item) => {
      properties[item.firstElementChild.textContent] =
        item.lastElementChild.textContent;
    });

    const description = productSection.querySelector(".description").innerHTML;

    const images = [];
    const imagesItems = productSection.querySelectorAll("nav img");
    imagesItems.forEach((item) => {
      images.push({ preview: item.src, full: item.dataset.src, alt: item.alt });
    });

    return {
      id,
      name,
      isLiked,
      tags,
      price,
      oldPrice,
      discount,
      discountPercent,
      currency,
      properties,
      description,
      images,
    };
  }

  function getSuggestedInfo() {
    const suggestedSection = document.querySelector(".suggested");
    const suggestedItems = suggestedSection.querySelectorAll(".items article");

    const suggested = [];
    suggestedItems.forEach((item) => {
      const name = item.querySelector("h3").textContent;
      const description = item.querySelector("p").textContent;
      const image = item.querySelector("img").src;
      const price = getFirstNumber(item.querySelector("b").textContent);
      const currency = getCurrency(
        Array.from(item.querySelector("b").textContent)[0],
      );
      suggested.push({ name, description, image, price, currency });
    });

    return suggested;
  }

  function getReviewsInfo() {
    const reviewsSection = document.querySelectorAll(".reviews article");

    const reviews = [];
    reviewsSection.forEach((item) => {
      const rating = item.querySelectorAll(".rating .filled").length;
      const authorId = item.querySelector(".author");
      const author = {
        avatar: authorId.querySelector("img").src,
        name: authorId.querySelector("span").textContent,
      };
      const titleId = item.querySelector("h3");
      const name = titleId.textContent;
      const description = titleId.nextElementSibling.textContent;
      const date = authorId.querySelector("i").textContent;

      reviews.push({ rating, author, name, description, date });
    });

    return reviews;
  }

  return {
    meta: getMetaInfo(),
    product: getProductInfo(),
    suggested: getSuggestedInfo(),
    reviews: getReviewsInfo(),
  };
}
