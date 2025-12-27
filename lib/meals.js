import fs from 'node:fs'

import sql from 'better-sqlite3'
import slugify from 'slugify'
import xss from 'xss'

const db = sql('meals.db')

export function getAllMeals() {
  return db.prepare('SELECT * FROM meals').all()
}

export function getMealBySlug(slug) {
  return db.prepare('SELECT * FROM meals WHERE slug = ?').get(slug)
}

export async function addMeal(mealData) {
  mealData.slug = slugify(mealData.title, { lower: true })
  mealData.instructions = xss(mealData.instructions)
  const extension = mealData.image.name.split('.').pop()
  const imageName = `${mealData.slug}.${extension}`
  const stream = fs.createWriteStream(`public/images/${imageName}`)
  const buffer = Buffer.from(await mealData.image.arrayBuffer())

  stream.write(Buffer.from(buffer), (error) => {
    if (error) {
      throw new Error('Failed to save image.')
    }
    // stream.close()
  })
  mealData.image = `/images/${imageName}`

  db.prepare(`
        INSERT INTO meals (creator, creator_email, title, summary, instructions, image, slug) VALUES (
            @creator,
            @creator_email,
            @title,
            @summary,
            @instructions,
            @image,
            @slug
        )
    `).run(mealData)
}