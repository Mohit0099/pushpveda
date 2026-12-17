const shop = {
  whatsapp: '918287319903',
  hero: 'images/hero.jpg',
  mobileHero: 'images/mobile.jpg',
  packaging: 'images/pushpveda.jpg',
  sample: true, // Set to false after verifying products and prices.
  // Sample catalogue. Each pack pairs its label with a price in rupees.
  products: [
    {name:'Premium Makhana', category:'Makhana', image:'images/makhana.jpg', packs:[['100 g',149],['250 g',349],['500 g',649]]},
    {name:'California Almonds', category:'Dry Fruits', image:'images/almonds.jpg', packs:[['250 g',299],['500 g',569],['1 kg',1099]]},
    {name:'Whole Cashews', category:'Dry Fruits', image:'images/cashews.jpg', packs:[['250 g',329],['500 g',629],['1 kg',1199]]},
    {name:'Roasted Pistachios', category:'Dry Fruits', image:'images/pistachios.jpg', packs:[['200 g',349],['500 g',799]]}
  ]
}
