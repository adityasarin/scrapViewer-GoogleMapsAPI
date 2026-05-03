import Papa from 'papaparse'

function safeParseJSON(value, fallback = null) {
  if (!value || value === 'null' || value.trim() === '') return fallback
  try {
    return JSON.parse(value)
  } catch {
    return fallback
  }
}

function normalizeRow(raw, sourceFile) {
  const reviewCount = parseInt(raw.review_count, 10)
  const reviewRating = parseFloat(raw.review_rating)
  const lat = parseFloat(raw.latitude)
  const lng = parseFloat(raw.longitude)

  const uid = raw.cid || raw.place_id || raw.data_id || crypto.randomUUID()

  return {
    _uid: uid,
    _sourceFile: sourceFile,

    input_id: raw.input_id || '',
    link: raw.link || null,
    title: raw.title || '',
    category: raw.category || '',
    address: raw.address || '',
    website: raw.website || null,
    phone: raw.phone || null,
    plus_code: raw.plus_code || null,
    review_count: isNaN(reviewCount) ? null : reviewCount,
    review_rating: isNaN(reviewRating) ? null : reviewRating,
    latitude: isNaN(lat) ? null : lat,
    longitude: isNaN(lng) ? null : lng,
    cid: raw.cid || '',
    status: raw.status || null,
    data_id: raw.data_id || '',
    place_id: raw.place_id || '',
    thumbnail: raw.thumbnail || null,
    timezone: raw.timezone || null,
    price_range: raw.price_range || null,
    descriptions: raw.descriptions || null,
    reviews_link: raw.reviews_link || null,
    emails: raw.emails || null,

    open_hours: safeParseJSON(raw.open_hours, {}),
    popular_times: safeParseJSON(raw.popular_times, {}),
    reviews_per_rating: safeParseJSON(raw.reviews_per_rating, {}),
    images: safeParseJSON(raw.images, []),
    reservations: safeParseJSON(raw.reservations, []),
    order_online: safeParseJSON(raw.order_online, []),
    menu: safeParseJSON(raw.menu, null),
    owner: safeParseJSON(raw.owner, null),
    complete_address: safeParseJSON(raw.complete_address, null),
    about: safeParseJSON(raw.about, []),
    user_reviews: safeParseJSON(raw.user_reviews, []),
    user_reviews_extended: null,
  }
}

export function parseCSVFile(file) {
  return new Promise((resolve, reject) => {
    Papa.parse(file, {
      header: true,
      dynamicTyping: false,
      skipEmptyLines: true,
      complete: (results) => {
        const businesses = results.data.map((row) => normalizeRow(row, file.name))
        resolve(businesses)
      },
      error: (err) => reject(err),
    })
  })
}
