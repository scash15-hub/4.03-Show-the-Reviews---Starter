// 4.03 Show the Reviews
// Juniper & Grain reviews, loaded from your Supabase reviews table.

// Step 1: paste your Project URL and publishable key from Supabase (Connect button).
const SUPABASE_URL = "https://dqastrifxawinxeicvdt.supabase.co";
const SUPABASE_KEY = "sb_publishable_NKypMi7D4oASEsN4-hH5lQ_juscNPqi";


async function loadReviews () {
  const list = document.getElementById('review-list')

  // Step 2: fetch the reviews table and log what comes back.
  const response = await fetch(SUPABASE_URL + '/rest/v1/reviews?select=*', {
    headers: {
      apikey: SUPABASE_KEY
    }
  })

  if (!response.ok) {
    list.textContent = 'Could not load reviews. Check your URL and key.'
    console.log('Error ' + response.status)
    return
  }

  const reviews = await response.json()
  console.log(reviews)

  // Step 5: build a card for each review.
  list.textContent = ''
  if (reviews.length === 0) {
    list.textContent = 'No reviews yet.'
    return
  }

  for (let i = 0; i < reviews.length; i++) {
    const review = reviews[i]
    const card = document.createElement('div')
    card.className = 'card mb-3'
    const body = document.createElement('div')
    body.className = 'card-body'
    const title = document.createElement('h3')
    title.className = 'h5'
    title.textContent = review.menu_item + ': ' + review.rating + ' out of 5'

    const comment = document.createElement('p')
    comment.textContent = review.comment
    const name = document.createElement('p')
    name.className = 'text-muted mb-0'
    name.textContent = '- ' + review.name
    body.appendChild(title)
    body.appendChild(comment)
    body.appendChild(name)

    if (review.owner_reply) {
      const reply = document.createElement('p')
      reply.className = 'owner-reply'
      reply.textContent = 'Juniper & Grain: ' + review.owner_reply
      body.appendChild(reply)
    }
    card.appendChild(body)
    list.appendChild(card)
  }
}

loadReviews();
