const $ = selector => document.querySelector(selector)
const chat = 'https://wa.me/' + shop.whatsapp
document.querySelectorAll('.chat').forEach(link => link.href = chat)
$('footer span').textContent = '+' + shop.whatsapp
$('#scene').sizes = '(max-width: 700px) 100vw, 60vw'
$('#scene').srcset = shop.mobileHero + ' 800w, ' + shop.hero + ' 1536w'
$('#scene').src = shop.hero
$('#pack').src = shop.packaging
$('#sample').hidden = !shop.sample

const modal = $('dialog')
const form = $('form')
let order
$('.close').onclick = () => modal.close()
for (const product of shop.products) {
  const card = document.createElement('article')
  card.dataset.category = product.category
  card.innerHTML = `
    <img loading="lazy" alt="">
    <div class="body">
      <h3></h3>
      <div class="row"><select aria-label="Pack size"></select><strong aria-live="polite"></strong></div>
      <div class="row">Quantity <div class="counter">
        <button aria-label="Decrease quantity" disabled>−</button>
        <output>1</output><button aria-label="Increase quantity">+</button>
      </div></div>
      <button class="btn"><svg><use href="#wa"/></svg>Order on WhatsApp</button>
    </div>`
  const find = selector => card.querySelector(selector)
  find('img').src = product.image
  find('h3').textContent = product.name
  card.setAttribute('aria-label', product.name)
  const select = find('select')
  product.packs.forEach(([size], index) => select.add(new Option(size, index)))
  select.onchange = () => find('strong').textContent = '₹' + product.packs[select.value][1]
  select.onchange()
  let quantity = 1
  const [minus, plus] = card.querySelectorAll('.counter button')
  function update(delta) {
    quantity += delta
    find('output').value = quantity
    minus.disabled = quantity === 1
  }
  minus.onclick = () => update(-1)
  plus.onclick = () => update(1)
  find('.btn').onclick = () => {
    const [size, price] = product.packs[select.value]
    const subtotal = '₹' + price * quantity
    order = [product.name, size, quantity, subtotal]
    $('#item').textContent = product.name
    modal.querySelectorAll('dd').forEach((el, i) => el.textContent = order[i+1])
    modal.showModal()
  }
  $('#grid').append(card)
}

const filters = document.querySelectorAll('.filters button')
function filter(category) {
  filters.forEach(button => button.setAttribute('aria-pressed', button.textContent === category))
  document.querySelectorAll('article').forEach(card => {
    card.hidden = category !== 'All' && category !== card.dataset.category
  })
}
filters.forEach(button => button.onclick = () => filter(button.textContent))
document.querySelectorAll('[data-filter]').forEach(link => link.onclick = () => filter(link.dataset.filter))

form.onsubmit = event => {
  event.preventDefault()
  const [product, size, quantity, subtotal] = order
  const name = form.elements.customer.value.trim()
  const pin = form.elements.pin.value
  const lines = [
    'Hi Pushpveda, I’d like to place an order.', '',
    'Product: ' + product, 'Pack size: ' + size,
    'Quantity: ' + quantity, 'Product subtotal: ' + subtotal
  ]
  if (name) lines.push('Name: ' + name)
  if (pin) lines.push('Delivery PIN code: ' + pin)
  lines.push('', 'Please confirm availability, delivery charges, and the final total.')
  window.open(chat + '?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener')
}
