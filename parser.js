function parsePage() {
  function getFirstMatch(textContent){
    return +textContent.match(/\d+/)[0]
  }

  function getCurrency(key){
    const currency = {
     "₽": "RUB",
     "$": "USD"
    }
    return currency[key]

  }

  function getMetaInfo(){
    const keywords = document.querySelector('meta[name="keywords"]').content.split(' ')
    const description = document.querySelector('meta[name="description"]').content
    const language = document.documentElement.lang
    const title = document.querySelector('title').textContent.split('—')[0].trim()
    const opengraph = {
      title,
      image: document.querySelector("meta[property='og:image']").content,
      type: document.querySelector("meta[property='og:type']").content
    }
    return {language,opengraph,title,description,keywords}
  }

  function getProductInfo(){
    const sectionProduct = document.querySelector('.product')
    const id = sectionProduct.dataset.id
    const name = sectionProduct.querySelector('.title').textContent
    const isLiked = sectionProduct.querySelector('.like').classList.contains('active')
    const tagsElement = sectionProduct.querySelector('.tags')
    const tags = {
      category:[],
      discount:[],
      label:[]
    }
    Array.from( tagsElement.children).forEach(child =>{
      if (child.classList.contains('green')) {
        tags.category.push(child.textContent)
      }else if(child.classList.contains('blue')){
        tags.label.push(child.textContent)
      }else{
        tags.discount.push(child.textContent)
      }
    })
    const priceEl = sectionProduct.querySelector(".price")
    const price = getFirstMatch(priceEl.textContent)
    const oldPrice = getFirstMatch(priceEl.querySelector('span').textContent)
    const discount = oldPrice - price
    const currency = getCurrency(priceEl.textContent.trim()[0])
    const discountPercent = discount / oldPrice * 100 + "%"
    const properties = {}
    const propertiesList = sectionProduct.querySelector('.properties')
    Array.from( propertiesList.children).forEach(list =>{
      const key = list.firstElementChild.textContent
      const value = list.lastElementChild.textContent
      properties[key] = value
      
    })
    const nav = sectionProduct.querySelector('nav')
    const images = []
    Array.from(nav.children).forEach(item => {
      const img = item.firstElementChild
      const preview = img.src
      const full = img.dataset.src
      const alt = img.alt
      images.push({preview,full,alt})
    })
    const description = sectionProduct.querySelector(".description").innerHTML
     return {id,name,isLiked,tags,price,oldPrice,discount,currency,discountPercent,properties,description,images}
  }

  function getSuggestedInfo(){
    const suggestedSection = document.querySelectorAll('.suggested article')
    const suggested = []
    suggestedSection.forEach(article =>{
      const name = article.querySelector('h3').textContent
      const description = article.querySelector('p').textContent
      const image = article.querySelector('img').src 
      const price =  getFirstMatch(article.querySelector('b').textContent)
      const currency = getCurrency(article.querySelector('b').textContent.split('')[0])
       suggested.push({name,description,image,price,currency})

    })
    return suggested
  }
  
  function getReviewsInfo(){
    const reviewsSection = document.querySelectorAll('.reviews article')
    const reviews = []
    reviewsSection.forEach(article =>{
      const rating = article.querySelectorAll('.filled').length
      const author = {
        name: article.querySelector('.author span').textContent,
        avatar: article.querySelector('.author img').src
      }
      const title = article.querySelector('.title').textContent
      const description = article.querySelector('p').textContent
      const date = article.querySelector('i')
      reviews.push({rating,author,title,description,date})
    })
    return reviews
  }
  return {
    meta: getMetaInfo(),
    product: getProductInfo(),
    suggested: getSuggestedInfo(),
    reviews: getReviewsInfo()
  };
}